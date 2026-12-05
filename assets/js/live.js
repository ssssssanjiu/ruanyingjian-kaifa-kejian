// 落定以后的实时物理（开场掉落还是用预先算好的那段，落定后交给这里）。
// 每台机器人是一颗实心球：位置、速度、朝向、角速度都按刚体算。重心比球心低一点（像不倒翁），
// 所以被推、被撞会真的滚；停下来会自己来回摇几下、回正。
// 接触：球-地面、球-球都用冲量。法向弹一下（有恢复系数），切向摩擦把“滑”变成“滚”。
// 睡眠：静止的球不参与计算（堆才能稳稳堆着）；被碰到、或者底下垫着的球被挪走，就醒过来往下滚。
import * as THREE from 'three';

const G = 30;            // 重力
const SUB = 3;           // 每帧子步
const E_GROUND = 0.3;    // 落地恢复系数
const E_PAIR = 0.22;     // 互撞恢复系数
const MU = 0.65;         // 摩擦系数
const ROLL_DAMP = 1.1;   // 滚动阻力（1/s）
const LOW = 0.34;        // 重心下沉（× 半径）：越大越像不倒翁，滚完更快摇回正
const UP = new THREE.Vector3(0, 1, 0);
const _a = new THREE.Vector3(), _b = new THREE.Vector3(), _c = new THREE.Vector3(), _n = new THREE.Vector3();
const _rc = new THREE.Vector3(), _rj = new THREE.Vector3(), _vr = new THREE.Vector3(), _J = new THREE.Vector3();
const _dq = new THREE.Quaternion();

