/* ESP32 开发板：用基本几何体拼一块，能转、能放大、能点亮零件名。挂在运算那一页。 */
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const PARTS = [
  { t: '主控模块：芯片、闪存、天线都在里面', p: [-1.45, .45, 0] },
  { t: '天线', p: [-2.65, .25, 0] },
  { t: '针脚：按键、喇叭、屏幕从这里接', p: [0, -.5, 1.1] },
  { t: 'USB 口：供电，也是写程序的线', p: [2.5, .3, .6] },
  { t: '按键：一个重启，一个进烧录', p: [1.6, .35, -.7] },
  { t: '灯', p: [.9, .3, .45] },
  { t: '稳压：5 伏变 3.3 伏', p: [.2, .3, -.35] },
];
export function mount(el) {
  const canvas = document.createElement('canvas'); el.prepend(canvas);
  const lbl = document.createElement('div'); lbl.style.cssText = 'position:absolute;inset:0;pointer-events:none;display:none'; el.appendChild(lbl);
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true }); renderer.setPixelRatio(Math.min(2, devicePixelRatio || 1)); renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.1;
  const scene = new THREE.Scene();
  const pm = new THREE.PMREMGenerator(renderer); scene.environment = pm.fromScene(new RoomEnvironment(), .04).texture; scene.environmentIntensity = .5; pm.dispose();
  scene.add(new THREE.HemisphereLight(0xfff4d6, 0x14110c, 1.2));
  const d = new THREE.DirectionalLight(0xffffff, 2.2); d.position.set(3, 6, 4); scene.add(d);
  const g = new THREE.PointLight(0xf5c400, 18, 20); g.position.set(-3, 3, -2); scene.add(g);
  const camera = new THREE.PerspectiveCamera(30, 1, .1, 100); const home = new THREE.Vector3(2.6, 4.6, 8.6); camera.position.copy(home);
  const ctl = new OrbitControls(camera, canvas); ctl.enableDamping = true; ctl.autoRotate = true; ctl.autoRotateSpeed = 1.0; ctl.minDistance = 3.5; ctl.maxDistance = 12; ctl.target.set(0, 0, 0);
  const M = {
    pcb: new THREE.MeshStandardMaterial({ color: 0x1c1e20, roughness: .55, metalness: .25 }),
    can: new THREE.MeshStandardMaterial({ color: 0xa5a9ae, roughness: .3, metalness: .85 }),
    gold: new THREE.MeshStandardMaterial({ color: 0xd8b24a, roughness: .35, metalness: .9 }),
    black: new THREE.MeshStandardMaterial({ color: 0x0b0b0c, roughness: .6, metalness: .1 }),
    chip: new THREE.MeshStandardMaterial({ color: 0x0e0e10, roughness: .4, metalness: .2 }),
    led: new THREE.MeshStandardMaterial({ color: 0xffe08a, emissive: 0xf5c400, emissiveIntensity: 1.6, roughness: .3 }),
    copper: new THREE.MeshStandardMaterial({ color: 0xc98a3a, roughness: .4, metalness: .8 }),
  };
  const root = new THREE.Group(); scene.add(root);
  const add = (geo, mat, x, y, z) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); root.add(m); return m; };
  add(new THREE.BoxGeometry(5.2, .12, 2.3), M.pcb, 0, 0, 0);                              // 板子
  add(new THREE.BoxGeometry(1.9, .32, 1.55), M.can, -1.45, .22, 0);                        // 主控模块金属壳
  const lc = document.createElement('canvas'); lc.width = 512; lc.height = 256; const lx = lc.getContext('2d'); lx.fillStyle = '#a5a9ae'; lx.fillRect(0, 0, 512, 256); lx.fillStyle = '#2a2c30'; lx.textAlign = 'center'; lx.textBaseline = 'middle'; lx.font = '700 92px "Inter Tight", Helvetica, Arial, sans-serif'; lx.fillText('ESP32', 256, 104); lx.font = '500 38px Helvetica, Arial, sans-serif'; lx.fillText('WiFi · Bluetooth', 256, 192);
  const lt = new THREE.CanvasTexture(lc); lt.colorSpace = THREE.SRGBColorSpace;
  const canLabel = add(new THREE.PlaneGeometry(1.5, .75), new THREE.MeshStandardMaterial({ map: lt, roughness: .35, metalness: .7 }), -1.45, .386, 0); canLabel.rotation.x = -Math.PI / 2;   // 壳上的字
  add(new THREE.BoxGeometry(.5, .08, 1.55), M.pcb, -2.65, .08, 0);                         // 天线那一小截板
  for (let i = 0; i < 6; i++) add(new THREE.BoxGeometry(.06, .03, 1.2 - i * .14), M.copper, -2.82 + i * .07, .14, 0);  // 蛇形天线
  for (let i = 0; i < 5; i++) add(new THREE.BoxGeometry(.4, .03, .06), M.copper, -2.65, .14, -.55 + i * .275);
  [-1.0, 1.0].forEach((z) => { add(new THREE.BoxGeometry(4.0, .26, .26), M.black, 0, -.19, z);                // 排针底座
    for (let i = 0; i < 20; i++) add(new THREE.BoxGeometry(.08, .9, .08), M.gold, -1.9 + i * .2, -.55, z); });  // 针脚
  [.6, -.6].forEach((z) => add(new THREE.BoxGeometry(.9, .32, .36), M.can, 2.35, .22, z));  // 两个 USB 口
  [.7, -.7].forEach((z) => { add(new THREE.BoxGeometry(.36, .18, .36), M.black, 1.6, .15, z); add(new THREE.CylinderGeometry(.09, .09, .1, 16), M.chip, 1.6, .29, z); }); // 按键
  add(new THREE.BoxGeometry(.14, .08, .14), M.led, .9, .1, .45);                           // 灯
  add(new THREE.BoxGeometry(.5, .14, .5), M.chip, .2, .13, -.35);                          // 稳压
  add(new THREE.BoxGeometry(.6, .1, .6), M.chip, 1.1, .11, .1);                            // USB 转串口
  for (let i = 0; i < 8; i++) add(new THREE.BoxGeometry(.03, .02, .5), M.copper, -.4 + i * .18, .07, .2); // 走线
  const disc = new THREE.Mesh(new THREE.CircleGeometry(3.6, 48), new THREE.MeshBasicMaterial({ color: 0x131009 })); disc.rotation.x = -Math.PI / 2; disc.position.y = -1.0; scene.add(disc);
  const tags = PARTS.map((p) => { const e = document.createElement('div'); e.className = 'board-lbl'; e.textContent = p.t; lbl.appendChild(e); return e; });
  let raf = 0, showLabels = false; const v = new THREE.Vector3();
  function resize() { const w = el.clientWidth, h = el.clientHeight; if (!w || !h) return; renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); }
  function loop() { raf = requestAnimationFrame(loop); ctl.update(); renderer.render(scene, camera); if (showLabels) { const w = el.clientWidth, h = el.clientHeight; PARTS.forEach((p, i) => { v.set(p.p[0], p.p[1], p.p[2]).applyMatrix4(root.matrixWorld).project(camera); tags[i].style.left = `${(v.x + 1) / 2 * w}px`; tags[i].style.top = `${(1 - v.y) / 2 * h}px`; tags[i].style.opacity = v.z < 1 ? 1 : 0; }); } }
  resize(); loop();
  const ro = new ResizeObserver(resize); ro.observe(el);
  return {
    destroy() { cancelAnimationFrame(raf); ro.disconnect(); ctl.dispose(); renderer.dispose(); canvas.remove(); lbl.remove(); },
    spin(on) { ctl.autoRotate = !!on; },
    labels(on) { showLabels = !!on; lbl.style.display = on ? 'block' : 'none'; },
    reset() { camera.position.copy(home); ctl.target.set(0, 0, 0); ctl.update(); },
    resize,
  };
}
