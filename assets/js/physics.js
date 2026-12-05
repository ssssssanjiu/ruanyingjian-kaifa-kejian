// 极简确定性物理：球-地面、球-球（位置约束 + 摩擦 + 休眠），没有任何物理库。
// 载入时一次性算完整段落下过程，之后按时间回放；同一输入永远得到同一结果。
import * as THREE from 'three';

export function simulate(defs, opt = {}) {
  const dt = opt.dt || 1 / 120;
  const T = opt.T || 3.4;
  const g = opt.g || 34;
  const N = defs.length;
  const steps = Math.ceil(T / dt);
  const S = new Float64Array(N * 3), P = new Float64Array(N * 3), V = new Float64Array(N * 3);
  const r = defs.map((d) => d.r), cr = defs.map((d) => d.cr || d.r), im = defs.map((d) => 1 / (d.r * d.r * d.r));
  const rel = defs.map((d) => d.t || 0);
  const live = new Uint8Array(N), sleep = new Uint8Array(N), kicked = new Uint8Array(N);
  const goWoke = new Uint8Array(N);
  let released = 0;
  const calm = new Float64Array(N);
  const landed = new Float64Array(N).fill(-1);
  const goAt = Float64Array.from(defs, (d) => (d.go ?? Infinity)); // 出发时刻；opt.goOnLand：一落地（碰到地面或别人）过这么多秒就出发
  const settled = new Float64Array(N).fill(-1); // 停稳（睡着）的时刻：屏幕在这之后开机
  const q = defs.map(() => new THREE.Quaternion());
  const spin = defs.map((d) => new THREE.Vector3(...(d.spin || [0, 0, 0])));
  for (let i = 0; i < N; i++) {
    S[i * 3] = defs[i].drop[0]; S[i * 3 + 1] = defs[i].drop[1]; S[i * 3 + 2] = defs[i].drop[2];
    const v = defs[i].v || [0, 0, 0];
    V[i * 3] = v[0]; V[i * 3 + 1] = v[1]; V[i * 3 + 2] = v[2];
  }
  const frames = new Float32Array((steps + 1) * N * 7);
  const rec = (k) => {
    for (let i = 0; i < N; i++) {
      const o = (k * N + i) * 7;
      frames[o] = S[i * 3]; frames[o + 1] = S[i * 3 + 1]; frames[o + 2] = S[i * 3 + 2];
      frames[o + 3] = q[i].x; frames[o + 4] = q[i].y; frames[o + 5] = q[i].z; frames[o + 6] = q[i].w;
    }
  };
  rec(0);
  const touching = new Uint8Array(N);
  const vOld = new Float64Array(N * 3);
  const axis = new THREE.Vector3(), dq = new THREE.Quaternion();
  let muPair = opt.muPair ?? 0.6;
  let muGround = opt.muGround ?? 0.2;
  let rollK = opt.roll ?? 1.6, pairK = opt.pairDamp ?? 0.9;
  const box = opt.box;
  const mob = (i) => (live[i] && !sleep[i]);

  for (let k = 1; k <= steps; k++) {
    const t = k * dt;
    if (opt.phase2 && t >= opt.phase2.t) { rollK = opt.phase2.roll; pairK = opt.phase2.pairDamp; muPair = opt.phase2.muPair; muGround = opt.phase2.muGround ?? muGround; }
    for (let i = 0; i < N; i++) {
      if (!live[i] && t >= rel[i]) live[i] = 1;
      // 堆开始松动（opt.release）：全部叫醒，彼此能推开；轮到谁出发，谁就被轻轻推向自己的位置
      if (opt.release !== undefined && !released && t >= opt.release) { released = 1; for (let j = 0; j < N; j++) { sleep[j] = 0; calm[j] = 0; } }
      if (goAt[i] < Infinity && !goWoke[i] && t >= goAt[i]) { goWoke[i] = 1; sleep[i] = 0; calm[i] = 0; }
      // 剧本里的“推一下”：到点给一个速度，把它叫醒（堆好以后让个别机器人从堆上滚下来）
      const kk = defs[i].kick;
      if (kk && !kicked[i] && t >= kk.t) {
        kicked[i] = 1; sleep[i] = 0; calm[i] = 0;
        V[i * 3] += kk.v[0]; V[i * 3 + 1] += kk.v[1]; V[i * 3 + 2] += kk.v[2];
      }
      if (!mob(i)) continue;
      const o = i * 3;
      V[o + 1] -= g * dt;
      const sr = opt.steer, dd = defs[i];
      if (sr && dd.tx !== undefined && t >= goAt[i]) {
        // 像被推了一把滚出去：起步快，然后按固定减速度一路减慢，正好停在自己的位置（vmax 只是上限）
        const ex = dd.tx - S[o], ez = dd.tz - S[o + 2], dist = Math.hypot(ex, ez);
        const want = Math.min(sr.vmax, Math.sqrt(2 * sr.brake * dist));
        const vdx = dist > 1e-4 ? (ex / dist) * want : 0, vdz = dist > 1e-4 ? (ez / dist) * want : 0;
        const kk = Math.min(1, sr.kv * dt);
        V[o] += (vdx - V[o]) * kk;
        V[o + 2] += (vdz - V[o + 2]) * kk;
      }
      vOld[o] = V[o]; vOld[o + 1] = V[o + 1]; vOld[o + 2] = V[o + 2];
      P[o] = S[o]; P[o + 1] = S[o + 1]; P[o + 2] = S[o + 2];
      S[o] += V[o] * dt; S[o + 1] += V[o + 1] * dt; S[o + 2] += V[o + 2] * dt;
    }
    touching.fill(0);
    for (let it = 0; it < 8; it++) {
      for (let i = 0; i < N; i++) {
        if (!live[i]) continue;
        for (let j = i + 1; j < N; j++) {
          if (!live[j]) continue;
          if (sleep[i] && sleep[j]) continue;
          const dx = S[i * 3] - S[j * 3], dy = S[i * 3 + 1] - S[j * 3 + 1], dz = S[i * 3 + 2] - S[j * 3 + 2];
          const rr = cr[i] + cr[j]; // 机器人之间按碰撞半径（含斗笠、刀）
          const d2 = dx * dx + dy * dy + dz * dz;
          if (d2 >= rr * rr) continue;
          const d = Math.sqrt(d2) || 1e-6;
          const nx = dx / d, ny = dy / d, nz = dz / d;
          const pen = rr - d;
          const wi0 = sleep[i] ? 0 : im[i], wj0 = sleep[j] ? 0 : im[j];
          const wi = wi0 / (wi0 + wj0), wj = wj0 / (wi0 + wj0);
          S[i * 3] += nx * pen * wi; S[i * 3 + 1] += ny * pen * wi; S[i * 3 + 2] += nz * pen * wi;
          S[j * 3] -= nx * pen * wj; S[j * 3 + 1] -= ny * pen * wj; S[j * 3 + 2] -= nz * pen * wj;
          if (it === 0) {
            // 摩擦：抵消切向相对位移
            const rx = (S[i * 3] - P[i * 3]) - (S[j * 3] - P[j * 3]);
            const ry = (S[i * 3 + 1] - P[i * 3 + 1]) - (S[j * 3 + 1] - P[j * 3 + 1]);
            const rz = (S[i * 3 + 2] - P[i * 3 + 2]) - (S[j * 3 + 2] - P[j * 3 + 2]);
            const rn = rx * nx + ry * ny + rz * nz;
            const tx = rx - rn * nx, ty = ry - rn * ny, tz = rz - rn * nz;
            S[i * 3] -= tx * wi * muPair; S[i * 3 + 1] -= ty * wi * muPair; S[i * 3 + 2] -= tz * wi * muPair;
            S[j * 3] += tx * wj * muPair; S[j * 3 + 1] += ty * wj * muPair; S[j * 3 + 2] += tz * wj * muPair;
          }
          if (!sleep[i]) touching[i] |= 1;
          if (!sleep[j]) touching[j] |= 1;
        }
      }
      for (let i = 0; i < N; i++) {
        if (!mob(i)) continue;
        const o = i * 3;
        if (S[o + 1] < r[i]) {
          S[o + 1] = r[i];
          if (it === 0) {
            S[o] -= (S[o] - P[o]) * muGround;
            S[o + 2] -= (S[o + 2] - P[o + 2]) * muGround;
          }
          touching[i] |= 2;
        }
        if (box) {
          if (S[o] > box.x1 - r[i]) S[o] = box.x1 - r[i];
          if (S[o + 2] < box.z0 + r[i]) S[o + 2] = box.z0 + r[i];
          if (box.x0 !== undefined && S[o] < box.x0 + r[i]) S[o] = box.x0 + r[i];
          if (box.z1 !== undefined && S[o + 2] > box.z1 - r[i]) S[o + 2] = box.z1 - r[i];
        }
      }
    }
    if (k % 4 === 0) {
      for (let i = 0; i < N; i++) {
        if (!live[i] || !sleep[i] || t > (opt.freezeAt || 3.0)) continue;
        if (S[i * 3 + 1] <= r[i] + 0.03) continue;
        let ok = false;
        for (let j = 0; j < N && !ok; j++) {
          if (j === i || !live[j]) continue;
          const dx = S[i * 3] - S[j * 3], dy = S[i * 3 + 1] - S[j * 3 + 1], dz = S[i * 3 + 2] - S[j * 3 + 2];
          const dd = Math.sqrt(dx * dx + dy * dy + dz * dz);
          if (dd <= cr[i] + cr[j] + 0.05 && dy > 0.15 * dd) ok = true;
        }
        if (!ok) { sleep[i] = 0; calm[i] = 0; }
      }
    }
    for (let i = 0; i < N; i++) {
      if (!mob(i)) continue;
      const o = i * 3;
      let vx = (S[o] - P[o]) / dt, vy = (S[o + 1] - P[o + 1]) / dt, vz = (S[o + 2] - P[o + 2]) / dt;
      const powered = opt.steer && defs[i].tx !== undefined && t >= goAt[i]; // 自己在走的不加被动阻尼
      if (touching[i] & 2) {
        if (vOld[o + 1] < -4) vy = -vOld[o + 1] * (opt.bounce ?? 0.3);
        if (!powered) { const fr = Math.exp(-rollK * dt); vx *= fr; vz *= fr; }
      }
      if (touching[i]) {
        if (landed[i] < 0) { landed[i] = t; if (opt.goOnLand !== undefined && goAt[i] === Infinity) goAt[i] = t + opt.goOnLand; }
        if (!powered) { const fr = Math.exp(-pairK * dt); vx *= fr; vz *= fr; }
      }
      V[o] = vx; V[o + 1] = vy; V[o + 2] = vz;
      // 休眠：落定后不再被推动，堆才能堆起来
      const sp = Math.hypot(vx, vy, vz);
      const sv = opt.sleepV || [0.45, 0.3], st = opt.sleepT || [0.12, 0.22];
      if (touching[i] && sp < (touching[i] & 2 ? sv[0] : sv[1])) calm[i] += dt; else calm[i] = 0;
      const dd2 = defs[i], steering = opt.steer && dd2.tx !== undefined && t >= goAt[i];
      const far = steering && (t < goAt[i] + 0.8 || Math.hypot(dd2.tx - S[o], dd2.tz - S[o + 2]) > 0.12);
      // 出发以后：没到位不睡；到位静止半秒才睡（停稳时刻 = 屏幕开机时刻）
      const calmNeed = steering ? 0.5 : (touching[i] & 2 ? st[0] : st[1]);
      const waiting = (released || opt.goOnLand !== undefined) && dd2.tx !== undefined && t < goAt[i]; // 还没轮到出发：不睡，能被推开
      if ((calm[i] > calmNeed && !far && !waiting) || t > (opt.freezeAt || 3.0)) { sleep[i] = 1; if (steering || goAt[i] === Infinity) settled[i] = t; V[o] = V[o + 1] = V[o + 2] = 0; }
      // 转动：贴着东西就“滚”，在空中保持自旋
      if (touching[i]) {
        const hx = S[o] - P[o], hz = S[o + 2] - P[o + 2];
        const dist = Math.hypot(hx, hz);
        if (dist > 1e-7) {
          axis.set(hz, 0, -hx).normalize();
          dq.setFromAxisAngle(axis, dist / r[i]);
          q[i].premultiply(dq);
          spin[i].copy(axis).multiplyScalar(dist / r[i] / dt * 0.6);
        }
      } else if (spin[i].lengthSq() > 0) {
        axis.copy(spin[i]).normalize();
        dq.setFromAxisAngle(axis, spin[i].length() * dt);
        q[i].premultiply(dq);
      }
    }
    rec(k);
  }
  for (let i = 0; i < N; i++) { if (landed[i] < 0) landed[i] = T; if (settled[i] < 0) settled[i] = T; }
  return { frames, steps, dt, T, N, landed, settled };
}

// 回放：给定时间取位置 + 滚动转角（线性插值 / 球面插值）
const _qa = new THREE.Quaternion(), _qb = new THREE.Quaternion();
export function sample(sim, t, i, pos, quat) {
  const f = Math.min(Math.max(t / sim.dt, 0), sim.steps);
  const k0 = Math.floor(f), k1 = Math.min(k0 + 1, sim.steps), a = f - k0;
  const o0 = (k0 * sim.N + i) * 7, o1 = (k1 * sim.N + i) * 7, F = sim.frames;
  pos.set(F[o0] + (F[o1] - F[o0]) * a, F[o0 + 1] + (F[o1 + 1] - F[o0 + 1]) * a, F[o0 + 2] + (F[o1 + 2] - F[o0 + 2]) * a);
  _qa.set(F[o0 + 3], F[o0 + 4], F[o0 + 5], F[o0 + 6]);
  _qb.set(F[o1 + 3], F[o1 + 4], F[o1 + 5], F[o1 + 6]);
  quat.slerpQuaternions(_qa, _qb, a);
}