export function createLive(defs, bounds) {
  const B = defs.map((d) => ({
    r: d.r,
    cr: d.cr || d.r, // 和别的机器人相撞用的半径（含斗笠、刀）
    m: d.r ** 3,
    x: new THREE.Vector3(), v: new THREE.Vector3(), q: new THREE.Quaternion(), w: new THREE.Vector3(),
    sleep: true, calm: 0, touch: false, held: false, locked: false,
    target: new THREE.Vector3(), vs: new THREE.Vector3(), lastHit: -1,
  }));
  const N = B.length;
  const im = (b) => (b.sleep || b.held || b.locked ? 0 : 1 / b.m);
  const ii = (b) => (b.sleep || b.held || b.locked ? 0 : 1 / (0.4 * b.m * b.r * b.r));
  const wake = (b) => { if (b.sleep && !b.locked) { b.sleep = false; b.calm = 0; } };
  let clock = 0;

  function addImpulse(b, J, rc) {
    const a = im(b), k = ii(b);
    if (!a) return;
    b.v.addScaledVector(J, a);
    _a.crossVectors(rc, J).multiplyScalar(k);
    b.w.add(_a);
  }

  function ground(b, h) {
    if (b.x.y >= b.r) return;
    b.x.y = b.r;
    b.touch = true;
    const vy = b.v.y;
    let jn = 0;
    if (vy < 0) {
      const e = vy < -2.2 ? E_GROUND : 0;
      jn = -(1 + e) * vy * b.m;
      b.v.y = -e * vy;
    }
    // 摩擦：接触点的切向速度推向 0（滚而不滑）
    _rc.set(0, -b.r, 0);
    _vr.crossVectors(b.w, _rc).add(b.v);
    _vr.y = 0;
    const kt = 1 / b.m + (b.r * b.r) / (0.4 * b.m * b.r * b.r);
    _J.copy(_vr).multiplyScalar(-1 / kt);
    const lim = MU * (jn + b.m * G * h);
    const jl = _J.length();
    if (jl > lim) _J.multiplyScalar(lim / jl);
    addImpulse(b, _J, _rc);
  }

  function pair(i, j, first) {
    const p = B[i], q = B[j];
    if (p.sleep && q.sleep) return;
    _n.subVectors(p.x, q.x);
    const d = _n.length(), rr = p.cr + q.cr;
    if (d >= rr || d < 1e-6) return;
    _n.multiplyScalar(1 / d);
    // 动着的撞上睡着的：撞得够重、或者是被拖着的那个撞过去，睡着的醒来
    _vr.subVectors(p.v, q.v);
    const closing = -_vr.dot(_n);
    if (p.sleep && (q.held || closing > 0.5)) wake(p);
    if (q.sleep && (p.held || closing > 0.5)) wake(q);
    const ai = im(p), aj = im(q);
    if (ai + aj === 0) return;
    p.touch = q.touch = true;
    const pen = rr - d;
    p.x.addScaledVector(_n, (pen * ai) / (ai + aj));
    q.x.addScaledVector(_n, (-pen * aj) / (ai + aj));
    if (!first) return;
    // 法向冲量
    _rc.copy(_n).multiplyScalar(-p.cr);
    _rj.copy(_n).multiplyScalar(q.cr);
    _a.crossVectors(p.w, _rc).add(p.v);
    _b.crossVectors(q.w, _rj).add(q.v);
    _vr.subVectors(_a, _b);
    const vn = _vr.dot(_n);
    let jn = 0;
    if (vn < 0) {
      jn = (-(1 + (vn < -1.5 ? E_PAIR : 0)) * vn) / (ai + aj);
      _J.copy(_n).multiplyScalar(jn);
      addImpulse(p, _J, _rc);
      _J.multiplyScalar(-1);
      addImpulse(q, _J, _rj);
    }
    // 切向摩擦：两个球接触点不再相对滑动（于是一个压在另一个上会滚下去）
    _vr.addScaledVector(_n, -vn);
    const kt = ai + aj + p.r * p.r * ii(p) + q.r * q.r * ii(q);
    if (kt <= 0) return;
    _J.copy(_vr).multiplyScalar(-1 / kt);
    const lim = MU * Math.max(jn, 0.35 * (p.m + q.m) * G / 60);
    const jl = _J.length();
    if (jl > lim) _J.multiplyScalar(lim / jl);
    addImpulse(p, _J, _rc);
    _J.multiplyScalar(-1);
    addImpulse(q, _J, _rj);
  }

  function walls(b, h) {
    const { x0, x1, z0, z1 } = bounds;
    if (b.x.x < x0 + b.r) { b.x.x = x0 + b.r; if (b.v.x < 0) b.v.x *= -0.35; }
    if (b.x.x > x1 - b.r) { b.x.x = x1 - b.r; if (b.v.x > 0) b.v.x *= -0.35; }
    if (b.x.z < z0 + b.r) { b.x.z = z0 + b.r; if (b.v.z < 0) b.v.z *= -0.35; }
    if (b.x.z > z1 - b.r) { b.x.z = z1 - b.r; if (b.v.z > 0) b.v.z *= -0.35; }
    // 画面边缘（左、右、下）也是墙：球心出了画面就慢慢推回来（每秒最多 3 个单位，不瞬移），往外的速度弹回来
    if (bounds.view) for (const p of bounds.view) {
      const s = p.nx * b.x.x + p.ny * b.x.y + p.nz * b.x.z + p.c - p.k * b.r;
      if (s >= 0) continue;
      const g = Math.hypot(p.nx, p.nz);
      if (g < 1e-4) continue;
      const ux = p.nx / g, uz = p.nz / g, push = Math.min(-s / g, 3 * h);
      b.x.x += ux * push; b.x.z += uz * push;
      const vn = b.v.x * ux + b.v.z * uz;
      if (vn < 0) { b.v.x -= 1.35 * vn * ux; b.v.z -= 1.35 * vn * uz; }
    }
  }

  // 睡着的球要有东西托着：地面，或者下面一颗球；托着它的被挪走了就醒
  function supported(i) {
    const b = B[i];
    if (b.x.y <= b.r + 0.03) return true;
    for (let j = 0; j < N; j++) {
      if (j === i) continue;
      const o = B[j];
      _a.subVectors(b.x, o.x);
      const d = _a.length();
      if (d <= b.cr + o.cr + 0.04 && _a.y > 0.15 * d) return true;
    }
    return false;
  }

  function step(dt) {
    dt = Math.min(dt, 1 / 30);
    const h = dt / SUB;
    clock += dt;
    for (let s = 0; s < SUB; s++) {
      for (const b of B) {
        if (b.held) {
          // 被拖着：位置快速跟到指针，速度由位移算（松手时就是甩出去的速度）
          _a.copy(b.x);
          b.x.lerp(b.target, 1 - Math.exp(-h * 26));
          b.v.subVectors(b.x, _a).multiplyScalar(1 / h);
          b.vs.lerp(b.v, 0.12);
          b.w.multiplyScalar(Math.exp(-h * 5));
          // 拎着走的时候像挂着一样，往运动方向的反面晃
          _a.crossVectors(UP, b.v).multiplyScalar(0.06 * h);
          b.w.addScaledVector(_a, 1);
        } else if (!b.sleep && !b.locked) {
          b.v.y -= G * h;
          // 不倒翁：碰着东西时，低重心带来的回正力矩
          if (b.touch) {
            _c.set(0, -LOW * b.r, 0).applyQuaternion(b.q);
            _a.crossVectors(_c, UP).multiplyScalar(-G * b.m * ii(b) * h);
            b.w.add(_a);
            b.w.multiplyScalar(Math.exp(-ROLL_DAMP * h));
          } else b.w.multiplyScalar(Math.exp(-0.1 * h));
          b.x.addScaledVector(b.v, h);
        } else continue;
        const wl = b.w.length();
        if (wl > 1e-6) {
          _dq.setFromAxisAngle(_a.copy(b.w).multiplyScalar(1 / wl), wl * h);
          b.q.premultiply(_dq).normalize();
        }
      }
      for (const b of B) b.touch = false;
      for (let it = 0; it < 2; it++) {
        for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) pair(i, j, it === 0);
        for (const b of B) if (!b.sleep && !b.held && !b.locked) { ground(b, h); walls(b, h); }
      }
    }
    // 睡眠 / 醒来
    for (let i = 0; i < N; i++) {
      const b = B[i];
      if (b.held || b.locked) continue;
      if (b.sleep) { if (!supported(i)) wake(b); continue; }
      const slow = b.v.lengthSq() < 0.03 && b.w.lengthSq() < 0.08;
      b.calm = slow ? b.calm + dt : 0;
      // 摇正了才睡；靠在别人身上摇不回来的，静止够久也睡
      _a.set(0, 1, 0).applyQuaternion(b.q);
      if ((b.calm > 0.8 && _a.y > 0.85) || b.calm > 2.5) { b.sleep = true; b.v.set(0, 0, 0); b.w.set(0, 0, 0); }
    }
  }

  return {
    B,
    init(i, pos, quat) { const b = B[i]; b.x.copy(pos); b.q.copy(quat); b.v.set(0, 0, 0); b.w.set(0, 0, 0); b.sleep = true; },
    step,
    // 拎起来：之后每帧给 target
    grab(i) { const b = B[i]; b.held = true; b.sleep = false; b.target.copy(b.x); b.vs.set(0, 0, 0); },
    drag(i, p) { B[i].target.copy(p); },
    release(i) {
      const b = B[i];
      b.held = false;
      b.v.copy(b.vs).clampLength(0, 13);
      // 甩出去时带一点顺着方向的滚动
      _a.crossVectors(UP, b.v).multiplyScalar(1 / b.r);
      b.w.addScaledVector(_a, 0.6);
      b.calm = 0;
    },
    // 点一下：往上一蹦，带一点随机的转，旁边挨着的也醒过来
    poke(i, seed) {
      const b = B[i];
      if (b.locked) return;
      wake(b);
      const s1 = Math.sin(seed * 12.9898) * 43758.5453, r1 = s1 - Math.floor(s1);
      const s2 = Math.sin(seed * 78.233) * 12543.123, r2 = s2 - Math.floor(s2);
      b.v.y += 7.5;
      b.v.x += (r1 - 0.5) * 2.4;
      b.v.z += (r2 - 0.5) * 1.6;
      b.w.x += (r2 - 0.5) * 7;
      b.w.z += (r1 - 0.5) * 7;
      b.lastHit = clock;
      for (let j = 0; j < N; j++) {
        if (j === i) continue;
        const o = B[j];
        if (o.x.distanceTo(b.x) < b.cr + o.cr + 0.1) wake(o);
      }
    },
    lock(i, on) { const b = B[i]; b.locked = on; if (on) { b.held = false; b.v.set(0, 0, 0); b.w.set(0, 0, 0); } else { b.sleep = true; } },
    speed(i) { const b = B[i]; return b.sleep ? 0 : b.v.length(); },
    sinceHit(i) { return clock - B[i].lastHit; },
  };
}
