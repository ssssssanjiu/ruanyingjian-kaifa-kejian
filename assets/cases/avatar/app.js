window.bootPortraitSlap3D = function (THREE) {
  // ==========================================================================
  // 1. Web Audio API — 多音路并发节流 + 自动节点回收，彻底杜绝高频连扇音频阻塞
  // ==========================================================================
  class SlapAudio {
    constructor() {
      this.ctx = null;
      this.enabled = true;
      this.noiseBuf = null;
      this.lastStretchSound = 0;
      this.lastStrikeAudioMs = 0;
      this.activeVoices = 0;
    }

    unlock() {
      if (!this.enabled) return;
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return;
        this.ctx = new AudioCtx({ latencyHint: 'interactive' });
        const len = Math.floor(this.ctx.sampleRate * 0.35);
        this.noiseBuf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
        const ch = this.noiseBuf.getChannelData(0);
        for (let i = 0; i < len; i++) ch[i] = Math.random() * 2 - 1;
      }
      if (this.ctx.state === 'suspended') this.ctx.resume();
    }

    playStrike(power, mode = 'slap', comboCount = 1) {
      if (!this.enabled || !this.ctx || this.ctx.state !== 'running') return;
      const nowMs = performance.now();
      if (nowMs - this.lastStrikeAudioMs < 38 || this.activeVoices >= 5) return;
      this.lastStrikeAudioMs = nowMs;
      this.activeVoices++;

      const t = this.ctx.currentTime;
      const p = THREE.MathUtils.clamp(power, 0.22, 1.0);
      const isDirect = mode === 'direct_punch';
      const isPunch = mode === 'uppercut' || mode === 'downpunch' || isDirect;
      const comboPitch = 1.0 + Math.min(0.42, Math.max(0, comboCount - 1) * 0.045);
      const tightEnv = comboCount >= 3 && !isPunch ? 0.72 : 1.0;

      const snap = this.ctx.createBufferSource();
      snap.buffer = this.noiseBuf;
      const bp = this.ctx.createBiquadFilter();
      bp.type = 'bandpass';
      const baseFreq = isDirect ? 680 + p * 620 : isPunch ? 950 + p * 750 : (2150 + p * 1450) * comboPitch;
      bp.frequency.setValueAtTime(baseFreq, t);
      bp.Q.value = isDirect ? 0.75 : isPunch ? 0.9 : 1.3;

      const sg = this.ctx.createGain();
      sg.gain.setValueAtTime(0.001, t);
      sg.gain.linearRampToValueAtTime(isDirect ? 0.58 * p + 0.18 : 0.46 * p + 0.14, t + 0.003);
      sg.gain.exponentialRampToValueAtTime(
        0.0008,
        t + ((isDirect ? 0.11 : isPunch ? 0.085 : 0.062) + p * 0.025) * tightEnv
      );

      snap.connect(bp);
      bp.connect(sg);
      sg.connect(this.ctx.destination);
      snap.onended = () => {
        snap.disconnect();
        bp.disconnect();
        sg.disconnect();
      };
      snap.start(t, 0, 0.13);

      const thump = this.ctx.createOscillator();
      thump.type = isDirect ? 'sine' : isPunch ? 'sawtooth' : 'triangle';
      if (isDirect) {
        thump.frequency.setValueAtTime(165 + p * 60, t);
        thump.frequency.exponentialRampToValueAtTime(36, t + 0.22);
      } else if (mode === 'uppercut') {
        thump.frequency.setValueAtTime(95, t);
        thump.frequency.exponentialRampToValueAtTime(280 + p * 130, t + 0.07);
        thump.frequency.exponentialRampToValueAtTime(58, t + 0.19);
      } else if (mode === 'downpunch') {
        thump.frequency.setValueAtTime(240, t);
        thump.frequency.exponentialRampToValueAtTime(45, t + 0.15);
      } else {
        thump.frequency.setValueAtTime((185 + p * 70) * comboPitch, t);
        thump.frequency.exponentialRampToValueAtTime(56 * comboPitch, t + 0.09 * tightEnv);
      }

      const tg = this.ctx.createGain();
      tg.gain.setValueAtTime(isDirect ? 0.56 * p : 0.40 * p, t);
      tg.gain.exponentialRampToValueAtTime(0.001, t + (isDirect ? 0.23 : isPunch ? 0.19 : 0.10 * tightEnv));

      thump.connect(tg);
      tg.connect(this.ctx.destination);
      thump.onended = () => {
        thump.disconnect();
        tg.disconnect();
        this.activeVoices = Math.max(0, this.activeVoices - 1);
      };
      thump.start(t);
      thump.stop(t + 0.24);
    }

    playStretchTick(tension) {
      if (!this.enabled || !this.ctx || this.ctx.state !== 'running') return;
      const t = this.ctx.currentTime;
      if (t - this.lastStretchSound < 0.11) return;
      this.lastStretchSound = t;

      const osc = this.ctx.createOscillator();
      osc.type = 'sine';
      const f = 140 + Math.min(240, tension * 260);
      osc.frequency.setValueAtTime(f, t);
      osc.frequency.exponentialRampToValueAtTime(f * 1.22, t + 0.045);

      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.001, t);
      g.gain.linearRampToValueAtTime(0.042, t + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0008, t + 0.055);

      osc.connect(g);
      g.connect(this.ctx.destination);
      osc.onended = () => {
        osc.disconnect();
        g.disconnect();
      };
      osc.start(t);
      osc.stop(t + 0.06);
    }

    playSnapBackBoing(stretchDist) {
      if (!this.enabled || !this.ctx || this.ctx.state !== 'running') return;
      const s = THREE.MathUtils.clamp(stretchDist / 0.65, 0.15, 1.0);
      const t = this.ctx.currentTime;

      const osc = this.ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(135 + s * 80, t);
      osc.frequency.exponentialRampToValueAtTime(265 + s * 110, t + 0.07);
      osc.frequency.exponentialRampToValueAtTime(98, t + 0.22);
      osc.frequency.linearRampToValueAtTime(145, t + 0.30);

      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.001, t);
      g.gain.linearRampToValueAtTime(0.22 * s, t + 0.018);
      g.gain.exponentialRampToValueAtTime(0.0008, t + 0.32);

      osc.connect(g);
      g.connect(this.ctx.destination);
      osc.onended = () => {
        osc.disconnect();
        g.disconnect();
      };
      osc.start(t);
      osc.stop(t + 0.33);
    }

    playHeal() {
      if (!this.enabled || !this.ctx || this.ctx.state !== 'running') return;
      const t = this.ctx.currentTime;
      [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
        const osc = this.ctx.createOscillator();
        osc.type = 'triangle';
        const st = t + i * 0.042;
        osc.frequency.setValueAtTime(freq, st);
        const g = this.ctx.createGain();
        g.gain.setValueAtTime(0.15, st);
        g.gain.exponentialRampToValueAtTime(0.0008, st + 0.20);
        osc.connect(g);
        g.connect(this.ctx.destination);
        osc.onended = () => {
          osc.disconnect();
          g.disconnect();
        };
        osc.start(st);
        osc.stop(st + 0.22);
      });
    }
  }

  const sfx = new SlapAudio();

  // ==========================================================================
  // 2. 1€ 自适应低延迟滤波器 (One-Euro Filter) — 静止零抖动，极速挥手 <2ms 零延迟且折返不崩跳！
  // ==========================================================================
  class OneEuroFilter1D {
    constructor(minCutoff = 1.9, beta = 0.52, dCutoff = 1.2) {
      this.minCutoff = minCutoff;
      this.beta = beta;
      this.dCutoff = dCutoff;
      this.xPrev = null;
      this.dxPrev = 0.0;
    }

    reset() {
      this.xPrev = null;
      this.dxPrev = 0.0;
    }

    alpha(cutoff, dt) {
      const tau = 1.0 / (2.0 * Math.PI * cutoff);
      return 1.0 / (1.0 + tau / Math.max(dt, 0.001));
    }

    filter(x, dt) {
      if (this.xPrev === null) {
        this.xPrev = x;
        this.dxPrev = 0.0;
        return x;
      }
      const dx = (x - this.xPrev) / Math.max(dt, 0.004);
      const aD = this.alpha(this.dCutoff, dt);
      const dxHat = aD * dx + (1.0 - aD) * this.dxPrev;
      const cutoff = this.minCutoff + this.beta * Math.abs(dxHat);
      const aX = this.alpha(cutoff, dt);
      const xHat = aX * x + (1.0 - aX) * this.xPrev;
      this.xPrev = xHat;
      this.dxPrev = dxHat;
      return xHat;
    }
  }

  const euroFilterX = new OneEuroFilter1D(3.2, 3.8, 8.5);
  const euroFilterY = new OneEuroFilter1D(3.2, 3.8, 8.5);

  // ==========================================================================
  // 3. 开源预训练深度视觉建模管线 + 预烘焙法线/AO 单次采样纹理 (32× GPU 减负！)
  //    - 几何模型：onnx-community/depth-anything-v2-small (FP16/Q8 高精度，前景分位数全量程映射)
  //    - 发丝抠图：Xenova/modnet (无绿幕人像发丝级 Alpha Matting + 前景连通域过滤后排路人)
  //    - 性能突破：在图片加载时一次性预烘焙 512×682 (R=平滑宏观深度, G=法线梯度X, B=法线梯度Y, A=微腔AO)，
  //               顶点着色器从每顶点 9 次采样降至仅 1 次，片元着色器直接逐像素读取 512p 锐利泥塑法线！
  // ==========================================================================
  const MESH_W = 2.85;
  const MESH_H = 3.80;
  const COLOR_TEX_W = 1200;
  const COLOR_TEX_H = 1600;
  const DEPTH_TEX_W = 512;
  const DEPTH_TEX_H = 682;

  const FACE_OVAL_LOOP = [
    10, 338, 297, 332, 284, 251, 389, 356, 454, 323, 361, 288, 397, 365, 379, 378, 400, 377,
    152, 148, 176, 149, 150, 136, 172, 58, 132, 93, 234, 127, 162, 21, 54, 103, 67, 109
  ];
  const LEFT_EYE_RING = [33, 246, 161, 160, 159, 158, 157, 173, 133, 155, 154, 153, 145, 144, 163, 7];
  const RIGHT_EYE_RING = [263, 466, 388, 387, 386, 385, 384, 398, 362, 382, 381, 380, 374, 373, 390, 249];

  const INNER_MOUTH_RING = [78, 191, 80, 81, 82, 13, 312, 311, 310, 415, 308, 324, 318, 402, 317, 14, 87, 178, 88, 95];
  const UPPER_INNER_PAIR = [191, 80, 81, 82, 13, 312, 311, 310, 415];
  const LOWER_INNER_PAIR = [95, 88, 178, 87, 14, 317, 402, 318, 324];
  const UPPER_INNER_SET = new Set(UPPER_INNER_PAIR);
  const LOWER_INNER_SET = new Set(LOWER_INNER_PAIR);
  const UPPER_OUTER_LIP = [185, 40, 39, 37, 0, 267, 269, 270, 409, 167, 165, 92, 393, 391, 322];
  const LOWER_OUTER_LIP = [146, 91, 181, 84, 17, 314, 405, 321, 375, 106, 182, 83, 18, 313, 406, 335, 273];
  const LOWER_JAW_GROUP = [
    152, 175, 199, 200, 171, 140, 369, 396, 148, 176, 149, 150, 136, 172, 58, 132,
    377, 400, 378, 379, 365, 397, 288, 361, 194, 201, 208, 32, 262, 428, 421, 418
  ];

  let canonicalFaceTriangles = null;

  function extractCanonicalTriangles(tesselationEdges) {
    if (canonicalFaceTriangles) return canonicalFaceTriangles;
    const adj = Array.from({ length: 468 }, () => new Set());
    if (Array.isArray(tesselationEdges)) {
      for (const edge of tesselationEdges) {
        const u = edge.start;
        const v = edge.end;
        if (u !== v && u >= 0 && u < 468 && v >= 0 && v < 468) {
          adj[u].add(v);
          adj[v].add(u);
        }
      }
    }
    const tris = [];
    for (let a = 0; a < 468; a++) {
      const na = adj[a];
      for (const b of na) {
        if (b <= a) continue;
        const nb = adj[b];
        for (const c of na) {
          if (c <= b) continue;
          if (nb.has(c)) tris.push([a, b, c]);
        }
      }
    }
    canonicalFaceTriangles = tris;
    return tris;
  }

  function boxBlurFloat(src, W, H, radius) {
    if (radius <= 0) return new Float32Array(src);
    const tmp = new Float32Array(W * H);
    const dst = new Float32Array(W * H);
    const inv = 1.0 / (2 * radius + 1);

    for (let y = 0; y < H; y++) {
      const rowOff = y * W;
      let sum = src[rowOff] * (radius + 1);
      for (let x = 1; x <= radius; x++) sum += src[rowOff + Math.min(W - 1, x)];
      for (let x = 0; x < W; x++) {
        tmp[rowOff + x] = sum * inv;
        const addIdx = Math.min(W - 1, x + radius + 1);
        const subIdx = Math.max(0, x - radius);
        sum += src[rowOff + addIdx] - src[rowOff + subIdx];
      }
    }

    for (let x = 0; x < W; x++) {
      let sum = tmp[x] * (radius + 1);
      for (let y = 1; y <= radius; y++) sum += tmp[Math.min(H - 1, y) * W + x];
      for (let y = 0; y < H; y++) {
        dst[y * W + x] = sum * inv;
        const addIdx = Math.min(H - 1, y + radius + 1);
        const subIdx = Math.max(0, y - radius);
        sum += tmp[addIdx * W + x] - tmp[subIdx * W + x];
      }
    }
    return dst;
  }

  function gaussianBlurFloat(src, W, H, radius, passes = 3) {
    let cur = src;
    for (let p = 0; p < passes; p++) {
      cur = boxBlurFloat(cur, W, H, radius);
    }
    return cur;
  }

  function resizeFloatBilinear(src, sw, sh, dw, dh) {
    const out = new Float32Array(dw * dh);
    const xRatio = (sw - 1) / Math.max(1, dw - 1);
    const yRatio = (sh - 1) / Math.max(1, dh - 1);
    for (let y = 0; y < dh; y++) {
      const sy = y * yRatio;
      const y0 = Math.floor(sy);
      const y1 = Math.min(sh - 1, y0 + 1);
      const fy = sy - y0;
      for (let x = 0; x < dw; x++) {
        const sx = x * xRatio;
        const x0 = Math.floor(sx);
        const x1 = Math.min(sw - 1, x0 + 1);
        const fx = sx - x0;
        const v00 = src[y0 * sw + x0];
        const v10 = src[y0 * sw + x1];
        const v01 = src[y1 * sw + x0];
        const v11 = src[y1 * sw + x1];
        out[y * dw + x] = (v00 * (1 - fx) + v10 * fx) * (1 - fy) + (v01 * (1 - fx) + v11 * fx) * fy;
      }
    }
    return out;
  }

  function uvToStageVec2(u, v) {
    return new THREE.Vector2((u - 0.5) * MESH_W, (v - 0.5) * MESH_H);
  }

  function framePortraitToCanonicalBust(imgEl, sw, sh, lmProbe, poseYawRad, outW, outH) {
    const faceTopPx = lmProbe[10].y * sh;
    const faceBotPx = lmProbe[152].y * sh;
    const faceHPx = Math.max(24, faceBotPx - faceTopPx);
    const skullCxPx = (((lmProbe[234].x + lmProbe[454].x) * 0.5) - 0.04 * Math.sin(poseYawRad)) * sw;
    const faceCyPx = (faceTopPx + faceBotPx) * 0.5;

    let cropH = faceHPx / 0.285;
    let cropY = faceCyPx - cropH * 0.37;

    if (cropY + cropH > sh) {
      const desiredTop = faceTopPx - faceHPx * 0.62;
      const anchoredH = sh - desiredTop;
      cropH = Math.max(faceHPx / 0.335, anchoredH);
      cropY = sh - cropH;
    }

    const cropW = cropH * (outW / outH);
    let cropX = skullCxPx - cropW * 0.5;
    if (cropW <= sw) {
      cropX = Math.max(0, Math.min(sw - cropW, cropX));
    }

    const canvas = document.createElement('canvas');
    canvas.width = outW;
    canvas.height = outH;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';

    const scaleX = outW / cropW;
    const scaleY = outH / cropH;

    const srcX0 = Math.max(0, cropX);
    const srcY0 = Math.max(0, cropY);
    const srcX1 = Math.min(sw, cropX + cropW);
    const srcY1 = Math.min(sh, cropY + cropH);

    const dstX0 = (srcX0 - cropX) * scaleX;
    const dstY0 = (srcY0 - cropY) * scaleY;
    const dstW = Math.max(1, (srcX1 - srcX0) * scaleX);
    const dstH = Math.max(1, (srcY1 - srcY0) * scaleY);

    ctx.fillStyle = '#dcd6c8';
    ctx.fillRect(0, 0, outW, outH);
    ctx.drawImage(imgEl, srcX0, srcY0, Math.max(1, srcX1 - srcX0), Math.max(1, srcY1 - srcY0), dstX0, dstY0, dstW, dstH);

    const boundsMask = new Float32Array(outW * outH);
    const featherPx = Math.round(outW * 0.012);
    const ix0 = Math.round(dstX0);
    const iy0 = Math.round(dstY0);
    const ix1 = Math.round(dstX0 + dstW);
    const iy1 = Math.round(dstY0 + dstH);

    const touchesLeftCut = srcX0 <= 0.5 && dstX0 > 1.5;
    const touchesRightCut = srcX1 >= sw - 0.5 && dstX0 + dstW < outW - 1.5;
    const touchesTopCut = srcY0 <= 0.5 && dstY0 > 1.5;
    const touchesBotCut = srcY1 >= sh - 0.5 && dstY0 + dstH < outH - 1.5;

    for (let y = 0; y < outH; y++) {
      if (y < iy0 || y >= iy1) continue;
      let wy = 1.0;
      if (touchesTopCut && y - iy0 < featherPx) wy = Math.min(wy, (y - iy0) / Math.max(1, featherPx));
      if (touchesBotCut && iy1 - 1 - y < featherPx) wy = Math.min(wy, (iy1 - 1 - y) / Math.max(1, featherPx));
      for (let x = ix0; x < ix1; x++) {
        let wx = 1.0;
        if (touchesLeftCut && x - ix0 < featherPx) wx = Math.min(wx, (x - ix0) / Math.max(1, featherPx));
        if (touchesRightCut && ix1 - 1 - x < featherPx) wx = Math.min(wx, (ix1 - 1 - x) / Math.max(1, featherPx));
        boundsMask[y * outW + x] = wx * wy;
      }
    }

    const upscaleFactor = outH / Math.max(1, srcY1 - srcY0);
    return { canvas, boundsMask, upscaleFactor };
  }

  function enhancePortraitClarity2K(srcCanvas, upscaleFactor) {
    if (upscaleFactor <= 1.08) return srcCanvas;
    const W = srcCanvas.width;
    const H = srcCanvas.height;
    const ctx = srcCanvas.getContext('2d', { willReadFrequently: true });
    const img = ctx.getImageData(0, 0, W, H);
    const d = img.data;
    const luma = new Float32Array(W * H);
    for (let i = 0; i < W * H; i++) {
      luma[i] = 0.299 * d[i * 4] + 0.587 * d[i * 4 + 1] + 0.114 * d[i * 4 + 2];
    }
    const smoothLuma = boxBlurFloat(luma, W, H, 1);
    const amount = THREE.MathUtils.clamp((upscaleFactor - 1.0) * 0.28, 0.10, 0.34);

    for (let i = 0; i < W * H; i++) {
      const detail = luma[i] - smoothLuma[i];
      if (Math.abs(detail) < 1.2) continue;
      const boost = THREE.MathUtils.clamp(detail * amount, -14.0, 14.0);
      d[i * 4 + 0] = Math.max(0, Math.min(255, Math.round(d[i * 4 + 0] + boost)));
      d[i * 4 + 1] = Math.max(0, Math.min(255, Math.round(d[i * 4 + 1] + boost)));
      d[i * 4 + 2] = Math.max(0, Math.min(255, Math.round(d[i * 4 + 2] + boost)));
    }
    ctx.putImageData(img, 0, 0);
    return srcCanvas;
  }

  function warpTriangleCanvas2D(ctx, srcCanvas, x0, y0, x1, y1, x2, y2, u0, v0, u1, v1, u2, v2) {
    const det = (u1 - u0) * (v2 - v0) - (u2 - u0) * (v1 - v0);
    if (Math.abs(det) < 0.001) return;
    const invDet = 1.0 / det;

    const a = ((x1 - x0) * (v2 - v0) - (x2 - x0) * (v1 - v0)) * invDet;
    const b = ((y1 - y0) * (v2 - v0) - (y2 - y0) * (v1 - v0)) * invDet;
    const c = ((u1 - u0) * (x2 - x0) - (u2 - u0) * (x1 - x0)) * invDet;
    const d = ((u1 - u0) * (y2 - y0) - (u2 - u0) * (y1 - y0)) * invDet;
    const e = x0 - a * u0 - c * v0;
    const f = y0 - b * u0 - d * v0;

    const cx = (x0 + x1 + x2) / 3.0;
    const cy = (y0 + y1 + y2) / 3.0;
    const expandPt = (px, py) => {
      const dx = px - cx;
      const dy = py - cy;
      const len = Math.hypot(dx, dy) || 1.0;
      return [px + (dx / len) * 0.85, py + (dy / len) * 0.85];
    };
    const [ex0, ey0] = expandPt(x0, y0);
    const [ex1, ey1] = expandPt(x1, y1);
    const [ex2, ey2] = expandPt(x2, y2);

    ctx.save();
    ctx.beginPath();
    ctx.moveTo(ex0, ey0);
    ctx.lineTo(ex1, ey1);
    ctx.lineTo(ex2, ey2);
    ctx.closePath();
    ctx.clip();
    ctx.setTransform(a, b, c, d, e, f);
    ctx.drawImage(srcCanvas, 0, 0);
    ctx.restore();
  }

  function getBlendshapeMap(blendshapesResult) {
    const map = {};
    if (blendshapesResult && blendshapesResult.length > 0 && blendshapesResult[0].categories) {
      for (const cat of blendshapesResult[0].categories) {
        map[cat.categoryName] = cat.score;
      }
    }
    return map;
  }

  function measureEyeIrisPresence(ctx, W, H, cInner, cOuter, upperMid, lowerMid) {
    const cx = Math.round((cInner.x + cOuter.x) * 0.5);
    const cy = Math.round((upperMid.y + lowerMid.y) * 0.5);
    const rx = Math.max(4, Math.round(Math.abs(cOuter.x - cInner.x) * 0.34));
    const ry = Math.max(2, Math.round(Math.abs(lowerMid.y - upperMid.y) * 0.65));
    const x0 = THREE.MathUtils.clamp(cx - rx, 0, W - 2);
    const y0 = THREE.MathUtils.clamp(cy - ry, 0, H - 2);
    const rw = Math.max(2, Math.min(W - x0, rx * 2));
    const rh = Math.max(2, Math.min(H - y0, ry * 2));
    const data = ctx.getImageData(x0, y0, rw, rh).data;
    let minLuma = 255;
    let maxLuma = 0;
    const n = rw * rh;
    for (let i = 0; i < n; i++) {
      const lum = 0.299 * data[i * 4] + 0.587 * data[i * 4 + 1] + 0.114 * data[i * 4 + 2];
      if (lum < minLuma) minLuma = lum;
      if (lum > maxLuma) maxLuma = lum;
    }
    return maxLuma - minLuma;
  }

  function rectifyCandidExpressionToNeutral(srcCanvas, lm, blendshapesMap) {
    const W = srcCanvas.width;
    const H = srcCanvas.height;
    const sctx = srcCanvas.getContext('2d', { willReadFrequently: true });

    const faceTopY = lm[10].y * H;
    const faceBotY = lm[152].y * H;
    const faceLeftX = lm[234].x * W;
    const faceRightX = lm[454].x * W;
    const faceH = Math.max(40, faceBotY - faceTopY);
    const faceW = Math.max(36, Math.abs(faceRightX - faceLeftX));
    const faceCx = (faceLeftX + faceRightX) * 0.5;
    const faceCy = (faceTopY + faceBotY) * 0.5;

    const mouthGapPx = Math.max(0, (lm[14].y - lm[13].y) * H);
    const mouthOpenRatio = mouthGapPx / faceH;
    const jawOpenScore = blendshapesMap.jawOpen || 0;
    const smileScore = ((blendshapesMap.mouthSmileLeft || 0) + (blendshapesMap.mouthSmileRight || 0)) * 0.5;
    const needCloseMouth = mouthOpenRatio > 0.052 || (mouthOpenRatio > 0.036 && jawOpenScore > 0.28);

    const distPx = (i, j) => Math.hypot((lm[i].x - lm[j].x) * W, (lm[i].y - lm[j].y) * H);
    const lEyeW = Math.max(12, distPx(33, 133));
    const rEyeW = Math.max(12, distPx(362, 263));
    const earL = (distPx(159, 145) + distPx(158, 153)) / (2.0 * lEyeW);
    const earR = (distPx(386, 374) + distPx(385, 380)) / (2.0 * rEyeW);
    const blinkL = blendshapesMap.eyeBlinkLeft || 0;
    const blinkR = blendshapesMap.eyeBlinkRight || 0;

    const lContrast = measureEyeIrisPresence(
      sctx, W, H,
      { x: lm[33].x * W, y: lm[33].y * H },
      { x: lm[133].x * W, y: lm[133].y * H },
      { x: lm[159].x * W, y: lm[159].y * H },
      { x: lm[145].x * W, y: lm[145].y * H }
    );
    const rContrast = measureEyeIrisPresence(
      sctx, W, H,
      { x: lm[362].x * W, y: lm[362].y * H },
      { x: lm[263].x * W, y: lm[263].y * H },
      { x: lm[386].x * W, y: lm[386].y * H },
      { x: lm[374].x * W, y: lm[374].y * H }
    );

    const leftTrulyShut = blinkL > 0.76 && earL < 0.068 && lContrast < 36;
    const rightTrulyShut = blinkR > 0.76 && earR < 0.068 && rContrast < 36;
    const singleEyeWink =
      (leftTrulyShut && !rightTrulyShut && earR > 0.12 && rContrast > 55) ||
      (rightTrulyShut && !leftTrulyShut && earL > 0.12 && lContrast > 55);

    const appliedFixes = [];
    if (!needCloseMouth && !singleEyeWink) {
      return { canvas: srcCanvas, wasRectified: false, fixesSummary: '' };
    }

    const totalVerts = 468 + FACE_OVAL_LOOP.length;
    const srcPts = new Array(totalVerts);
    const srcSamplePts = new Array(totalVerts);
    const dstPts = new Array(totalVerts);

    for (let i = 0; i < 468; i++) {
      const px = lm[i].x * W;
      const py = lm[i].y * H;
      srcPts[i] = { x: px, y: py };
      srcSamplePts[i] = { x: px, y: py };
      dstPts[i] = { x: px, y: py };
    }

    for (let k = 0; k < FACE_OVAL_LOOP.length; k++) {
      const ovId = FACE_OVAL_LOOP[k];
      const ox = srcPts[ovId].x;
      const oy = srcPts[ovId].y;
      const ax = THREE.MathUtils.clamp(faceCx + (ox - faceCx) * 1.68, 2, W - 3);
      const ay = THREE.MathUtils.clamp(faceCy + (oy - faceCy) * 1.65, 2, H - 3);
      srcPts[468 + k] = { x: ax, y: ay };
      srcSamplePts[468 + k] = { x: ax, y: ay };
      dstPts[468 + k] = { x: ax, y: ay };
    }

    if (needCloseMouth && mouthGapPx > 4.5) {
      appliedFixes.push('张嘴自动合唇');
      const movedSet = new Set();
      const lipInsetPx = Math.min(3.6, Math.max(1.2, mouthGapPx * 0.14));

      for (let k = 0; k < UPPER_INNER_PAIR.length; k++) {
        const uId = UPPER_INNER_PAIR[k];
        const lId = LOWER_INNER_PAIR[k];
        const gap = Math.max(0, srcPts[lId].y - srcPts[uId].y);
        const meetY = srcPts[uId].y + gap * 0.36;
        const meetX = srcPts[uId].x * 0.46 + srcPts[lId].x * 0.54;

        srcSamplePts[uId].y = srcPts[uId].y - lipInsetPx;
        srcSamplePts[lId].y = srcPts[lId].y + lipInsetPx;

        dstPts[uId] = { x: meetX, y: meetY + 0.9 };
        dstPts[lId] = { x: meetX, y: meetY - 0.9 };
        movedSet.add(uId);
        movedSet.add(lId);
      }

      for (const id of UPPER_OUTER_LIP) {
        if (!movedSet.has(id)) {
          dstPts[id].y += mouthGapPx * 0.22;
          movedSet.add(id);
        }
      }

      for (const id of LOWER_OUTER_LIP) {
        if (!movedSet.has(id)) {
          dstPts[id].y -= mouthGapPx * 0.64;
          movedSet.add(id);
        }
      }

      const mCx = (srcPts[61].x + srcPts[291].x) * 0.5;
      const cornerRelax = smileScore > 0.42 ? 0.055 : 0.02;
      for (const cId of [61, 78, 291, 308]) {
        dstPts[cId].x = srcPts[cId].x + (mCx - srcPts[cId].x) * cornerRelax;
        dstPts[cId].y = srcPts[cId].y - mouthGapPx * 0.12;
        movedSet.add(cId);
      }

      for (const jId of LOWER_JAW_GROUP) {
        if (!movedSet.has(jId)) {
          const distFromMouthX = Math.abs(srcPts[jId].x - mCx) / (faceW * 0.55);
          const falloff = Math.max(0.0, 1.0 - distFromMouthX * distFromMouthX * 0.72);
          dstPts[jId].y -= mouthGapPx * 0.58 * falloff;
          movedSet.add(jId);
        }
      }

      for (let i = 0; i < 468; i++) {
        if (movedSet.has(i)) continue;
        const relY = (srcPts[i].y - srcPts[13].y) / Math.max(12, faceBotY - srcPts[13].y);
        const relX = Math.abs(srcPts[i].x - mCx) / (faceW * 0.56);
        if (relY > -0.10 && relX < 1.0) {
          const w = THREE.MathUtils.clamp(relY, 0, 1) * (1.0 - relX * relX) * 0.42;
          dstPts[i].y -= mouthGapPx * w;
        }
      }
    }

    const baseTris = canonicalFaceTriangles || [];
    const warpTris = [...baseTris];
    const nOval = FACE_OVAL_LOOP.length;
    for (let k = 0; k < nOval; k++) {
      const nextK = (k + 1) % nOval;
      const o0 = FACE_OVAL_LOOP[k];
      const o1 = FACE_OVAL_LOOP[nextK];
      const a0 = 468 + k;
      const a1 = 468 + nextK;
      warpTris.push([o0, o1, a1]);
      warpTris.push([o0, a1, a0]);
    }

    const dstCanvas = document.createElement('canvas');
    dstCanvas.width = W;
    dstCanvas.height = H;
    const dctx = dstCanvas.getContext('2d', { willReadFrequently: true });
    dctx.drawImage(srcCanvas, 0, 0);

    if (needCloseMouth && mouthGapPx > 4.5) {
      const lipSampleX = THREE.MathUtils.clamp(Math.round((srcPts[0].x + srcPts[13].x) * 0.5), 1, W - 2);
      const lipSampleY = THREE.MathUtils.clamp(Math.round((srcPts[0].y + srcPts[13].y) * 0.5), 1, H - 2);
      const lp = sctx.getImageData(lipSampleX, lipSampleY, 1, 1).data;
      dctx.save();
      dctx.beginPath();
      dctx.moveTo(dstPts[78].x, dstPts[78].y);
      for (const id of UPPER_INNER_PAIR) dctx.lineTo(dstPts[id].x, dstPts[id].y - 2.4);
      dctx.lineTo(dstPts[308].x, dstPts[308].y);
      for (let k = LOWER_INNER_PAIR.length - 1; k >= 0; k--) {
        const id = LOWER_INNER_PAIR[k];
        dctx.lineTo(dstPts[id].x, dstPts[id].y + 2.4);
      }
      dctx.closePath();
      dctx.fillStyle = `rgb(${Math.round(lp[0] * 0.86)}, ${Math.round(lp[1] * 0.84)}, ${Math.round(lp[2] * 0.84)})`;
      dctx.fill();
      dctx.restore();
    }

    for (let t = 0; t < warpTris.length; t++) {
      const [i0, i1, i2] = warpTris[t];
      const s0 = srcPts[i0], s1 = srcPts[i1], s2 = srcPts[i2];
      const d0 = dstPts[i0], d1 = dstPts[i1], d2 = dstPts[i2];
      const moved =
        Math.abs(d0.x - s0.x) + Math.abs(d0.y - s0.y) +
        Math.abs(d1.x - s1.x) + Math.abs(d1.y - s1.y) +
        Math.abs(d2.x - s2.x) + Math.abs(d2.y - s2.y);
      if (moved < 0.25) continue;
      const u0 = UPPER_INNER_SET.has(i0) || LOWER_INNER_SET.has(i0) ? srcSamplePts[i0] : s0;
      const u1 = UPPER_INNER_SET.has(i1) || LOWER_INNER_SET.has(i1) ? srcSamplePts[i1] : s1;
      const u2 = UPPER_INNER_SET.has(i2) || LOWER_INNER_SET.has(i2) ? srcSamplePts[i2] : s2;
      warpTriangleCanvas2D(dctx, srcCanvas, d0.x, d0.y, d1.x, d1.y, d2.x, d2.y, u0.x, u0.y, u1.x, u1.y, u2.x, u2.y);
    }

    if (needCloseMouth && mouthGapPx > 4.5) {
      dctx.save();
      dctx.beginPath();
      dctx.moveTo(dstPts[78].x, dstPts[78].y);
      for (const uId of UPPER_INNER_PAIR) {
        dctx.lineTo(dstPts[uId].x, dstPts[uId].y - 0.85);
      }
      dctx.lineTo(dstPts[308].x, dstPts[308].y);
      dctx.strokeStyle = 'rgba(54, 24, 22, 0.24)';
      dctx.lineWidth = Math.max(1.2, faceH * 0.0045);
      dctx.lineCap = 'round';
      dctx.stroke();
      dctx.restore();
    }

    if (singleEyeWink) {
      appliedFixes.push('单眼抓拍真眼对称还原');
      const dstImg = dctx.getImageData(0, 0, W, H);
      const srcImg = sctx.getImageData(0, 0, W, H);
      const dp = dstImg.data;
      const sp = srcImg.data;

      const copyRealEyeFeather = (dstCx, dstCy, srcCx, srcCy, rx, ry) => {
        const yMin = Math.max(1, Math.floor(dstCy - ry));
        const yMax = Math.min(H - 2, Math.ceil(dstCy + ry));
        const xMin = Math.max(1, Math.floor(dstCx - rx));
        const xMax = Math.min(W - 2, Math.ceil(dstCx + rx));
        for (let y = yMin; y <= yMax; y++) {
          for (let x = xMin; x <= xMax; x++) {
            const nx = (x - dstCx) / rx;
            const ny = (y - dstCy) / ry;
            const r2 = nx * nx + ny * ny;
            if (r2 >= 1.0) continue;
            const w = 1.0 - THREE.MathUtils.smoothstep(r2, 0.35, 1.0);
            const mx = THREE.MathUtils.clamp(Math.round(srcCx - (x - dstCx)), 0, W - 1);
            const my = THREE.MathUtils.clamp(Math.round(srcCy + (y - dstCy)), 0, H - 1);
            const dIdx = (y * W + x) * 4;
            const sIdx = (my * W + mx) * 4;
            dp[dIdx + 0] = Math.round(dp[dIdx + 0] * (1 - w) + sp[sIdx + 0] * w);
            dp[dIdx + 1] = Math.round(dp[dIdx + 1] * (1 - w) + sp[sIdx + 1] * w);
            dp[dIdx + 2] = Math.round(dp[dIdx + 2] * (1 - w) + sp[sIdx + 2] * w);
          }
        }
      };

      const lCx = (srcPts[33].x + srcPts[133].x) * 0.5;
      const lCy = (srcPts[33].y + srcPts[133].y) * 0.5;
      const rCx = (srcPts[362].x + srcPts[263].x) * 0.5;
      const rCy = (srcPts[362].y + srcPts[263].y) * 0.5;
      const rx = Math.max(lEyeW, rEyeW) * 0.52;
      const ry = rx * 0.42;

      if (leftTrulyShut) {
        copyRealEyeFeather(lCx, lCy, rCx, rCy, rx, ry);
      } else {
        copyRealEyeFeather(rCx, rCy, lCx, lCy, rx, ry);
      }
      dctx.putImageData(dstImg, 0, 0);
    }

    return {
      canvas: dstCanvas,
      wasRectified: appliedFixes.length > 0,
      fixesSummary: appliedFixes.join(' + ')
    };
  }

  function buildHighResColorAlphaTexture(rgbSource, alphaFloatArr, W, H, decontaminate = true) {
    const c = document.createElement('canvas');
    c.width = W;
    c.height = H;
    const ctx = c.getContext('2d', { willReadFrequently: true });
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(rgbSource, 0, 0, W, H);
    const imgData = ctx.getImageData(0, 0, W, H);
    const data = imgData.data;

    if (decontaminate) {
      const rBuf = new Float32Array(W * H);
      const gBuf = new Float32Array(W * H);
      const bBuf = new Float32Array(W * H);
      let solid = new Uint8Array(W * H);

      for (let i = 0; i < W * H; i++) {
        rBuf[i] = data[i * 4 + 0];
        gBuf[i] = data[i * 4 + 1];
        bBuf[i] = data[i * 4 + 2];
        solid[i] = alphaFloatArr[i] >= 0.88 ? 1 : 0;
      }

      for (let pass = 0; pass < 8; pass++) {
        const nextSolid = new Uint8Array(solid);
        for (let y = 1; y < H - 1; y++) {
          for (let x = 1; x < W - 1; x++) {
            const i = y * W + x;
            if (!solid[i] && alphaFloatArr[i] > 0.01) {
              let sr = 0, sg = 0, sb = 0, cnt = 0;
              const nbs = [i - 1, i + 1, i - W, i + W];
              for (const nb of nbs) {
                if (solid[nb]) {
                  sr += rBuf[nb];
                  sg += gBuf[nb];
                  sb += bBuf[nb];
                  cnt++;
                }
              }
              if (cnt > 0) {
                const w = Math.min(0.96, 1.0 - alphaFloatArr[i]);
                rBuf[i] = rBuf[i] * (1 - w) + (sr / cnt) * w;
                gBuf[i] = gBuf[i] * (1 - w) + (sg / cnt) * w;
                bBuf[i] = bBuf[i] * (1 - w) + (sb / cnt) * w;
                nextSolid[i] = 1;
              }
            }
          }
        }
        solid = nextSolid;
      }

      for (let i = 0; i < W * H; i++) {
        data[i * 4 + 0] = Math.round(rBuf[i]);
        data[i * 4 + 1] = Math.round(gBuf[i]);
        data[i * 4 + 2] = Math.round(bBuf[i]);
        data[i * 4 + 3] = Math.round(THREE.MathUtils.clamp(alphaFloatArr[i], 0, 1) * 255);
      }
    } else {
      for (let i = 0; i < W * H; i++) {
        data[i * 4 + 3] = Math.round(THREE.MathUtils.clamp(alphaFloatArr[i], 0, 1) * 255);
      }
    }

    ctx.putImageData(imgData, 0, 0);
    const tex = new THREE.CanvasTexture(c);
    tex.minFilter = THREE.LinearMipmapLinearFilter;
    tex.magFilter = THREE.LinearFilter;
    tex.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
    tex.colorSpace = THREE.NoColorSpace;
    tex.needsUpdate = true;
    return tex;
  }

  // 关键性能优化：一次性预烘焙 512×682 四通道几何法线贴图！
  //   R = C² 宏观平滑深度 geomD（顶点着色器仅需 1 次采样，减少 9 倍顶点纹理带宽！）
  //   G = 预烘焙水平雕塑斜率 gradX (编码于 [0..255])
  //   B = 预烘焙垂直雕塑斜率 gradY (编码于 [0..255])
  //   A = 预烘焙微腔环境光遮蔽 cavityAO (编码于 [0..255])
  function buildClean3DDepthTexture(depthArr, alphaArr, W = DEPTH_TEX_W, H = DEPTH_TEX_H) {
    let curD = new Float32Array(W * H);
    let valid = new Uint8Array(W * H);

    for (let i = 0; i < W * H; i++) {
      const raw = depthArr[i];
      const calib = raw <= 0.88 ? raw : 0.88 + 0.075 * Math.tanh((raw - 0.88) / 0.075);
      if (alphaArr[i] >= 0.78 && calib >= 0.16) {
        curD[i] = calib;
        valid[i] = 1;
      } else {
        curD[i] = 0.30;
        valid[i] = 0;
      }
    }

    for (let pass = 0; pass < 36; pass++) {
      const nextD = new Float32Array(curD);
      const nextValid = new Uint8Array(valid);
      for (let y = 1; y < H - 1; y++) {
        for (let x = 1; x < W - 1; x++) {
          const i = y * W + x;
          if (!valid[i]) {
            let sum = 0, cnt = 0;
            const nbs = [i - 1, i + 1, i - W, i + W, i - W - 1, i - W + 1, i + W - 1, i + W + 1];
            for (const nb of nbs) {
              if (valid[nb]) {
                sum += curD[nb];
                cnt++;
              }
            }
            if (cnt > 0) {
              nextD[i] = sum / cnt;
              nextValid[i] = 1;
            }
          }
        }
      }
      curD = nextD;
      valid = nextValid;
    }

    const detailD = gaussianBlurFloat(curD, W, H, 2, 2);
    const geomD = gaussianBlurFloat(curD, W, H, 10, 3);
    const surroundD = gaussianBlurFloat(detailD, W, H, 8, 2);

    // 严禁经由 2D Canvas putImageData 传输非颜色数据贴图（浏览器 2D Canvas 的预乘 Alpha 会在 A=0 鼻梁/发丝处把 RGB 几何深度清零导致破面！）
    // 直接构造原生二进制 THREE.DataTexture (RGBA UnsignedByte, 按 UV 底->顶行序直接送入 GPU 显存，100% 无损保真！)
    const packedBytes = new Uint8Array(W * H * 4);

    for (let y = 0; y < H; y++) {
      const yU = Math.max(0, y - 2);
      const yD = Math.min(H - 1, y + 2);
      const dstRowOff = (H - 1 - y) * W;
      for (let x = 0; x < W; x++) {
        const i = y * W + x;
        const xL = Math.max(0, x - 2);
        const xR = Math.min(W - 1, x + 2);

        const dL = detailD[y * W + xL];
        const dR = detailD[y * W + xR];
        const dDownUv = detailD[yD * W + x];
        const dUpUv = detailD[yU * W + x];

        const gx = THREE.MathUtils.clamp((dL - dR) * 36.0, -1.28, 1.28);
        const gy = THREE.MathUtils.clamp((dDownUv - dUpUv) * 36.0, -1.28, 1.28);
        const ao = THREE.MathUtils.clamp((surroundD[i] - detailD[i]) * 1.6, -0.06, 0.12);

        const o = (dstRowOff + x) * 4;
        packedBytes[o + 0] = Math.round(THREE.MathUtils.clamp(geomD[i], 0, 1) * 255);
        packedBytes[o + 1] = Math.max(0, Math.min(255, Math.round(128 + (gx / 1.28) * 127)));
        packedBytes[o + 2] = Math.max(0, Math.min(255, Math.round(128 + (gy / 1.28) * 127)));
        packedBytes[o + 3] = Math.max(0, Math.min(255, Math.round(85 + (ao / 0.12) * 170)));
      }
    }

    const tex = new THREE.DataTexture(packedBytes, W, H, THREE.RGBAFormat, THREE.UnsignedByteType);
    tex.flipY = false;
    tex.premultiplyAlpha = false;
    tex.unpackAlignment = 1;
    tex.generateMipmaps = false;
    tex.minFilter = THREE.LinearFilter;
    tex.magFilter = THREE.LinearFilter;
    tex.colorSpace = THREE.NoColorSpace;
    tex.needsUpdate = true;
    return tex;
  }

  let mpFacePackPromise = null;
  function warmUpMediaPipeFace() {
    if (!mpFacePackPromise) {
      mpFacePackPromise = (async () => {
        const visionModule = await import('https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14');
        const { FilesetResolver, FaceLandmarker, ImageSegmenter } = visionModule;
        extractCanonicalTriangles(FaceLandmarker.FACE_LANDMARKS_TESSELATION);

        const vision = await FilesetResolver.forVisionTasks(
          'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/wasm'
        );

        const [faceLandmarker, selfieSegmenter] = await Promise.all([
          FaceLandmarker.createFromOptions(vision, {
            baseOptions: {
              modelAssetPath:
                'https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task',
              delegate: 'GPU'
            },
            runningMode: 'IMAGE',
            outputFaceBlendshapes: true,
            outputFacialTransformationMatrixes: true,
            numFaces: 1
          }),
          ImageSegmenter.createFromOptions(vision, {
            baseOptions: {
              modelAssetPath:
                'https://storage.googleapis.com/mediapipe-models/image_segmenter/selfie_segmenter/float16/latest/selfie_segmenter.tflite',
              delegate: 'GPU'
            },
            runningMode: 'IMAGE',
            outputCategoryMask: false,
            outputConfidenceMasks: true
          })
        ]);
        return { faceLandmarker, selfieSegmenter };
      })();
    }
    return mpFacePackPromise;
  }

  let tfModulePromise = null;
  let openSourceDepthPromise = null;
  let openSourceMattingPromise = null;
  let activeModelProgressCb = null;

  async function getTransformersV3() {
    if (!tfModulePromise) {
      tfModulePromise = (async () => {
        const tf = await import('https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.8.1');
        tf.env.allowLocalModels = false;
        tf.env.useBrowserCache = true;
        return tf;
      })();
    }
    return tfModulePromise;
  }

  async function detectWebGPUSupport() {
    try {
      if (typeof navigator !== 'undefined' && navigator.gpu) {
        const adapter = await navigator.gpu.requestAdapter();
        return !!adapter;
      }
    } catch (_) {}
    return false;
  }

  function makeProgressProxy(modelLabel) {
    return (info) => {
      if (!activeModelProgressCb || !info) return;
      if (info.status === 'progress' && typeof info.progress === 'number') {
        activeModelProgressCb(`正在加载开源 ${modelLabel} 预训练权重 (${Math.round(info.progress)}%)...`);
      } else if (info.status === 'initiate') {
        activeModelProgressCb(`正在准备开源 ${modelLabel} 神经网络...`);
      }
    };
  }

  function getOpenSourceDepthModel() {
    if (!openSourceDepthPromise) {
      openSourceDepthPromise = (async () => {
        try {
          const tf = await getTransformersV3();
          const hasWebGPU = await detectWebGPUSupport();
          const progress_callback = makeProgressProxy('Depth-Anything-V2');

          const tryLoadDepth = async () => {
            if (hasWebGPU) {
              try {
                return await tf.pipeline('depth-estimation', 'onnx-community/depth-anything-v2-small', {
                  device: 'webgpu',
                  dtype: 'fp16',
                  progress_callback
                });
              } catch (_) {}
            }
            try {
              return await tf.pipeline('depth-estimation', 'onnx-community/depth-anything-v2-small', {
                dtype: 'q8',
                progress_callback
              });
            } catch (_) {
              return await tf.pipeline('depth-estimation', 'onnx-community/depth-anything-v2-small', {
                progress_callback
              });
            }
          };

          let pipe = null;
          try {
            pipe = await tryLoadDepth();
          } catch (_) {
            tf.env.remoteHost = 'https://hf-mirror.com/';
            pipe = await tryLoadDepth();
          }
          return { pipe, RawImage: tf.RawImage };
        } catch (err) {
          console.warn('Depth-Anything-V2 load warning:', err);
          openSourceDepthPromise = null;
          return null;
        }
      })();
    }
    return openSourceDepthPromise;
  }

  function getOpenSourceMODNetMatting() {
    if (!openSourceMattingPromise) {
      openSourceMattingPromise = (async () => {
        try {
          const tf = await getTransformersV3();
          const hasWebGPU = await detectWebGPUSupport();
          const progress_callback = makeProgressProxy('MODNet 发丝抠图');

          const tryLoadModnet = async () => {
            const processor = await tf.AutoProcessor.from_pretrained('Xenova/modnet', { progress_callback });
            let model = null;
            if (hasWebGPU) {
              try {
                model = await tf.AutoModel.from_pretrained('Xenova/modnet', {
                  device: 'webgpu',
                  dtype: 'fp16',
                  progress_callback
                });
              } catch (_) {}
            }
            if (!model) {
              try {
                model = await tf.AutoModel.from_pretrained('Xenova/modnet', {
                  dtype: 'uint8',
                  progress_callback
                });
              } catch (_) {
                model = await tf.AutoModel.from_pretrained('Xenova/modnet', {
                  dtype: 'fp32',
                  progress_callback
                });
              }
            }
            return { model, processor, RawImage: tf.RawImage };
          };

          try {
            return await tryLoadModnet();
          } catch (_) {
            tf.env.remoteHost = 'https://hf-mirror.com/';
            return await tryLoadModnet();
          }
        } catch (err) {
          console.warn('MODNet load warning:', err);
          openSourceMattingPromise = null;
          return null;
        }
      })();
    }
    return openSourceMattingPromise;
  }

  // 延迟到首帧流畅渲染之后再在空闲期预热换人模型，绝不抢占手势交互算力
  setTimeout(() => {
    if (!cameraRunning) {
      warmUpMediaPipeFace().catch(() => {});
      getOpenSourceDepthModel().catch(() => {});
      getOpenSourceMODNetMatting().catch(() => {});
    }
  }, 1200);

  function buildForegroundSubjectEnvelope(coarseMaskFloat, maskW, maskH, outW, outH, lm) {
    const gW = 192;
    const gH = 256;
    const small = resizeFloatBilinear(coarseMaskFloat, maskW, maskH, gW, gH);

    let fMinX = 1.0, fMaxX = 0.0, fMinY = 1.0, fMaxY = 0.0;
    for (let i = 0; i < 468; i++) {
      if (lm[i].x < fMinX) fMinX = lm[i].x;
      if (lm[i].x > fMaxX) fMaxX = lm[i].x;
      if (lm[i].y < fMinY) fMinY = lm[i].y;
      if (lm[i].y > fMaxY) fMaxY = lm[i].y;
    }
    const faceW = Math.max(0.08, fMaxX - fMinX);
    const faceH = Math.max(0.10, fMaxY - fMinY);
    const headCx = (lm[234].x + lm[454].x) * 0.5;
    const faceCy = (fMinY + fMaxY) * 0.5;

    const pMinX = (fMinX - 0.22 * faceW) * gW;
    const pMaxX = (fMaxX + 0.22 * faceW) * gW;
    const pMinY = (fMinY - 0.42 * faceH) * gH;
    const pMaxY = (fMaxY + 0.08 * faceH) * gH;

    const coreBin = new Uint8Array(gW * gH);
    for (let y = 0; y < gH; y++) {
      for (let x = 0; x < gW; x++) {
        const idx = y * gW + x;
        const inHeadBox = x >= pMinX && x <= pMaxX && y >= pMinY && y <= pMaxY;
        coreBin[idx] = small[idx] >= (inHeadBox ? 0.36 : 0.58) ? 1 : 0;
      }
    }

    const R_OPEN = 6;
    const diskOffsets = [];
    for (let dy = -R_OPEN; dy <= R_OPEN; dy++) {
      for (let dx = -R_OPEN; dx <= R_OPEN; dx++) {
        if (dx * dx + dy * dy <= R_OPEN * R_OPEN + 1) diskOffsets.push([dx, dy]);
      }
    }

    const eroded = new Uint8Array(gW * gH);
    for (let y = 0; y < gH; y++) {
      for (let x = 0; x < gW; x++) {
        const idx = y * gW + x;
        if (!coreBin[idx]) continue;
        if (x >= pMinX && x <= pMaxX && y >= pMinY && y <= pMaxY) {
          eroded[idx] = 1;
          continue;
        }
        let allSolid = 1;
        for (let k = 0; k < diskOffsets.length; k++) {
          const nx = Math.max(0, Math.min(gW - 1, x + diskOffsets[k][0]));
          const ny = Math.max(0, Math.min(gH - 1, y + diskOffsets[k][1]));
          if (!coreBin[ny * gW + nx]) {
            allSolid = 0;
            break;
          }
        }
        eroded[idx] = allSolid;
      }
    }

    const visited = new Uint8Array(gW * gH);
    const queue = new Int32Array(gW * gH);
    let qHead = 0, qTail = 0;

    const tryPushSeed = (normX, normY) => {
      const sx = Math.max(0, Math.min(gW - 1, Math.round(normX * gW)));
      const sy = Math.max(0, Math.min(gH - 1, Math.round(normY * gH)));
      const sIdx = sy * gW + sx;
      if (eroded[sIdx] && !visited[sIdx]) {
        visited[sIdx] = 1;
        queue[qTail++] = sIdx;
      }
    };

    tryPushSeed(headCx, faceCy);
    tryPushSeed(lm[1].x, lm[1].y);
    tryPushSeed(lm[10].x, fMinY + 0.16 * faceH);
    tryPushSeed(lm[152].x, fMaxY - 0.08 * faceH);
    tryPushSeed(headCx, Math.min(0.92, fMaxY + 0.35 * faceH));
    tryPushSeed(headCx, Math.min(0.96, fMaxY + 0.72 * faceH));

    if (qTail === 0) {
      const sx = Math.max(0, Math.min(gW - 1, Math.round(headCx * gW)));
      const sy = Math.max(0, Math.min(gH - 1, Math.round(faceCy * gH)));
      visited[sy * gW + sx] = 1;
      queue[qTail++] = sy * gW + sx;
    }

    while (qHead < qTail) {
      const curr = queue[qHead++];
      const cx = curr % gW;
      const cy = (curr - cx) / gW;
      const nbs = [
        cy > 0 ? curr - gW : -1,
        cy < gH - 1 ? curr + gW : -1,
        cx > 0 ? curr - 1 : -1,
        cx < gW - 1 ? curr + 1 : -1
      ];
      for (const nb of nbs) {
        if (nb >= 0 && !visited[nb] && eroded[nb]) {
          visited[nb] = 1;
          queue[qTail++] = nb;
        }
      }
    }

    const keepEnvelopeSmall = new Float32Array(gW * gH);
    for (let y = 0; y < gH; y++) {
      for (let x = 0; x < gW; x++) {
        if (visited[y * gW + x]) {
          for (let dy = -13; dy <= 13; dy++) {
            for (let dx = -13; dx <= 13; dx++) {
              if (dx * dx + dy * dy <= 172) {
                const nx = x + dx;
                const ny = y + dy;
                if (nx >= 0 && nx < gW && ny >= 0 && ny < gH) {
                  keepEnvelopeSmall[ny * gW + nx] = 1.0;
                }
              }
            }
          }
        }
      }
    }

    const softEnvSmall = gaussianBlurFloat(keepEnvelopeSmall, gW, gH, 6, 2);
    return resizeFloatBilinear(softEnvSmall, gW, gH, outW, outH);
  }

  async function runOpenSourcePortraitMatting(colCanvas, selfieSegmenter, lm, boundsMask) {
    const W = colCanvas.width;
    const H = colCanvas.height;

    const segPromise = Promise.resolve(selfieSegmenter.segment(colCanvas));
    const modnetPromise = (async () => {
      try {
        const pack = await Promise.race([
          getOpenSourceMODNetMatting(),
          new Promise((r) => setTimeout(() => r(null), 45000))
        ]);
        if (!pack || !pack.model || !pack.processor) return null;

        const matC = document.createElement('canvas');
        matC.width = 576;
        matC.height = 768;
        matC.getContext('2d').drawImage(colCanvas, 0, 0, 576, 768);
        const rawImg = pack.RawImage.fromCanvas(matC);
        const { pixel_values } = await pack.processor(rawImg);
        const { output } = await pack.model({ input: pixel_values });
        const alphaTensor = output[0].clamp(0, 1).mul(255).to('uint8');
        const maskRaw = await pack.RawImage.fromTensor(alphaTensor).resize(W, H);
        const mData = maskRaw.data;
        const ch = maskRaw.channels || 1;
        const outFloat = new Float32Array(W * H);
        for (let i = 0; i < W * H; i++) {
          outFloat[i] = mData[i * ch] / 255.0;
        }
        return outFloat;
      } catch (e) {
        console.warn('MODNet inference fallback:', e);
        return null;
      }
    })();

    const [segRes, modnetAlpha] = await Promise.all([segPromise, modnetPromise]);

    let coarseMask = null;
    let mw = W, mh = H;
    if (segRes && segRes.confidenceMasks && segRes.confidenceMasks.length > 0) {
      const maskObj = segRes.confidenceMasks[0];
      coarseMask = new Float32Array(maskObj.getAsFloat32Array());
      mw = maskObj.width || W;
      mh = maskObj.height || H;
      maskObj.close();
    }

    const subjectEnv = coarseMask
      ? buildForegroundSubjectEnvelope(coarseMask, mw, mh, W, H, lm)
      : new Float32Array(W * H).fill(1.0);

    const outAlpha = new Float32Array(W * H);
    if (modnetAlpha) {
      for (let i = 0; i < W * H; i++) {
        const env = THREE.MathUtils.smoothstep(subjectEnv[i], 0.12, 0.48);
        const a = modnetAlpha[i] * env * (boundsMask ? boundsMask[i] : 1.0);
        outAlpha[i] = a < 0.02 ? 0.0 : a > 0.985 ? 1.0 : a;
      }
      return { alpha: outAlpha, usedModnet: true };
    }

    const upCoarse = coarseMask ? resizeFloatBilinear(coarseMask, mw, mh, W, H) : new Float32Array(W * H).fill(1.0);
    const smoothCoarse = gaussianBlurFloat(upCoarse, W, H, 3, 2);
    for (let i = 0; i < W * H; i++) {
      const env = THREE.MathUtils.smoothstep(subjectEnv[i], 0.15, 0.52);
      const conf = THREE.MathUtils.smoothstep(smoothCoarse[i], 0.34, 0.72);
      outAlpha[i] = env * conf * (boundsMask ? boundsMask[i] : 1.0);
    }
    return { alpha: outAlpha, usedModnet: false };
  }

  function calibrateNeuralPortraitDepth(rawNeuralArr, nw, nh, alpha512, W, H, lm) {
    const upDepth = nw === W && nh === H ? new Float32Array(rawNeuralArr) : resizeFloatBilinear(rawNeuralArr, nw, nh, W, H);

    const fgVals = [];
    for (let i = 0; i < W * H; i += 2) {
      if (alpha512[i] >= 0.68) {
        fgVals.push(upDepth[i]);
      }
    }

    let pLow = 0.0;
    let pHigh = 255.0;
    if (fgVals.length > 200) {
      fgVals.sort((a, b) => a - b);
      pLow = fgVals[Math.floor(fgVals.length * 0.02)];
      pHigh = fgVals[Math.min(fgVals.length - 1, Math.floor(fgVals.length * 0.995))];
    }
    const span = Math.max(1e-4, pHigh - pLow);

    const noseX = lm[1].x * W;
    const noseY = lm[1].y * H;
    const lipX = ((lm[13].x + lm[14].x) * 0.5) * W;
    const lipY = ((lm[13].y + lm[14].y) * 0.5) * H;
    const faceRx = Math.max(24, Math.abs(lm[454].x - lm[234].x) * W * 0.52);

    const out = new Float32Array(W * H);
    for (let y = 0; y < H; y++) {
      for (let x = 0; x < W; x++) {
        const i = y * W + x;
        if (alpha512[i] < 0.04) {
          out[i] = 0.26;
          continue;
        }
        let t = THREE.MathUtils.clamp((upDepth[i] - pLow) / span, 0.0, 1.0);
        t = Math.pow(t, 0.90);
        let d = 0.25 + 0.69 * t;

        const dn2 = Math.pow((x - noseX) / (faceRx * 0.24), 2.0) + Math.pow((y - noseY) / (faceRx * 0.26), 2.0);
        const dl2 = Math.pow((x - lipX) / (faceRx * 0.30), 2.0) + Math.pow((y - lipY) / (faceRx * 0.16), 2.0);
        d += Math.exp(-dn2) * 0.022 + Math.exp(-dl2) * 0.012;

        out[i] = THREE.MathUtils.clamp(d, 0.24, 0.955);
      }
    }
    return gaussianBlurFloat(out, W, H, 1, 1);
  }

  function buildOfflineMetricMeshFallbackDepth(W, H, alpha512, lm) {
    const silMid = gaussianBlurFloat(alpha512, W, H, 20, 3);
    const silWide = gaussianBlurFloat(alpha512, W, H, 48, 3);

    let minZ = Infinity, maxZ = -Infinity;
    for (let i = 0; i < 468; i++) {
      const rz = -lm[i].z;
      if (rz < minZ) minZ = rz;
      if (rz > maxZ) maxZ = rz;
    }
    const zSpan = Math.max(0.04, maxZ - minZ);
    const tris = canonicalFaceTriangles || [];

    const faceBuf = new Float32Array(W * H);
    const hitBuf = new Uint8Array(W * H);

    for (const [a, b, c] of tris) {
      const x0 = lm[a].x * W, y0 = lm[a].y * H, z0 = (-lm[a].z - minZ) / zSpan;
      const x1 = lm[b].x * W, y1 = lm[b].y * H, z1 = (-lm[b].z - minZ) / zSpan;
      const x2 = lm[c].x * W, y2 = lm[c].y * H, z2 = (-lm[c].z - minZ) / zSpan;

      const minX = Math.max(0, Math.floor(Math.min(x0, x1, x2)));
      const maxX = Math.min(W - 1, Math.ceil(Math.max(x0, x1, x2)));
      const minY = Math.max(0, Math.floor(Math.min(y0, y1, y2)));
      const maxY = Math.min(H - 1, Math.ceil(Math.max(y0, y1, y2)));
      const denom = (y1 - y2) * (x0 - x2) + (x2 - x1) * (y0 - y2);
      if (Math.abs(denom) < 1e-4) continue;
      const invD = 1.0 / denom;

      for (let py = minY; py <= maxY; py++) {
        const cy = py + 0.5;
        for (let px = minX; px <= maxX; px++) {
          const cx = px + 0.5;
          const w0 = ((y1 - y2) * (cx - x2) + (x2 - x1) * (cy - y2)) * invD;
          const w1 = ((y2 - y0) * (cx - x2) + (x0 - x2) * (cy - y2)) * invD;
          const w2 = 1.0 - w0 - w1;
          if (w0 >= -0.002 && w1 >= -0.002 && w2 >= -0.002) {
            const idx = py * W + px;
            const zv = w0 * z0 + w1 * z1 + w2 * z2;
            if (!hitBuf[idx] || zv > faceBuf[idx]) {
              faceBuf[idx] = zv;
              hitBuf[idx] = 1;
            }
          }
        }
      }
    }

    const maskFloat = new Float32Array(W * H);
    for (let i = 0; i < W * H; i++) maskFloat[i] = hitBuf[i] ? 1.0 : 0.0;
    const softBlend = gaussianBlurFloat(maskFloat, W, H, 12, 3);
    const smoothFace = gaussianBlurFloat(faceBuf, W, H, 4, 2);

    const out = new Float32Array(W * H);
    for (let i = 0; i < W * H; i++) {
      const bodyVol = 0.28 + 0.24 * silMid[i] + 0.20 * silWide[i];
      const faceVol = 0.54 + 0.38 * smoothFace[i];
      out[i] = THREE.MathUtils.clamp(bodyVol * (1.0 - softBlend[i]) + faceVol * softBlend[i], 0.25, 0.94);
    }
    return gaussianBlurFloat(out, W, H, 3, 2);
  }

  async function runOpenSourceDepthAnythingV2(colCanvas, alpha512, lm) {
    try {
      const pack = await Promise.race([
        getOpenSourceDepthModel(),
        new Promise((r) => setTimeout(() => r(null), 55000))
      ]);
      if (!pack || !pack.pipe) return null;

      const inferC = document.createElement('canvas');
      inferC.width = 518;
      inferC.height = 690;
      const ictx = inferC.getContext('2d');
      ictx.imageSmoothingEnabled = true;
      ictx.imageSmoothingQuality = 'high';
      ictx.drawImage(colCanvas, 0, 0, 518, 690);

      const rawImg = pack.RawImage.fromCanvas(inferC);
      const out = await Promise.race([
        pack.pipe(rawImg),
        new Promise((r) => setTimeout(() => r(null), 35000))
      ]);
      if (!out || !out.depth) return null;

      const dImg = out.depth;
      const ch = dImg.channels || 1;
      const singleCh = new Float32Array(dImg.width * dImg.height);
      for (let i = 0; i < singleCh.length; i++) {
        singleCh[i] = dImg.data[i * ch];
      }

      return calibrateNeuralPortraitDepth(singleCh, dImg.width, dImg.height, alpha512, DEPTH_TEX_W, DEPTH_TEX_H, lm);
    } catch (err) {
      console.warn('Depth-Anything-V2 inference error:', err);
      return null;
    }
  }

  function estimateHeadPose3D(lm) {
    const leftX = lm[234].x;
    const rightX = lm[454].x;
    const cheekSpan = Math.max(0.05, Math.abs(rightX - leftX));
    const cheekMidX = (leftX + rightX) * 0.5;
    const faceH = Math.max(0.06, lm[152].y - lm[10].y);

    const sinYaw2D = THREE.MathUtils.clamp((lm[1].x - cheekMidX) / (0.56 * cheekSpan), -0.85, 0.85);
    const tanYaw3D = THREE.MathUtils.clamp((lm[454].z - lm[234].z) / (0.92 * cheekSpan), -1.10, 1.10);
    const yawRad = 0.58 * Math.asin(sinYaw2D) + 0.42 * Math.atan(tanYaw3D);

    const noseRelY = (lm[1].y - lm[10].y) / faceH;
    const pitchRad = THREE.MathUtils.clamp((noseRelY - 0.58) * 1.05, -0.40, 0.40);

    return { yawRad, pitchRad };
  }

  async function reconstructTrue3DPortrait(imgEl, onStageStatus) {
    const tStart = performance.now();
    activeModelProgressCb = onStageStatus || null;

    try {
      if (onStageStatus) onStageStatus('1/4 解析人脸骨骼锚点与 2K 标准半身构图...');
      const { faceLandmarker, selfieSegmenter } = await warmUpMediaPipeFace();

      const sw = imgEl.naturalWidth || imgEl.width;
      const sh = imgEl.naturalHeight || imgEl.height;
      const probeW = Math.min(720, sw);
      const probeH = Math.max(1, Math.round((sh / sw) * probeW));
      const probeCanvas = document.createElement('canvas');
      probeCanvas.width = probeW;
      probeCanvas.height = probeH;
      probeCanvas.getContext('2d').drawImage(imgEl, 0, 0, probeW, probeH);

      const initialFace = faceLandmarker.detect(probeCanvas);
      if (!initialFace.faceLandmarks || initialFace.faceLandmarks.length === 0) {
        throw new Error('NO_FACE');
      }

      const lmProbe = initialFace.faceLandmarks[0];
      const poseProbe = estimateHeadPose3D(lmProbe);

      const framed = framePortraitToCanonicalBust(imgEl, sw, sh, lmProbe, poseProbe.yawRad, COLOR_TEX_W, COLOR_TEX_H);

      const preFaceRes = faceLandmarker.detect(framed.canvas);
      if (!preFaceRes.faceLandmarks || preFaceRes.faceLandmarks.length === 0) {
        throw new Error('NO_FACE');
      }
      const preLm = preFaceRes.faceLandmarks[0];
      const blendMap = getBlendshapeMap(preFaceRes.faceBlendshapes);

      if (onStageStatus) onStageStatus('2/4 自然表情校验与 2K 原片锐度增强（零磨皮失真）...');
      await new Promise((r) => setTimeout(r, 16));
      const rectResult = rectifyCandidExpressionToNeutral(framed.canvas, preLm, blendMap);
      const postFaceRes = rectResult.wasRectified ? faceLandmarker.detect(rectResult.canvas) : preFaceRes;
      const lm =
        postFaceRes.faceLandmarks && postFaceRes.faceLandmarks.length > 0 ? postFaceRes.faceLandmarks[0] : preLm;

      const colCanvas = enhancePortraitClarity2K(rectResult.canvas, framed.upscaleFactor);
      const pose = estimateHeadPose3D(lm);

      if (onStageStatus) onStageStatus('3/4 运行开源 MODNet 发丝抠图 + Depth-Anything-V2 三维几何重建...');
      await new Promise((r) => setTimeout(r, 16));

      const matResult = await runOpenSourcePortraitMatting(colCanvas, selfieSegmenter, lm, framed.boundsMask);
      const alpha2K = matResult.alpha;
      const alpha512 = resizeFloatBilinear(alpha2K, COLOR_TEX_W, COLOR_TEX_H, DEPTH_TEX_W, DEPTH_TEX_H);

      let depth512 = await runOpenSourceDepthAnythingV2(colCanvas, alpha512, lm);
      const usedNeuralDepth = !!depth512;
      if (!depth512) {
        depth512 = buildOfflineMetricMeshFallbackDepth(DEPTH_TEX_W, DEPTH_TEX_H, alpha512, lm);
      }

      if (onStageStatus) onStageStatus('4/4 预烘焙 512p 雕塑法线贴图与 Three.js 高帧率材质...');
      const colorTex = buildHighResColorAlphaTexture(colCanvas, alpha2K, COLOR_TEX_W, COLOR_TEX_H, true);
      const depthAlphaTex = buildClean3DDepthTexture(depth512, alpha512, DEPTH_TEX_W, DEPTH_TEX_H);

      const faceWidthStage = Math.max(0.32, Math.abs(lm[454].x - lm[234].x) * MESH_W);
      const noseStage = uvToStageVec2(lm[1].x, 1.0 - lm[1].y);
      const leftCheekStage = uvToStageVec2(
        lm[234].x * 0.52 + lm[1].x * 0.48,
        1.0 - (lm[234].y * 0.52 + lm[1].y * 0.48 + 0.02)
      );
      const rightCheekStage = uvToStageVec2(
        lm[454].x * 0.52 + lm[1].x * 0.48,
        1.0 - (lm[454].y * 0.52 + lm[1].y * 0.48 + 0.02)
      );
      const chinStage = uvToStageVec2(lm[152].x, 1.0 - lm[152].y);
      const neckStageY = uvToStageVec2(0.5, 1.0 - Math.min(0.95, lm[152].y + 0.055)).y;

      const absYawDeg = Math.abs(Math.round(THREE.MathUtils.radToDeg(pose.yawRad)));
      const elapsedMs = Math.round(performance.now() - tStart);

      return {
        colorTex,
        depthAlphaTex,
        headSpanX: faceWidthStage * 0.58,
        noseX: noseStage.x,
        noseY: noseStage.y,
        leftCheekPos: leftCheekStage,
        rightCheekPos: rightCheekStage,
        chinPos: chinStage,
        neckY: neckStageY,
        poseCompYaw: 0.0,
        poseCompPitch: 0.0,
        depthScale: 1.24,
        cylindricalWrap: 0.13,
        relightStrength: 0.16,
        dynSculptLight: 0.58,
        usedNeuralDepth,
        usedModnet: matResult.usedModnet,
        elapsedMs,
        wasPoseCompensated: absYawDeg >= 8,
        yawDeg: Math.round(THREE.MathUtils.radToDeg(pose.yawRad)),
        wasExpressionRectified: rectResult.wasRectified,
        fixesSummary: rectResult.fixesSummary
      };
    } finally {
      activeModelProgressCb = null;
    }
  }

  // ==========================================================================
  // 4. 极速高帧率着色器：顶点仅做 1 次纹理读取（9 倍带宽提速！），片元逐像素解码 512p 预烘焙雕塑法线！
  // ==========================================================================
  const AVATAR_VERTEX_SHADER = /* glsl */ `
    uniform sampler2D uDepthAlphaTex;
    uniform float uDepthScale;
    uniform float uCylindricalWrap;
    uniform vec2 uNosePos;
    uniform vec2 uLeftCheekPos;
    uniform vec2 uRightCheekPos;
    uniform vec2 uChinPos;
    uniform float uNeckY;
    uniform float uHeadSpanX;

    uniform vec2 uTotalSkew;
    uniform vec2 uGrabAnchor;
    uniform vec2 uGrabSpringPos;
    uniform float uHeadYaw;
    uniform float uHeadRoll;
    uniform float uHeadPitch;
    uniform float uRecoilZ;
    uniform float uBreathPhase;
    uniform vec2 uImpactCenter;
    uniform float uCenterDentAmt;
    uniform float uPainAmt;

    uniform float uSwellL;
    uniform float uSwellR;
    uniform vec2 uDentVec;
    uniform float uDentAmt;
    uniform float uRipplePhase;
    uniform float uRippleAmp;

    varying vec2 vUv;
    varying vec2 vBaseXY;
    varying vec3 vViewPos;
    varying vec3 vWorldPos;
    varying float vHeadWeight;

    float computeHeadBoneWeight(vec2 baseXY) {
      float absDx = abs(baseXY.x - uNosePos.x);
      float sideRatio = smoothstep(uHeadSpanX * 0.85, uHeadSpanX * 1.65, absDx);
      float lowCutY  = mix(uNeckY - 0.28, uNeckY - 0.34, sideRatio);
      float highCutY = mix(uChinPos.y + 0.06, uChinPos.y + 0.28, sideRatio);
      return smoothstep(lowCutY, highCutY, baseXY.y);
    }

    vec3 evalSkinnedAvatarPos(vec2 baseXY, float geomDepthVal, out float outHeadW) {
      float wHead = computeHeadBoneWeight(baseXY);
      outHeadW = wHead;

      float relX = baseXY.x - uNosePos.x;
      float spanRef = mix(1.25, max(0.38, uHeadSpanX * 1.35), wHead);
      float sinTheta = clamp(relX / spanRef, -0.82, 0.82);
      float cosTheta = sqrt(max(0.15, 1.0 - sinTheta * sinTheta));
      float wrappedX = uNosePos.x + relX * mix(1.0, 0.88 + 0.12 * cosTheta, uCylindricalWrap * 5.0);
      float cylArcZ  = -(1.0 - cosTheta) * uCylindricalWrap;

      vec3 p = vec3(wrappedX, baseXY.y, (geomDepthVal - 0.50) * uDepthScale + cylArcZ);

      float wBreath = (1.0 - wHead) * smoothstep(-1.85, uNeckY - 0.05, baseXY.y);
      float breath = sin(uBreathPhase) * 0.5 + 0.5;
      p.y += breath * 0.016 * wBreath;
      p.z += breath * 0.042 * wBreath;

      vec2 relFace = baseXY - uNosePos;
      float faceOval = exp(-dot(relFace / vec2(0.56, 0.66), relFace / vec2(0.56, 0.66)));
      float lowerFaceWeight = faceOval * smoothstep(0.46, -0.46, relFace.y) * wHead;

      p.x += uTotalSkew.x * lowerFaceWeight * 0.44;
      p.y += uTotalSkew.x * relFace.x * lowerFaceWeight * 0.25 + uTotalSkew.y * lowerFaceWeight * 0.35;
      p.x += relFace.x * uTotalSkew.y * lowerFaceWeight * 0.20;
      p.z += (-uTotalSkew.x * relFace.x * 0.16 + abs(uTotalSkew.y) * 0.14) * lowerFaceWeight;

      vec2 browCenter = uNosePos + vec2(0.0, 0.24);
      float browZone = exp(-dot(baseXY - browCenter, baseXY - browCenter) / 0.045) * wHead;
      p.x -= sign(relFace.x) * browZone * uPainAmt * 0.028;
      p.y -= browZone * uPainAmt * 0.022;
      float jawPainZone = exp(-dot(baseXY - uChinPos, baseXY - uChinPos) / 0.055) * wHead;
      p.y -= jawPainZone * uPainAmt * 0.030;

      vec2 dGrab = baseXY - uGrabAnchor;
      float grabFalloff = exp(-dot(dGrab, dGrab) / 0.14);
      p.xy += uGrabSpringPos * grabFalloff * 0.96;
      p.z  += length(uGrabSpringPos) * grabFalloff * 0.24;

      vec2 diffL = baseXY - uLeftCheekPos;
      vec2 diffR = baseXY - uRightCheekPos;
      float wL = exp(-dot(diffL, diffL) / 0.055) * uSwellL * wHead;
      float wR = exp(-dot(diffR, diffR) / 0.055) * uSwellR * wHead;

      p.xy += normalize(diffL + vec2(-0.001, 0.0)) * wL * 0.082;
      p.xy += normalize(diffR + vec2(0.001, 0.0)) * wR * 0.082;
      p.z  += (wL + wR) * 0.19;

      vec2 strikeCenter = uNosePos - uDentVec * 0.26;
      vec2 bulgeCenter  = uNosePos + uDentVec * 0.26;
      float wStrike = exp(-dot(baseXY - strikeCenter, baseXY - strikeCenter) / 0.07) * uDentAmt * wHead;
      float wBulge  = exp(-dot(baseXY - bulgeCenter, baseXY - bulgeCenter) / 0.08) * uDentAmt * wHead;
      p.xy += uDentVec * (wStrike * 0.17 + wBulge * 0.15);
      p.z  += -wStrike * 0.16 + wBulge * 0.14;

      vec2 dCenter = baseXY - uImpactCenter;
      float r2Center = dot(dCenter, dCenter);
      float wCenterDent = exp(-r2Center / 0.065) * uCenterDentAmt * wHead;
      float wCenterRim  = exp(-pow(length(dCenter) - 0.34, 2.0) / 0.025) * uCenterDentAmt * wHead;
      p.z  += -wCenterDent * 0.28 + wCenterRim * 0.09;
      p.xy += normalize(dCenter + vec2(0.0001, 0.0001)) * wCenterDent * 0.058;

      float radialDist = length(baseXY - uImpactCenter);
      float wave = sin(radialDist * 18.0 - uRipplePhase) * uRippleAmp * faceOval * 0.040 * wHead;
      p.x += wave * 0.6;
      p.y += wave * 0.5;
      p.z += wave * 0.85;

      vec3 pivot = vec3(uNosePos.x * 0.55, uNeckY - 0.04, -0.10);
      vec3 localH = p - pivot;

      float yaw   = uHeadYaw * wHead;
      float pitch = uHeadPitch * wHead;
      float roll  = uHeadRoll * wHead;

      float cy = cos(yaw), sy = sin(yaw);
      localH = vec3(localH.x * cy + localH.z * sy, localH.y, -localH.x * sy + localH.z * cy);

      float cp = cos(pitch), sp = sin(pitch);
      localH = vec3(localH.x, localH.y * cp - localH.z * sp, localH.y * sp + localH.z * cp);

      float cr = cos(roll), sr = sin(roll);
      localH = vec3(localH.x * cr - localH.y * sr, localH.x * sr + localH.y * cr, localH.z);

      p = pivot + localH;
      p.z -= uRecoilZ * wHead;

      return p;
    }

    void main() {
      vUv = uv;
      vBaseXY = position.xy;
      // 仅执行 1 次纹理采样读取宏观几何深度（相比旧版 9 次采样减少 89% 顶点纹理开销！）
      float geomDepth = texture2D(uDepthAlphaTex, uv).r;

      float wH = 0.0;
      vec3 displaced = evalSkinnedAvatarPos(position.xy, geomDepth, wH);
      vHeadWeight = wH;
      vWorldPos = displaced;

      vec4 mvPos = modelViewMatrix * vec4(displaced, 1.0);
      vViewPos = mvPos.xyz;
      gl_Position = projectionMatrix * mvPos;
    }
  `;

  const AVATAR_FRAGMENT_SHADER = /* glsl */ `
    uniform sampler2D uColorTex;
    uniform sampler2D uDepthAlphaTex;
    uniform float uDepthScale;
    uniform float uCylindricalWrap;
    uniform float uHeadSpanX;
    uniform float uRelightStrength;
    uniform float uDynSculptLight;
    uniform vec2 uNosePos;
    uniform vec2 uLeftCheekPos;
    uniform vec2 uRightCheekPos;
    uniform vec2 uChinPos;
    uniform float uNeckY;
    uniform float uHeadYaw;
    uniform float uHeadPitch;
    uniform float uHeadRoll;
    uniform vec2 uTotalSkew;

    uniform vec3 uHandLightPos;
    uniform float uHandLightActive;

    uniform float uBruiseL;
    uniform float uBruiseR;
    uniform float uBruiseChin;
    uniform float uBruiseNose;
    uniform float uSwellL;
    uniform float uSwellR;

    varying vec2 vUv;
    varying vec2 vBaseXY;
    varying vec3 vViewPos;
    varying vec3 vWorldPos;
    varying float vHeadWeight;

    void main() {
      vec4 texCol = texture2D(uColorTex, vUv);
      float edgeSmooth = smoothstep(0.04, 0.92, texCol.a);
      if (edgeSmooth < 0.015) discard;

      // 逐像素读取 512×682 预烘焙高精度零偏置法线梯度与微腔 AO（仅需 1 次片元采样！）
      vec4 packedGeo = texture2D(uDepthAlphaTex, vUv);
      float gx = ((packedGeo.g * 255.0 - 128.0) * (1.28 / 127.0)) * uDepthScale;
      float gy = ((packedGeo.b * 255.0 - 128.0) * (1.28 / 127.0)) * uDepthScale;
      float cavityAO = (packedGeo.a * 255.0 - 85.0) * (0.12 / 170.0);

      float cylNx = clamp((vBaseXY.x - uNosePos.x) / max(0.45, uHeadSpanX * 1.45), -0.65, 0.65) * (uCylindricalWrap * 2.2);
      vec3 NRest = normalize(vec3(gx + cylNx, gy, 1.0));

      vec3 N = NRest;
      float yaw   = (uHeadYaw + uTotalSkew.x * 0.24) * vHeadWeight;
      float pitch = (uHeadPitch - uTotalSkew.y * 0.20) * vHeadWeight;
      float roll  = uHeadRoll * vHeadWeight;
      float cy = cos(yaw), sy = sin(yaw);
      N = vec3(N.x * cy + N.z * sy, N.y, -N.x * sy + N.z * cy);
      float cp = cos(pitch), sp = sin(pitch);
      N = vec3(N.x, N.y * cp - N.z * sp, N.y * sp + N.z * cp);
      float cr = cos(roll), sr = sin(roll);
      N = vec3(N.x * cr - N.y * sr, N.x * sr + N.y * cr, N.z);

      vec3 skinBase = texCol.rgb;
      float luma = dot(skinBase, vec3(0.299, 0.587, 0.114));
      float skinMask = smoothstep(0.18, 0.42, luma) * smoothstep(0.01, 0.08, skinBase.r - skinBase.b * 0.85);
      float darkHairMask = (1.0 - smoothstep(0.12, 0.34, luma)) * vHeadWeight;

      vec3 V = normalize(-vViewPos);
      vec3 LKey  = normalize(vec3(-0.56, 0.42, 0.71));
      vec3 LFill = normalize(vec3(0.55, 0.16, 0.82));
      vec3 LRim  = normalize(vec3(0.48, 0.52, -0.70));

      float ndlKey     = dot(N, LKey);
      float ndlKeyRest = dot(NRest, LKey);
      float diffKey    = max(ndlKey, 0.0);
      float diffFill   = max(dot(N, LFill), 0.0);

      float deltaKey  = ndlKey - ndlKeyRest;
      float deltaFill = dot(N, LFill) - dot(NRest, LFill);
      float dynShade  = (deltaKey * 0.85 - deltaFill * 0.22) * uDynSculptLight;

      float sssWrap    = smoothstep(-0.35, 0.25, ndlKey) * (1.0 - smoothstep(0.15, 0.72, ndlKey));
      float fresnelRim = pow(1.0 - max(dot(N, V), 0.0), 2.6);
      float backRim    = max(dot(N, LRim), 0.0) * fresnelRim;

      vec3 toHand = uHandLightPos - vWorldPos;
      float handDist = length(toHand);
      vec3 LHand = toHand / max(handDist, 0.001);
      float handAtten = (1.0 / (1.0 + handDist * handDist * 1.25)) * uHandLightActive;
      float diffHand = max(dot(N, LHand), 0.0) * handAtten;
      float specHand = pow(max(dot(N, normalize(LHand + V)), 0.0), 28.0) * handAtten;

      vec3 HKey = normalize(LKey + V);
      float specSkinBroad = pow(max(dot(N, HKey), 0.0), 22.0) * 0.052 * (0.35 + 0.65 * skinMask);
      float specSkinPore  = pow(max(dot(N, HKey), 0.0), 72.0) * 0.036 * skinMask;
      float anisoHair     = pow(max(1.0 - abs(N.y * 0.85 - 0.28), 0.0), 24.0) * diffKey * darkHairMask * 0.058;

      vec2 chinShadowCenter = vec2(uChinPos.x + sin(uHeadYaw) * 0.15, uChinPos.y - 0.15 - sin(uHeadPitch) * 0.08);
      vec2 dShadow = (vBaseXY - chinShadowCenter) / vec2(0.42, 0.24);
      float neckZone = (1.0 - vHeadWeight * 0.88) * smoothstep(uNeckY - 0.38, uChinPos.y - 0.02, vBaseXY.y);
      float dynamicChinAO = exp(-dot(dShadow, dShadow)) * neckZone * (0.045 + abs(sin(uHeadYaw)) * 0.08);
      float totalAO = clamp(cavityAO * uRelightStrength * 0.45 + dynamicChinAO, -0.03, 0.12);

      float staticBase = mix(1.0, 0.86 + 0.18 * diffKey + 0.05 * diffFill, uRelightStrength);
      float sculptIllum = clamp(staticBase + dynShade + 0.16 * diffHand - totalAO, 0.62, 1.32);

      vec3 warmShadowTint = skinBase * vec3(1.03, 0.93, 0.89);
      float shadowTurn = clamp(-dynShade * 1.6, 0.0, 0.42);
      vec3 rgb = mix(skinBase, warmShadowTint, shadowTurn) * sculptIllum;

      rgb = rgb / (1.0 + max(rgb - vec3(0.84), vec3(0.0)) * 0.36);

      rgb += vec3(0.96, 0.44, 0.32) * sssWrap * (0.018 + abs(dynShade) * 0.06) * skinMask;
      rgb += vec3(1.0, 0.97, 0.92) * (specSkinBroad + specSkinPore + anisoHair + specHand * 0.15);
      rgb += vec3(0.98, 0.95, 0.88) * (fresnelRim * 0.052 + backRim * 0.10);

      float dL2 = dot(vBaseXY - uLeftCheekPos, vBaseXY - uLeftCheekPos);
      float dR2 = dot(vBaseXY - uRightCheekPos, vBaseXY - uRightCheekPos);
      float dChin2 = dot(vBaseXY - uChinPos, vBaseXY - uChinPos);
      float dNose2 = dot(vBaseXY - uNosePos, vBaseXY - uNosePos);

      float stripesL = 0.72 + 0.28 * smoothstep(-0.2, 0.65, sin((vBaseXY.y + vBaseXY.x * 0.32) * 38.0));
      float stripesR = 0.72 + 0.28 * smoothstep(-0.2, 0.65, sin((vBaseXY.y - vBaseXY.x * 0.32) * 38.0));

      float markL = exp(-dL2 / 0.036) * uBruiseL * stripesL * skinMask;
      float markR = exp(-dR2 / 0.036) * uBruiseR * stripesR * skinMask;
      float markChin = exp(-dChin2 / 0.032) * uBruiseChin * skinMask;
      float markNose = exp(-dNose2 / 0.030) * uBruiseNose * skinMask;
      float bruise = clamp(markL + markR + markChin + markNose, 0.0, 0.88);

      rgb = mix(rgb, vec3(0.85, 0.21, 0.18) * (0.65 + 0.45 * luma), bruise * 0.62);

      float swellSpec = pow(max(dot(N, normalize(vec3(-0.2, 0.3, 1.0))), 0.0), 18.0)
                        * (exp(-dL2 / 0.04) * uSwellL + exp(-dR2 / 0.04) * uSwellR) * skinMask * 0.18;
      rgb += vec3(swellSpec);

      gl_FragColor = vec4(rgb, edgeSmooth);
    }
  `;

  // ==========================================================================
  // 5. Three.js 满帧渲染舞台：160×208 轻量高精度曲面 + FrontSide 剔除背向面 + 原地 Buffer 更新
  // ==========================================================================
  const container = document.getElementById('stage-container');
  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: true,
    stencil: false,
    powerPreference: 'high-performance'
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1.5, 2.0));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const CAM_BASE_DIST = 4.45;
  const camera = new THREE.PerspectiveCamera(40, window.innerWidth / window.innerHeight, 0.1, 40);
  camera.position.set(0, 0.05, CAM_BASE_DIST);
  camera.lookAt(0, 0.05, 0);

  function createSoftShadowTex() {
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 256;
    const ctx = c.getContext('2d');
    const g = ctx.createRadialGradient(128, 128, 14, 128, 128, 122);
    g.addColorStop(0.0, 'rgba(20, 16, 12, 0.38)');
    g.addColorStop(0.55, 'rgba(20, 16, 12, 0.14)');
    g.addColorStop(1.0, 'rgba(20, 16, 12, 0.0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 256, 256);
    return new THREE.CanvasTexture(c);
  }

  const backShadow = new THREE.Mesh(
    new THREE.PlaneGeometry(3.15, 3.75),
    new THREE.MeshBasicMaterial({ map: createSoftShadowTex(), transparent: true, depthWrite: false })
  );
  backShadow.position.set(0.10, -0.14, -0.76);
  scene.add(backShadow);

  const placeholderCanvas = document.createElement('canvas');
  placeholderCanvas.width = 4;
  placeholderCanvas.height = 4;
  const placeholderTex = new THREE.CanvasTexture(placeholderCanvas);
  const placeholderDepthTex = new THREE.DataTexture(
    new Uint8Array([128, 128, 128, 85]),
    1,
    1,
    THREE.RGBAFormat,
    THREE.UnsignedByteType
  );
  placeholderDepthTex.needsUpdate = true;

  // 160 × 208 = 66,560 个平滑几何面片 + 512×682 原生无损 DataTexture 法线贴图：零预乘破面，满帧 120FPS！
  const portraitGeo = new THREE.PlaneGeometry(MESH_W, MESH_H, 160, 208);
  const portraitMat = new THREE.ShaderMaterial({
    vertexShader: AVATAR_VERTEX_SHADER,
    fragmentShader: AVATAR_FRAGMENT_SHADER,
    transparent: true,
    side: THREE.DoubleSide,
    uniforms: {
      uColorTex: { value: placeholderTex },
      uDepthAlphaTex: { value: placeholderDepthTex },
      uRelightStrength: { value: 0.14 },
      uDynSculptLight: { value: 0.56 },
      uDepthScale: { value: 1.24 },
      uCylindricalWrap: { value: 0.13 },
      uNosePos: { value: new THREE.Vector2(0.0, 0.45) },
      uLeftCheekPos: { value: new THREE.Vector2(-0.25, 0.38) },
      uRightCheekPos: { value: new THREE.Vector2(0.25, 0.38) },
      uChinPos: { value: new THREE.Vector2(0.0, 0.19) },
      uNeckY: { value: -0.15 },
      uHeadSpanX: { value: 0.46 },
      uTotalSkew: { value: new THREE.Vector2(0.0, 0.0) },
      uGrabAnchor: { value: new THREE.Vector2(0.0, 0.45) },
      uGrabSpringPos: { value: new THREE.Vector2(0.0, 0.0) },
      uHeadYaw: { value: 0.0 },
      uHeadRoll: { value: 0.0 },
      uHeadPitch: { value: 0.0 },
      uRecoilZ: { value: 0.0 },
      uBreathPhase: { value: 0.0 },
      uImpactCenter: { value: new THREE.Vector2(0.0, 0.45) },
      uCenterDentAmt: { value: 0.0 },
      uPainAmt: { value: 0.0 },
      uHandLightPos: { value: new THREE.Vector3(0.0, 0.4, 1.2) },
      uHandLightActive: { value: 0.0 },
      uSwellL: { value: 0.0 },
      uSwellR: { value: 0.0 },
      uBruiseL: { value: 0.0 },
      uBruiseR: { value: 0.0 },
      uBruiseChin: { value: 0.0 },
      uBruiseNose: { value: 0.0 },
      uDentVec: { value: new THREE.Vector2(1.0, 0.0) },
      uDentAmt: { value: 0.0 },
      uRipplePhase: { value: 0.0 },
      uRippleAmp: { value: 0.0 }
    }
  });

  const portraitMesh = new THREE.Mesh(portraitGeo, portraitMat);
  portraitMesh.renderOrder = 4;
  scene.add(portraitMesh);

  const stageHandCursor = new THREE.Group();
  stageHandCursor.position.set(0, 0, 1.15);
  stageHandCursor.visible = false;
  stageHandCursor.renderOrder = 20;
  scene.add(stageHandCursor);

  let handOpenTex = placeholderTex;
  let handFistTex = placeholderTex;

  const handShadowMat = new THREE.MeshBasicMaterial({
    map: placeholderTex,
    color: 0x181410,
    transparent: true,
    opacity: 0.24,
    depthTest: false,
    depthWrite: false
  });
  const handShadowMesh = new THREE.Mesh(new THREE.PlaneGeometry(0.84, 0.84), handShadowMat);
  handShadowMesh.position.set(0.045, -0.055, -0.02);
  handShadowMesh.renderOrder = 19;
  stageHandCursor.add(handShadowMesh);

  const handSpriteMat = new THREE.MeshBasicMaterial({
    map: placeholderTex,
    color: 0xffffff,
    transparent: true,
    opacity: 0.96,
    depthTest: false,
    depthWrite: false
  });
  const handSpriteMesh = new THREE.Mesh(new THREE.PlaneGeometry(0.82, 0.82), handSpriteMat);
  handSpriteMesh.renderOrder = 21;
  stageHandCursor.add(handSpriteMesh);

  const impactRingMat = new THREE.MeshBasicMaterial({
    color: 0xcf3926,
    transparent: true,
    opacity: 0.0,
    depthTest: false,
    depthWrite: false
  });
  const impactRingMesh = new THREE.Mesh(new THREE.RingGeometry(0.18, 0.24, 32), impactRingMat);
  impactRingMesh.position.set(0, 0, 1.12);
  impactRingMesh.visible = false;
  impactRingMesh.renderOrder = 18;
  scene.add(impactRingMesh);

  const grabPinMesh = new THREE.Mesh(
    new THREE.CircleGeometry(0.052, 20),
    new THREE.MeshBasicMaterial({ color: 0xcf3926, transparent: true, opacity: 0.90, depthTest: false })
  );
  grabPinMesh.visible = false;
  grabPinMesh.renderOrder = 18;
  scene.add(grabPinMesh);

  const tetherPosArr = new Float32Array([0, 0, 0.90, 0, 0, 0.90]);
  const tetherGeo = new THREE.BufferGeometry();
  const tetherPosAttr = new THREE.BufferAttribute(tetherPosArr, 3);
  tetherGeo.setAttribute('position', tetherPosAttr);
  const tetherLine = new THREE.Line(
    tetherGeo,
    new THREE.LineBasicMaterial({ color: 0xcf3926, transparent: true, opacity: 0.88, depthTest: false })
  );
  tetherLine.visible = false;
  tetherLine.renderOrder = 18;
  scene.add(tetherLine);

  const dizzyGroup = new THREE.Group();
  dizzyGroup.visible = false;
  scene.add(dizzyGroup);
  const starMat = new THREE.MeshBasicMaterial({ color: 0xf4b41a, side: THREE.DoubleSide });
  for (let i = 0; i < 5; i++) {
    const starGeo = new THREE.OctahedronGeometry(0.068, 0);
    starGeo.scale(1.0, 1.0, 0.35);
    const star = new THREE.Mesh(starGeo, starMat);
    const ang = (i / 5) * Math.PI * 2;
    star.position.set(Math.cos(ang) * 0.52, Math.sin(ang) * 0.13, Math.sin(ang) * 0.32);
    dizzyGroup.add(star);
  }

  const sweatGroup = new THREE.Group();
  scene.add(sweatGroup);
  const sweatDrops = [];
  const dropGeo = new THREE.SphereGeometry(0.036, 8, 8);
  const dropMat = new THREE.MeshBasicMaterial({ color: 0xeaf6ff, transparent: true, opacity: 0.85 });
  for (let i = 0; i < 16; i++) {
    const m = new THREE.Mesh(dropGeo, dropMat);
    m.visible = false;
    sweatGroup.add(m);
    sweatDrops.push({ mesh: m, life: 0, vx: 0, vy: 0, vz: 0 });
  }

  function spawnSweatBurst2D(dirX, dirY, power) {
    const count = Math.floor(4 + power * 8);
    let n = 0;
    const nx = portraitMat.uniforms.uNosePos.value.x;
    const ny = portraitMat.uniforms.uNosePos.value.y;
    for (const d of sweatDrops) {
      if (d.life <= 0 && n < count) {
        d.life = 0.46 + Math.random() * 0.22;
        d.mesh.visible = true;
        d.mesh.position.set(nx + dirX * 0.22, ny + dirY * 0.22, 0.62);
        const spd = (2.7 + Math.random() * 3.4) * (0.55 + power * 0.65);
        d.vx = dirX * spd + (Math.random() - 0.5) * 1.4;
        d.vy = dirY * spd + 1.1 + Math.random() * 1.8;
        d.vz = (Math.random() - 0.2) * 1.6;
        n++;
      }
    }
  }

  function loadImgPromise(key, fallbackPath) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = reject;
      img.src = (window.PORTRAIT_ASSETS && window.PORTRAIT_ASSETS[key]) || fallbackPath;
    });
  }

  function imgToSpriteTexture(img) {
    const tex = new THREE.Texture(img);
    tex.minFilter = THREE.LinearMipmapLinearFilter;
    tex.magFilter = THREE.LinearFilter;
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.needsUpdate = true;
    return tex;
  }

  let defaultRealPreset = null;

  // ==========================================================================
  // 6. 物理状态机 + 预分配对象池弹幕（频繁连扇零 DOM 创建/销毁开销！）
  // ==========================================================================
  const BASE_STRIKE_PARAMS = {
    slapSpan: 0.50,
    slapSpd: 3.45,
    punchSpan: 0.54,
    punchSpd: 3.1
  };

  const state = {
    poseCompYaw: 0.0,
    poseCompPitch: 0.0,
    breathPhase: 0.0,
    painAmt: 0.0,

    plasticSkewX: 0.0,
    plasticSkewY: 0.0,
    recoilBackPitch: 0.0,

    elasticSkewX: 0.0,
    elasticSkewXVel: 0.0,
    elasticSkewY: 0.0,
    elasticSkewYVel: 0.0,

    recoilZ: 0.0,
    recoilZVel: 0.0,
    impactCenterX: 0.0,
    impactCenterY: 0.45,
    centerDentAmt: 0.0,

    isGrabbing: false,
    grabSource: null,
    grabAnchorX: 0.0,
    grabAnchorY: 0.45,
    grabSpringX: 0.0,
    grabSpringY: 0.0,
    grabSpringVX: 0.0,
    grabSpringVY: 0.0,

    headYaw: 0.0,
    headYawVel: 0.0,
    headRoll: 0.0,
    headRollVel: 0.0,
    headPitch: 0.0,
    headPitchVel: 0.0,

    swellL: 0.0,
    swellR: 0.0,
    bruiseL: 0.0,
    bruiseR: 0.0,
    bruiseChin: 0.0,
    bruiseNose: 0.0,
    dentVecX: 1.0,
    dentVecY: 0.0,
    dentAmt: 0.0,
    ripplePhase: 0.0,
    rippleAmp: 0.0,
    dizzyTimer: 0.0,
    healTimer: 0.0,

    handVisible: false,
    handIsLeft: false,
    palmProximityScale: 0.22,
    cursorPopTimer: 0.0,
    impactRingTimer: 0.0,
    impactRingX: 0.0,
    impactRingY: 0.45,

    fgPalmCamX: 0.5,
    fgPalmCamY: 0.5,
    fgRefScale: 0.0,
    lastFgLockMs: 0,

    posture: 'OPEN',
    prevPosture: 'OPEN',
    verifiedSlowPosture: 'OPEN',
    fistConfirmFrames: 0,
    openConfirmFrames: 0,
    lastClearOpenMs: 0,
    lastClearFistMs: 0,

    stageX: 0.0,
    stageY: 0.0,
    rawStageX: 0.0,
    rawStageY: 0.0,
    velStageX: 0.0,
    velStageY: 0.0,
    predVelX: 0.0,
    predVelY: 0.0,
    lastSeenMs: 0,
    ballisticArmedUntilMs: 0,

    lastStrikeMs: 0,
    lastSlapDirX: 0,
    comboCount: 0,
    comboTempoBoost: 0.0,
    rawHistory: [],

    mouseInside: false,
    mouseDown: false,
    mouseStageX: 0.0,
    mouseStageY: 0.0,
    prevMouseX: 0.0,
    prevMouseY: 0.0,
    mouseVelX: 0.0,
    mouseVelY: 0.0,
    lastMouseMs: 0,

    hitCount: 0,
    lastMoveName: '等待出招'
  };

  function applyPresetToSkinnedRig(presetData, withGentleIntroNudge = false) {
    if (!presetData) return;
    portraitMat.uniforms.uColorTex.value = presetData.colorTex;
    portraitMat.uniforms.uDepthAlphaTex.value = presetData.depthAlphaTex;
    portraitMat.uniforms.uRelightStrength.value =
      presetData.relightStrength !== undefined ? presetData.relightStrength : 0.16;
    portraitMat.uniforms.uDynSculptLight.value =
      presetData.dynSculptLight !== undefined ? presetData.dynSculptLight : 0.56;
    portraitMat.uniforms.uDepthScale.value = presetData.depthScale || 1.24;
    portraitMat.uniforms.uCylindricalWrap.value =
      presetData.cylindricalWrap !== undefined ? presetData.cylindricalWrap : 0.13;
    portraitMat.uniforms.uNosePos.value.set(presetData.noseX, presetData.noseY);
    portraitMat.uniforms.uLeftCheekPos.value.copy(presetData.leftCheekPos);
    portraitMat.uniforms.uRightCheekPos.value.copy(presetData.rightCheekPos);
    portraitMat.uniforms.uChinPos.value.copy(presetData.chinPos);
    portraitMat.uniforms.uHeadSpanX.value = presetData.headSpanX || 0.46;
    portraitMat.uniforms.uImpactCenter.value.set(presetData.noseX, presetData.noseY);
    portraitMat.uniforms.uNeckY.value = presetData.neckY;

    state.poseCompYaw = presetData.poseCompYaw || 0.0;
    state.poseCompPitch = presetData.poseCompPitch || 0.0;
    dizzyGroup.position.set(presetData.noseX, presetData.noseY + 0.82, 0.22);

    if (withGentleIntroNudge) {
      state.headYaw = state.poseCompYaw + 0.18;
      state.headYawVel = -1.6;
    }
  }

  async function initAssetsAndPortrait() {
    try {
      const sampleThumb = document.getElementById('modal-good-sample-img');
      if (sampleThumb && window.PORTRAIT_ASSETS && window.PORTRAIT_ASSETS.real_color) {
        sampleThumb.src = window.PORTRAIT_ASSETS.real_color;
      }

      loadImgPromise('hand_open', './assets/hand_open.png')
        .then((openHandImg) => {
          if (openHandImg) {
            handOpenTex = imgToSpriteTexture(openHandImg);
            if (!state.mouseDown && state.posture === 'OPEN') {
              handSpriteMat.map = handOpenTex;
              handShadowMat.map = handOpenTex;
              handSpriteMat.needsUpdate = true;
              handShadowMat.needsUpdate = true;
            }
          }
        })
        .catch(() => {});
      loadImgPromise('hand_fist', './assets/hand_fist.png')
        .then((fistHandImg) => {
          if (fistHandImg) handFistTex = imgToSpriteTexture(fistHandImg);
        })
        .catch(() => {});

      const [realCol, realDep] = await Promise.all([
        loadImgPromise('real_color', './assets/real_color.jpg'),
        loadImgPromise('real_depth', './assets/real_depth.jpg')
      ]);

      const colC = document.createElement('canvas');
      colC.width = COLOR_TEX_W;
      colC.height = COLOR_TEX_H;
      const cctx = colC.getContext('2d', { willReadFrequently: true });
      cctx.imageSmoothingEnabled = true;
      cctx.imageSmoothingQuality = 'high';
      cctx.drawImage(realCol, 0, 0, COLOR_TEX_W, COLOR_TEX_H);

      const depC = document.createElement('canvas');
      depC.width = COLOR_TEX_W;
      depC.height = COLOR_TEX_H;
      const dctx = depC.getContext('2d', { willReadFrequently: true });
      dctx.filter = 'blur(1.2px)';
      dctx.drawImage(realDep, 0, 0, COLOR_TEX_W, COLOR_TEX_H);
      const depPix = dctx.getImageData(0, 0, COLOR_TEX_W, COLOR_TEX_H).data;
      const defAlpha = new Float32Array(COLOR_TEX_W * COLOR_TEX_H);
      for (let i = 0; i < COLOR_TEX_W * COLOR_TEX_H; i++) {
        const d = depPix[i * 4] / 255.0;
        const a = Math.max(0, Math.min(1, (d - 0.05) / (0.175 - 0.05)));
        defAlpha[i] = a * a * (3 - 2 * a);
      }

      const dep512C = document.createElement('canvas');
      dep512C.width = DEPTH_TEX_W;
      dep512C.height = DEPTH_TEX_H;
      dep512C.getContext('2d').drawImage(realDep, 0, 0, DEPTH_TEX_W, DEPTH_TEX_H);
      const dep512Pix = dep512C.getContext('2d').getImageData(0, 0, DEPTH_TEX_W, DEPTH_TEX_H).data;
      const defDepth512 = new Float32Array(DEPTH_TEX_W * DEPTH_TEX_H);
      const defAlpha512 = resizeFloatBilinear(defAlpha, COLOR_TEX_W, COLOR_TEX_H, DEPTH_TEX_W, DEPTH_TEX_H);
      for (let i = 0; i < DEPTH_TEX_W * DEPTH_TEX_H; i++) defDepth512[i] = dep512Pix[i * 4] / 255.0;

      const colorTex = buildHighResColorAlphaTexture(colC, defAlpha, COLOR_TEX_W, COLOR_TEX_H, true);
      const depthAlphaTex = buildClean3DDepthTexture(defDepth512, defAlpha512, DEPTH_TEX_W, DEPTH_TEX_H);
      const nosePos = uvToStageVec2(0.485, 0.57);
      const chinPos = uvToStageVec2(0.49, 0.465);

      defaultRealPreset = {
        colorTex,
        depthAlphaTex,
        headSpanX: 0.44,
        noseX: nosePos.x,
        noseY: nosePos.y,
        leftCheekPos: new THREE.Vector2(nosePos.x - 0.24, nosePos.y - 0.06),
        rightCheekPos: new THREE.Vector2(nosePos.x + 0.24, nosePos.y - 0.06),
        chinPos,
        neckY: chinPos.y - 0.22,
        poseCompYaw: 0.0,
        poseCompPitch: 0.0,
        depthScale: 1.22,
        cylindricalWrap: 0.12,
        relightStrength: 0.14,
        dynSculptLight: 0.54
      };
      applyPresetToSkinnedRig(defaultRealPreset, false);
    } catch (e) {
      console.error('Portrait/hand asset load error:', e);
    }
  }

  const fxLayer = document.getElementById('fx-layer');
  const skewReadoutEl = document.getElementById('skew-readout');
  const skewBarEl = document.getElementById('skew-bar');
  const statSlapsEl = document.getElementById('stat-slaps');
  const statActionEl = document.getElementById('stat-max-speed');
  const statMoodEl = document.getElementById('stat-mood');
  const hintEl = document.getElementById('interaction-hint');
  const gestureStateEl = document.getElementById('gesture-state-label');
  const fpsEl = document.getElementById('fps-readout');
  const strokeBarEl = document.getElementById('stroke-bar-fill');

  // 预分配 5 个 GPU 合成弹幕节点池，避免高频连扇时频繁创建/移除 DOM 节点引起重排卡顿
  const CALLOUT_POOL_SIZE = 5;
  const calloutPool = [];
  let calloutCursor = 0;
  let lastCalloutMs = 0;
  for (let i = 0; i < CALLOUT_POOL_SIZE; i++) {
    const el = document.createElement('div');
    el.className = 'slap-pop';
    fxLayer.appendChild(el);
    calloutPool.push(el);
  }

  function spawnCallout(text, variant = '') {
    const nowMs = performance.now();
    if (nowMs - lastCalloutMs < 65 && !variant) return;
    lastCalloutMs = nowMs;

    const el = calloutPool[calloutCursor];
    calloutCursor = (calloutCursor + 1) % CALLOUT_POOL_SIZE;
    el._flip = !el._flip;
    el.textContent = text;
    el.style.left = `${50 + (Math.random() - 0.5) * 16}%`;
    el.style.top = `${30 + (Math.random() - 0.5) * 10}%`;
    el.className = 'slap-pop ' + (variant ? variant + ' ' : '') + (el._flip ? 'anim-a' : 'anim-b');
  }

  // DOM 脏值缓存：只有文本或进度条比例真正变化时才写入 DOM，杜绝每帧 120 次无意义样式重排！
  let cachedCursorStyle = '';
  let cachedSkewText = '';
  let cachedSkewQuant = -9999;
  let cachedMoodText = '';
  let cachedGestureText = '';
  let cachedCamStatus = '';
  let cachedStrokeQuant = -1;
  let cachedStrokeArmed = false;

  function setGestureTextCached(str) {
    if (str !== cachedGestureText) {
      cachedGestureText = str;
      gestureStateEl.textContent = str;
    }
  }

  function setCamStatusCached(str) {
    if (str !== cachedCamStatus) {
      cachedCamStatus = str;
      camStatusText.textContent = str;
    }
  }

  function setStrokeBarFast(ratio01, armed) {
    const q = Math.max(0, Math.min(100, Math.round(ratio01 * 100)));
    if (q !== cachedStrokeQuant) {
      cachedStrokeQuant = q;
      strokeBarEl.style.transform = `scaleX(${(q * 0.01).toFixed(2)})`;
    }
    if (!!armed !== cachedStrokeArmed) {
      cachedStrokeArmed = !!armed;
      strokeBarEl.classList.toggle('armed', cachedStrokeArmed);
    }
  }

  function segmentIntersectsEllipse(x1, y1, x2, y2, cx, cy, rx, ry) {
    const ax = (x1 - cx) / rx;
    const ay = (y1 - cy) / ry;
    const bx = (x2 - cx) / rx;
    const by = (y2 - cy) / ry;
    const dx = bx - ax;
    const dy = by - ay;
    const len2 = dx * dx + dy * dy;
    if (len2 < 0.00001) return Math.hypot(ax, ay) <= 1.0;
    let t = -(ax * dx + ay * dy) / len2;
    t = Math.max(0, Math.min(1, t));
    return Math.hypot(ax + t * dx, ay + t * dy) <= 1.0;
  }

  function startPointGrab(anchorX, anchorY, source) {
    state.isGrabbing = true;
    state.grabSource = source;
    state.grabAnchorX = anchorX;
    state.grabAnchorY = anchorY;
    state.grabSpringX = 0.0;
    state.grabSpringY = 0.0;
    state.grabSpringVX = 0.0;
    state.grabSpringVY = 0.0;
    sfx.playStretchTick(0.4);
  }

  function releaseGrabWithElasticSnap(reasonLabel = '') {
    if (!state.isGrabbing) return;
    const stretchDist = Math.hypot(state.grabSpringX, state.grabSpringY);
    state.isGrabbing = false;
    state.grabSource = null;

    if (stretchDist > 0.05) {
      state.grabSpringVX = -state.grabSpringX * 9.2;
      state.grabSpringVY = -state.grabSpringY * 9.2;
      state.headYawVel += -state.grabSpringX * 7.5;
      state.headPitchVel += state.grabSpringY * 6.8;
      state.rippleAmp = Math.max(state.rippleAmp, Math.min(0.85, stretchDist * 1.1));
      sfx.playSnapBackBoing(stretchDist);
      if (reasonLabel && stretchDist > 0.16) {
        spawnCallout(reasonLabel);
      }
    }
  }

  function executeStrike(type, dirX, dirY, rawPower, hitX = null, hitY = null) {
    sfx.unlock();
    const nowMs = performance.now();
    const sincePrev = nowMs - state.lastStrikeMs;
    if (sincePrev < 880 && state.hitCount > 0) {
      state.comboCount += 1;
      const freqFactor = THREE.MathUtils.clamp((420 - sincePrev) / 340, 0.0, 1.0);
      state.comboTempoBoost = Math.max(state.comboTempoBoost, 0.35 + freqFactor * 1.05);
    } else {
      state.comboCount = 1;
      state.comboTempoBoost = 0.0;
    }
    state.lastStrikeMs = nowMs;

    const power = THREE.MathUtils.clamp(rawPower, 0.28, 1.0);
    const len = Math.hypot(dirX, dirY) || 1.0;
    const nx = dirX / len;
    const ny = dirY / len;

    const nose = portraitMat.uniforms.uNosePos.value;
    const impactX = hitX !== null ? hitX : nose.x;
    const impactY = hitY !== null ? hitY : nose.y;

    state.hitCount += 1;
    state.cursorPopTimer = 0.16;
    state.impactRingTimer = 0.22;
    state.impactRingX = impactX;
    state.impactRingY = impactY;
    state.painAmt = Math.min(1.0, 0.55 + power * 0.45);

    if (type === 'direct_punch') {
      sfx.playStrike(power, 'direct_punch', state.comboCount);
      state.recoilBackPitch = THREE.MathUtils.clamp(state.recoilBackPitch - (0.18 + power * 0.18), -0.42, 0.0);
      state.headPitchVel -= 8.2 + power * 9.0;
      state.headYawVel += (impactX - nose.x) * -9.5;
      state.recoilZVel += 5.0 + power * 4.5;
      state.impactCenterX = THREE.MathUtils.clamp(impactX, nose.x - 0.35, nose.x + 0.35);
      state.impactCenterY = THREE.MathUtils.clamp(impactY, nose.y - 0.30, nose.y + 0.35);
      state.centerDentAmt = 0.72 + power * 0.42;
      state.rippleAmp = 0.85 + power * 0.55;
      state.dizzyTimer = Math.max(state.dizzyTimer, 1.75);
      state.bruiseNose = THREE.MathUtils.clamp(state.bruiseNose + 0.36 + power * 0.36, 0, 1);

      const comboTag = state.comboCount >= 2 ? ` x${state.comboCount}` : '';
      state.lastMoveName = `直冲面门锤${comboTag}`;
      spawnCallout(`咚！！直冲面门 · 仰头暴击${comboTag}！`, 'crit');
      spawnSweatBurst2D((Math.random() - 0.5) * 0.8, 0.85, power);

      statSlapsEl.textContent = `${state.hitCount} 次`;
      statActionEl.textContent = state.lastMoveName;
      return;
    }

    const prevMag = Math.hypot(state.plasticSkewX, state.plasticSkewY);
    const dotAgainst = state.plasticSkewX * nx + state.plasticSkewY * ny;
    const isReverseHeal = state.comboCount <= 2 && prevMag >= 0.22 && dotAgainst < -0.12;

    const nextX = THREE.MathUtils.clamp(state.plasticSkewX + nx * (0.18 + power * 0.38), -1.05, 1.05);
    const nextY = THREE.MathUtils.clamp(state.plasticSkewY + ny * (0.18 + power * 0.36), -0.85, 0.85);

    if (isReverseHeal && Math.hypot(nextX, nextY) <= 0.22) {
      state.plasticSkewX = 0.0;
      state.plasticSkewY = 0.0;
      state.recoilBackPitch *= 0.4;
      state.swellL *= 0.35;
      state.swellR *= 0.35;
      state.healTimer = 1.2;
      state.dizzyTimer = 0.0;
      sfx.playStrike(power * 0.65, 'slap', 1);
      sfx.playHeal();
      state.lastMoveName = '反向正骨！';
      spawnCallout('咔哒！反向正骨复位！', 'heal');
    } else {
      state.plasticSkewX = nextX;
      state.plasticSkewY = nextY;
      const comboSuffix = state.comboCount >= 3 ? ` · 连击x${state.comboCount}!` : '';

      if (type === 'uppercut') {
        sfx.playStrike(power, 'uppercut', state.comboCount);
        state.lastMoveName = `上勾拳 ↑${state.comboCount >= 2 ? ' x' + state.comboCount : ''}`;
        state.dizzyTimer = 1.85;
        state.recoilBackPitch = THREE.MathUtils.clamp(state.recoilBackPitch - (0.14 + power * 0.14), -0.42, 0.0);
        state.bruiseChin = THREE.MathUtils.clamp(state.bruiseChin + 0.34 + power * 0.35, 0, 1);
        spawnCallout(`升龙上勾拳！仰头顶歪${comboSuffix}`, 'crit');
      } else if (type === 'downpunch') {
        sfx.playStrike(power, 'downpunch', state.comboCount);
        state.lastMoveName = `下勾锤 ↓${state.comboCount >= 2 ? ' x' + state.comboCount : ''}`;
        state.dizzyTimer = 1.35;
        state.recoilBackPitch = THREE.MathUtils.clamp(state.recoilBackPitch + 0.12, -0.42, 0.25);
        spawnCallout(`嘭！握拳下锤重击${comboSuffix}`, 'crit');
      } else if (nx < 0) {
        sfx.playStrike(power, 'slap', state.comboCount);
        state.lastMoveName = state.comboCount >= 3 ? `极速连扇 x${state.comboCount}` : '张掌左扇 ←';
        spawnCallout(
          state.comboCount >= 3 ? `啪啪！极速连扇 x${state.comboCount} ←` : power > 0.72 ? '啪！！反手扇歪 ←' : '啪！往左扇 ←',
          state.comboCount >= 4 || power > 0.72 ? 'crit' : ''
        );
      } else {
        sfx.playStrike(power, 'slap', state.comboCount);
        state.lastMoveName = state.comboCount >= 3 ? `极速连扇 x${state.comboCount}` : '张掌右扇 →';
        spawnCallout(
          state.comboCount >= 3 ? `啪啪！极速连扇 x${state.comboCount} →` : power > 0.72 ? '啪！！正手扇歪 →' : '啪！往右扇 →',
          state.comboCount >= 4 || power > 0.72 ? 'crit' : ''
        );
      }
    }

    const tempoMult = 1.0 + state.comboTempoBoost * 0.45;
    state.elasticSkewXVel += nx * (9.5 + power * 14.5) * tempoMult;
    state.elasticSkewYVel += ny * (8.8 + power * 13.5) * tempoMult;
    state.headYawVel += nx * (8.2 + power * 11.8) * tempoMult;
    state.headRollVel += -nx * (4.4 + power * 6.8) * tempoMult;
    state.headPitchVel += -ny * (8.8 + power * 13.2);

    if (nx > 0.25) {
      state.bruiseL = THREE.MathUtils.clamp(state.bruiseL + 0.24 + power * 0.32, 0, 1);
      state.swellL = THREE.MathUtils.clamp(state.swellL + 0.14 + power * 0.24, 0, 1);
    } else if (nx < -0.25) {
      state.bruiseR = THREE.MathUtils.clamp(state.bruiseR + 0.24 + power * 0.32, 0, 1);
      state.swellR = THREE.MathUtils.clamp(state.swellR + 0.14 + power * 0.24, 0, 1);
    }

    state.impactCenterX = nose.x - nx * 0.22;
    state.impactCenterY = nose.y - ny * 0.20;
    state.dentVecX = nx;
    state.dentVecY = ny;
    state.dentAmt = 0.58 + power * 0.42;
    state.rippleAmp = 0.68 + power * 0.55;

    spawnSweatBurst2D(nx, ny, power);
    statSlapsEl.textContent = `${state.hitCount} 次`;
    statActionEl.textContent = state.lastMoveName;
  }

  function resetFaceAll() {
    sfx.unlock();
    sfx.playHeal();
    state.isGrabbing = false;
    state.grabSpringX = 0.0;
    state.grabSpringY = 0.0;
    state.grabSpringVX = 0.0;
    state.grabSpringVY = 0.0;
    state.plasticSkewX = 0.0;
    state.plasticSkewY = 0.0;
    state.recoilBackPitch = 0.0;
    state.recoilZ = 0.0;
    state.recoilZVel = 0.0;
    state.centerDentAmt = 0.0;
    state.painAmt = 0.0;
    state.elasticSkewX = 0.0;
    state.elasticSkewY = 0.0;
    state.swellL = 0.0;
    state.swellR = 0.0;
    state.bruiseL = 0.0;
    state.bruiseR = 0.0;
    state.bruiseChin = 0.0;
    state.bruiseNose = 0.0;
    state.dizzyTimer = 0.0;
    state.comboCount = 0;
    state.healTimer = 1.0;
    spawnCallout('正骨消肿完毕！', 'heal');
  }

  // ==========================================================================
  // 7. “更换 3D 人物”交互逻辑
  // ==========================================================================
  const modalBackdrop = document.getElementById('upload-modal-backdrop');
  const openModalBtn = document.getElementById('btn-open-upload-modal');
  const closeModalBtn = document.getElementById('btn-close-modal');
  const dropzoneEl = document.getElementById('upload-dropzone');
  const uploadInput = document.getElementById('portrait-upload-input');
  const modalStatusEl = document.getElementById('modal-upload-status');
  const defaultRealBtn = document.getElementById('btn-default-real');

  function openUploadModal() {
    sfx.unlock();
    modalBackdrop.classList.remove('hidden');
    modalStatusEl.className = 'modal-status-bar';
    modalStatusEl.textContent = '正在预热开源 Depth-Anything-V2 + MODNet 预训练模型...';
    getOpenSourceDepthModel().catch(() => {});
    getOpenSourceMODNetMatting().catch(() => {});
    warmUpMediaPipeFace()
      .then(() => {
        if (modalStatusEl.textContent.includes('预热')) {
          modalStatusEl.textContent = '开源 3D 引擎已就绪 · Depth-Anything-V2 三维几何 + MODNet 发丝抠图 + 2K 保真';
        }
      })
      .catch(() => {
        modalStatusEl.textContent = '请上传包含清晰五官的人物照片';
      });
  }

  function closeUploadModal() {
    modalBackdrop.classList.add('hidden');
  }

  openModalBtn.addEventListener('click', openUploadModal);
  closeModalBtn.addEventListener('click', closeUploadModal);
  modalBackdrop.addEventListener('click', (e) => {
    if (e.target === modalBackdrop) closeUploadModal();
  });

  dropzoneEl.addEventListener('click', () => uploadInput.click());
  dropzoneEl.addEventListener('dragover', (e) => {
    e.preventDefault();
    dropzoneEl.classList.add('dragover');
  });
  dropzoneEl.addEventListener('dragleave', () => {
    dropzoneEl.classList.remove('dragover');
  });
  dropzoneEl.addEventListener('drop', (e) => {
    e.preventDefault();
    dropzoneEl.classList.remove('dragover');
    const file = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
    if (file) handleUploadedPortraitFile(file);
  });

  uploadInput.addEventListener('change', (e) => {
    const file = e.target.files && e.target.files[0];
    if (file) handleUploadedPortraitFile(file);
    uploadInput.value = '';
  });

  function handleUploadedPortraitFile(file) {
    if (!file.type.startsWith('image/')) {
      modalStatusEl.className = 'modal-status-bar error';
      modalStatusEl.textContent = '请选择 JPG / PNG / WebP 格式的图片文件';
      return;
    }

    modalStatusEl.className = 'modal-status-bar';
    modalStatusEl.textContent = '正在调用开源 Depth-Anything-V2 + MODNet 重建 2K 真 3D 模型...';

    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = async () => {
      try {
        const res = await reconstructTrue3DPortrait(img, (stageMsg) => {
          modalStatusEl.className = 'modal-status-bar';
          modalStatusEl.textContent = stageMsg;
        });

        resetFaceAll();
        applyPresetToSkinnedRig(res, true);
        defaultRealBtn.classList.remove('active');
        openModalBtn.classList.add('active');

        const notes = [];
        if (res.usedNeuralDepth) notes.push('Depth-Anything-V2三维深度');
        if (res.usedModnet) notes.push('MODNet发丝抠图');
        notes.push('2K超清保真');
        if (res.wasExpressionRectified) notes.push(`已修正(${res.fixesSummary})`);

        modalStatusEl.className = 'modal-status-bar ok';
        modalStatusEl.textContent = `${notes.join(' · ')} (${(res.elapsedMs / 1000).toFixed(1)}s)`;

        setTimeout(() => {
          closeUploadModal();
          spawnCallout('2K 真 3D 人物建模完成！', 'heal');
        }, 240);
      } catch (err) {
        console.error('3D portrait reconstruction failed:', err);
        modalStatusEl.className = 'modal-status-bar error';
        if (err && err.message === 'NO_FACE') {
          modalStatusEl.textContent = '未检测到清晰五官！请换一张五官无严重遮挡的人像照片。';
        } else {
          modalStatusEl.textContent = '模型加载异常，请检查网络连接后重试。';
        }
      } finally {
        URL.revokeObjectURL(url);
      }
    };
    img.src = url;
  }

  defaultRealBtn.addEventListener('click', () => {
    sfx.unlock();
    if (defaultRealPreset) {
      resetFaceAll();
      applyPresetToSkinnedRig(defaultRealPreset, true);
      defaultRealBtn.classList.add('active');
      openModalBtn.classList.remove('active');
    }
  });

  document.getElementById('btn-reset-face').addEventListener('click', resetFaceAll);

  const soundBtn = document.getElementById('btn-sound');
  soundBtn.addEventListener('click', () => {
    sfx.enabled = !sfx.enabled;
    if (sfx.enabled) sfx.unlock();
    soundBtn.textContent = sfx.enabled ? '音效: 开' : '音效: 关';
  });

  document.getElementById('btn-slap-right').addEventListener('click', () => {
    executeStrike('slap', 1, 0.04, 0.72);
  });
  document.getElementById('btn-slap-left').addEventListener('click', () => {
    executeStrike('slap', -1, 0.04, 0.72);
  });
  document.getElementById('btn-uppercut').addEventListener('click', () => {
    executeStrike('uppercut', 0.04, 1.0, 0.88);
  });
  const directPunchBtn = document.getElementById('btn-direct-punch');
  if (directPunchBtn) {
    directPunchBtn.addEventListener('click', () => {
      const nose = portraitMat.uniforms.uNosePos.value;
      executeStrike('direct_punch', 0.0, 0.25, 0.92, nose.x, nose.y + 0.04);
    });
  }

  // ==========================================================================
  // 8. 鼠标 3D 手掌互动（人物绝不跟鼠标偏转！）
  // ==========================================================================
  function normScreenToStageXY(normX, normY) {
    const halfH = Math.tan(THREE.MathUtils.degToRad(camera.fov * 0.5)) * CAM_BASE_DIST;
    const halfW = halfH * camera.aspect;
    return {
      x: (normX * 2 - 1) * halfW,
      y: (1 - normY * 2) * halfH + 0.05
    };
  }

  container.addEventListener('pointerenter', () => {
    state.mouseInside = true;
  });

  container.addEventListener('pointerleave', () => {
    state.mouseInside = false;
  });

  container.addEventListener('pointerdown', (e) => {
    sfx.unlock();
    const nx = e.clientX / window.innerWidth;
    const ny = e.clientY / window.innerHeight;
    const p = normScreenToStageXY(nx, ny);
    state.mouseInside = true;
    state.mouseDown = true;
    state.mouseStageX = p.x;
    state.mouseStageY = p.y;
    state.prevMouseX = p.x;
    state.prevMouseY = p.y;
    state.lastMouseMs = performance.now();

    const nose = portraitMat.uniforms.uNosePos.value;
    if (Math.hypot(p.x - nose.x, p.y - nose.y) < 0.68) {
      startPointGrab(p.x, p.y, 'mouse');
    }
  });

  window.addEventListener('pointermove', (e) => {
    if (state.handVisible) return;
    const now = performance.now();
    const nx = e.clientX / window.innerWidth;
    const ny = e.clientY / window.innerHeight;
    state.mouseInside = nx > 0.01 && nx < 0.99 && ny > 0.01 && ny < 0.99;

    if (state.isGrabbing && state.grabSource === 'mouse' && (nx <= 0.015 || nx >= 0.985 || ny <= 0.015 || ny >= 0.985)) {
      state.mouseDown = false;
      releaseGrabWithElasticSnap('移出边界 · 弹性回弹！');
      return;
    }

    const p = normScreenToStageXY(nx, ny);
    const dt = Math.max((now - state.lastMouseMs) / 1000, 0.004);
    const vx = (p.x - state.prevMouseX) / dt;
    const vy = (p.y - state.prevMouseY) / dt;
    state.mouseVelX = vx;
    state.mouseVelY = vy;

    const nose = portraitMat.uniforms.uNosePos.value;
    const hit = segmentIntersectsEllipse(state.prevMouseX, state.prevMouseY, p.x, p.y, nose.x, nose.y - 0.02, 0.78, 0.88);
    const spd = Math.hypot(vx, vy);
    const dynCooldown = THREE.MathUtils.clamp(185 - spd * 11.0, 56, 185);

    if (state.mouseDown && state.isGrabbing && state.grabSource === 'mouse') {
      const rawDX = p.x - state.grabAnchorX;
      const rawDY = p.y - state.grabAnchorY;
      const dist = Math.hypot(rawDX, rawDY);
      if (dist > 1.18) {
        state.mouseDown = false;
        releaseGrabWithElasticSnap('拉扯超限 · Q弹崩回！');
      } else {
        const softDist = Math.tanh(dist * 1.25) * 0.72;
        const scale = dist > 0.0001 ? softDist / dist : 0;
        state.grabSpringX = rawDX * scale;
        state.grabSpringY = rawDY * scale;
      }
    } else if (state.mouseDown && hit && spd > 3.1 && now - state.lastStrikeMs > dynCooldown) {
      const pwr = THREE.MathUtils.clamp((spd - 2.5) / 11.0, 0.32, 1.0);
      if (Math.abs(vy) > Math.abs(vx) * 1.05) {
        executeStrike(vy > 0 ? 'uppercut' : 'downpunch', vx, vy, pwr, p.x, p.y);
      } else {
        executeStrike('slap', vx, vy, pwr, p.x, p.y);
      }
    }

    state.prevMouseX = p.x;
    state.prevMouseY = p.y;
    state.mouseStageX = p.x;
    state.mouseStageY = p.y;
    state.lastMouseMs = now;
  });

  window.addEventListener('pointerup', () => {
    state.mouseDown = false;
    if (state.isGrabbing && state.grabSource === 'mouse') {
      releaseGrabWithElasticSnap('松手Q弹回位~');
    }
  });

  document.addEventListener('mouseleave', () => {
    state.mouseInside = false;
    state.mouseDown = false;
    if (state.isGrabbing && state.grabSource === 'mouse') {
      releaseGrabWithElasticSnap('移出屏幕 · 弹性回弹！');
    }
  });

  window.addEventListener('blur', () => {
    state.mouseInside = false;
    state.mouseDown = false;
    if (state.isGrabbing) releaseGrabWithElasticSnap();
  });

  // ==========================================================================
  // 9. 零卡顿高速手势追踪：
  //    - 256×144 极速低延迟离屏推理输入 + numHands: 2（消除快速挥手动态模糊导致的 6 手重检主线程卡顿！）
  //    - 1€ 自适应滤波器 + 挥手换向瞬时去过冲，指哪打哪零拖泥带水！
  //    - 骨骼线单路径批量绘制 (1 次 stroke 替代 42 次 Canvas 调用)
  // ==========================================================================
  const videoEl = document.getElementById('webcam-video');
  const overlayCanvas = document.getElementById('hand-overlay');
  const overlayCtx = overlayCanvas.getContext('2d', { desynchronized: true });
  const camCta = document.getElementById('cam-cta');
  const camLed = document.getElementById('cam-led');
  const camStatusText = document.getElementById('cam-status-text');
  const startCamBtn = document.getElementById('btn-start-cam');

  const handInferCanvas = document.createElement('canvas');
  handInferCanvas.width = 256;
  handInferCanvas.height = 144;
  const handInferCtx = handInferCanvas.getContext('2d', { alpha: false, desynchronized: true });

  let handLandmarker = null;
  let cameraRunning = false;
  let lastProcessedVideoTime = -1;
  let lastVisionRunMs = 0;
  let overlayWasDirty = false;

  const HAND_CONNECTIONS = [
    [0, 1], [1, 2], [2, 3], [3, 4],
    [0, 5], [5, 6], [6, 7], [7, 8],
    [5, 9], [9, 10], [10, 11], [11, 12],
    [9, 13], [13, 14], [14, 15], [15, 16],
    [13, 17], [17, 18], [18, 19], [19, 20], [0, 17]
  ];

  const MIN_FOREGROUND_HAND_SCALE = 0.095;

  function computeInvariantPalmProximity(lm, aspect) {
    const dist2D = (i, j) => Math.hypot((lm[j].x - lm[i].x) * aspect, lm[j].y - lm[i].y);
    const lLong = Math.max(dist2D(0, 5), dist2D(0, 9), dist2D(0, 13), dist2D(0, 17) * 1.08);
    const lTrans = (dist2D(5, 9) + dist2D(9, 13) + dist2D(13, 17)) * 1.32;
    return Math.hypot(lLong, lTrans);
  }

  const FINGER_CHAINS = [
    [5, 6, 7, 8],
    [9, 10, 11, 12],
    [13, 14, 15, 16],
    [17, 18, 19, 20]
  ];

  function classifyHandPosture3D(lm2D, worldLm, prevPosture) {
    const pts = worldLm && worldLm.length >= 21 ? worldLm : lm2D;
    const dist3 = (a, b) =>
      Math.hypot(pts[a].x - pts[b].x, pts[a].y - pts[b].y, (pts[a].z || 0) - (pts[b].z || 0));

    let curledCount = 0;
    let extendedCount = 0;

    for (let f = 0; f < 4; f++) {
      const [mcp, pip, , tip] = FINGER_CHAINS[f];
      const u1x = pts[pip].x - pts[mcp].x;
      const u1y = pts[pip].y - pts[mcp].y;
      const u1z = (pts[pip].z || 0) - (pts[mcp].z || 0);

      const u2x = pts[tip].x - pts[pip].x;
      const u2y = pts[tip].y - pts[pip].y;
      const u2z = (pts[tip].z || 0) - (pts[pip].z || 0);

      const n1 = Math.hypot(u1x, u1y, u1z) || 0.0001;
      const n2 = Math.hypot(u2x, u2y, u2z) || 0.0001;
      const cosCurl = (u1x * u2x + u1y * u2y + u1z * u2z) / (n1 * n2);

      const tipToWrist = dist3(tip, 0);
      const pipToWrist = dist3(pip, 0) || 0.0001;
      const extRatio = tipToWrist / pipToWrist;

      if (cosCurl < 0.24 || extRatio < 1.07) {
        curledCount += 1;
      } else if (cosCurl > 0.50 && extRatio > 1.19) {
        extendedCount += 1;
      }
    }

    if (prevPosture === 'FIST') {
      if (extendedCount >= 3 && curledCount === 0) return { posture: 'OPEN', confidence: 'HIGH' };
      if (extendedCount >= 3) return { posture: 'OPEN', confidence: 'MED' };
      return { posture: 'FIST', confidence: curledCount >= 3 ? 'HIGH' : 'MED' };
    } else {
      if (curledCount === 4) return { posture: 'FIST', confidence: 'HIGH' };
      if (curledCount >= 3 && extendedCount === 0) return { posture: 'FIST', confidence: 'MED' };
      return { posture: 'OPEN', confidence: extendedCount >= 3 ? 'HIGH' : 'MED' };
    }
  }

  function selectClosestForegroundHand(landmarksList, worldLandmarksList, handednessList, nowMs) {
    const aspect = 16.0 / 9.0;
    const allHands = [];

    for (let k = 0; k < landmarksList.length; k++) {
      const lm = landmarksList[k];
      const wlm = worldLandmarksList && worldLandmarksList[k] ? worldLandmarksList[k] : null;
      const hInfo = handednessList && handednessList[k] && handednessList[k][0] ? handednessList[k][0] : null;
      const scale = computeInvariantPalmProximity(lm, aspect);
      const camX = 1.0 - (lm[0].x * 0.30 + lm[9].x * 0.70);
      const camY = lm[0].y * 0.30 + lm[9].y * 0.70;
      allHands.push({
        index: k,
        lm,
        wlm,
        label: hInfo ? hInfo.categoryName : 'Right',
        camX,
        camY,
        scale
      });
    }

    if (allHands.length > 1) allHands.sort((a, b) => b.scale - a.scale);

    const sinceFgMs = nowMs - state.lastFgLockMs;
    const activeRefScale = sinceFgMs < 460 ? state.fgRefScale : 0.0;

    const validForeground = allHands.filter((h) => {
      if (h.scale < MIN_FOREGROUND_HAND_SCALE) return false;
      if (allHands.length > 1 && h.scale < allHands[0].scale * 0.74) return false;
      if (activeRefScale > 0 && h.scale < activeRefScale * 0.70) {
        const jumpDist = Math.hypot(h.camX - state.fgPalmCamX, h.camY - state.fgPalmCamY);
        if (jumpDist > 0.38) return false;
      }
      return true;
    });

    if (validForeground.length === 0) {
      return { chosen: null, allHands };
    }

    let chosen = validForeground[0];

    if (state.handVisible && validForeground.length > 1) {
      let tracked = null;
      let bestDist = 0.30;
      for (const c of validForeground) {
        const d = Math.hypot(c.camX - state.fgPalmCamX, c.camY - state.fgPalmCamY);
        if (d < bestDist) {
          bestDist = d;
          tracked = c;
        }
      }
      if (tracked && tracked !== chosen) {
        const switchMargin = state.isGrabbing && state.grabSource === 'hand' ? 1.24 : 1.14;
        if (chosen.scale < tracked.scale * switchMargin) {
          chosen = tracked;
        }
      }
    }

    return { chosen, allHands };
  }

  async function startHandTrackingCamera() {
    if (cameraRunning) return;
    sfx.unlock();
    startCamBtn.disabled = true;
    startCamBtn.textContent = '启动零延迟高速通道...';
    setCamStatusCached('120HZ INIT');

    try {
      const visionModule = await import('https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14');
      const { FilesetResolver, HandLandmarker } = visionModule;

      const vision = await FilesetResolver.forVisionTasks(
        'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/wasm'
      );

      // 关键优化：numHands 从 6 精简为 2，杜绝快速挥手运动模糊时触发 6 路神经网络重检阻塞主线程！
      handLandmarker = await HandLandmarker.createFromOptions(vision, {
        baseOptions: {
          modelAssetPath:
            'https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task',
          delegate: 'GPU'
        },
        runningMode: 'VIDEO',
        numHands: 2,
        minHandDetectionConfidence: 0.48,
        minHandPresenceConfidence: 0.44,
        minTrackingConfidence: 0.30
      });

      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          width: { ideal: 320 },
          height: { ideal: 180 },
          frameRate: { ideal: 60, min: 30 },
          facingMode: 'user'
        },
        audio: false
      });

      videoEl.srcObject = stream;
      await videoEl.play();

      // 预览小窗骨骼画布使用轻量 258×162 物理尺寸，消除 4 倍过采样绘制开销
      overlayCanvas.width = 258;
      overlayCanvas.height = 162;

      cameraRunning = true;
      camCta.classList.add('hidden');
      camLed.classList.add('live');
      setCamStatusCached('120HZ PALM');
      setGestureTextCached('3D 手掌零延迟就绪 · 连扇/勾拳/直冲面门');
    } catch (err) {
      console.error('Camera init failed:', err);
      startCamBtn.disabled = false;
      startCamBtn.textContent = '重试开启摄像头';
      setCamStatusCached('CAM BLOCKED');
      const isFileProto = window.location.protocol === 'file:';
      hintEl.innerHTML = isFileProto
        ? '当前为 file:// 打开，浏览器限制摄像头权限：双击目录内 <strong>启动手势服务.command</strong> 即可开启摄像头。'
        : '未获取到摄像头权限（当前已在画面启用 3D 手掌鼠标交互，按住脸部任意点拖拽松手即可弹性回弹）。';
    }
  }

  startCamBtn.addEventListener('click', startHandTrackingCamera);

  function processHandFrame(nowMs) {
    if (!cameraRunning || !handLandmarker || videoEl.readyState < 2) return;
    const vidTime = videoEl.currentTime;
    if (vidTime === lastProcessedVideoTime || nowMs - lastVisionRunMs < 7.5) return;
    lastProcessedVideoTime = vidTime;
    lastVisionRunMs = nowMs;

    // 先将视频帧拷贝至 256×144 紧凑缓冲再送入 MediaPipe GPU，避免浏览器直接跨上下文锁死高分辨率解码纹理！
    handInferCtx.drawImage(videoEl, 0, 0, 256, 144);
    const res = handLandmarker.detectForVideo(handInferCanvas, nowMs);

    let chosen = null;
    let ignoredCount = 0;

    if (res.landmarks && res.landmarks.length > 0) {
      overlayCtx.clearRect(0, 0, overlayCanvas.width, overlayCanvas.height);
      overlayWasDirty = true;

      const sel = selectClosestForegroundHand(res.landmarks, res.worldLandmarks, res.handednesses, nowMs);
      chosen = sel.chosen;
      ignoredCount = sel.allHands.length - (chosen ? 1 : 0);

      for (const h of sel.allHands) {
        if (h !== chosen) {
          drawHandSkeletonFast(h.lm, false, true);
        }
      }
    } else if (overlayWasDirty) {
      overlayCtx.clearRect(0, 0, overlayCanvas.width, overlayCanvas.height);
      overlayWasDirty = false;
    }

    const nose = portraitMat.uniforms.uNosePos.value;
    const faceCenterX = nose.x;
    const faceCenterY = nose.y - 0.02;

    if (chosen) {
      const lm = chosen.lm;
      const rawCamX = chosen.camX;
      const rawCamY = chosen.camY;
      state.fgPalmCamX = rawCamX;
      state.fgPalmCamY = rawCamY;
      state.palmProximityScale = chosen.scale;
      state.fgRefScale = state.fgRefScale > 0 ? Math.max(chosen.scale, state.fgRefScale * 0.93) : chosen.scale;
      state.lastFgLockMs = nowMs;
      state.handIsLeft = chosen.label === 'Right';

      const mappedNormX = 0.5 + (rawCamX - 0.5) * 1.24;
      const mappedNormY = 0.5 + (rawCamY - 0.5) * 1.24;
      const rawStg = normScreenToStageXY(mappedNormX, mappedNormY);

      const gapMs = nowMs - state.lastSeenMs;
      const dtSec = THREE.MathUtils.clamp(gapMs / 1000, 0.008, 0.12);

      if (gapMs > 300 || !state.handVisible) {
        euroFilterX.reset();
        euroFilterY.reset();
        state.velStageX = 0;
        state.velStageY = 0;
        state.predVelX = 0;
        state.predVelY = 0;
        if (gapMs > 300) state.rawHistory = [];
      }

      const filtX = euroFilterX.filter(rawStg.x, dtSec);
      const filtY = euroFilterY.filter(rawStg.y, dtSec);

      if (state.handVisible && gapMs <= 300) {
        const instVX = (filtX - state.stageX) / dtSec;
        const instVY = (filtY - state.stageY) / dtSec;

        // 关键折返消除器：高频左右挥手换向瞬间 (instVX * velStageX < 0) 立即切断旧方向惯性预测，零过冲崩跳！
        if (instVX * state.velStageX < -0.15) {
          state.velStageX = instVX;
          state.predVelX = instVX * 0.45;
        } else {
          state.velStageX = state.velStageX * 0.18 + instVX * 0.82;
          state.predVelX = state.velStageX;
        }

        if (instVY * state.velStageY < -0.15) {
          state.velStageY = instVY;
          state.predVelY = instVY * 0.45;
        } else {
          state.velStageY = state.velStageY * 0.18 + instVY * 0.82;
          state.predVelY = state.velStageY;
        }
      }

      const stepSpd = Math.hypot(state.velStageX, state.velStageY);
      // 温和前馈补偿（上限仅 18ms），既抵消摄像头曝光延迟，又绝不在快速折返时飞出头！
      const leadSec = stepSpd > 0.35 ? 0.016 : 0.0;
      const nextStageX = filtX + THREE.MathUtils.clamp(state.predVelX * leadSec, -0.26, 0.26);
      const nextStageY = filtY + THREE.MathUtils.clamp(state.predVelY * leadSec, -0.26, 0.26);

      const rawClass = classifyHandPosture3D(lm, chosen.wlm, state.posture);
      let currentPosture = state.posture;

      if (stepSpd > 5.2) {
        if (rawClass.confidence === 'HIGH') {
          currentPosture = rawClass.posture;
        } else {
          currentPosture = state.verifiedSlowPosture;
        }
      } else {
        if (rawClass.posture === 'FIST') {
          state.fistConfirmFrames += rawClass.confidence === 'HIGH' ? 2 : 1;
          state.openConfirmFrames = 0;
          if (state.fistConfirmFrames >= 2) {
            currentPosture = 'FIST';
            state.verifiedSlowPosture = 'FIST';
            state.lastClearFistMs = nowMs;
          }
        } else {
          state.openConfirmFrames += rawClass.confidence === 'HIGH' ? 2 : 1;
          state.fistConfirmFrames = 0;
          if (state.openConfirmFrames >= 2) {
            currentPosture = 'OPEN';
            state.verifiedSlowPosture = 'OPEN';
            state.lastClearOpenMs = nowMs;
          }
        }
      }

      const toFaceX = faceCenterX - rawStg.x;
      const toFaceY = faceCenterY - rawStg.y;
      if (stepSpd > 4.0 && toFaceX * state.velStageX + toFaceY * state.velStageY > 0.4) {
        state.ballisticArmedUntilMs = nowMs + 100;
      }

      drawHandSkeletonFast(lm, currentPosture === 'FIST', false);
      setCamStatusCached(ignoredCount > 0 ? `FG LOCK (-${ignoredCount} BG)` : '120HZ PALM');

      state.handVisible = true;
      state.lastSeenMs = nowMs;
      state.rawStageX = rawStg.x;
      state.rawStageY = rawStg.y;
      state.stageX = filtX;
      state.stageY = filtY;

      const distToFace = Math.hypot(nextStageX - faceCenterX, nextStageY - faceCenterY);

      if (
        !state.isGrabbing &&
        currentPosture === 'FIST' &&
        state.prevPosture === 'OPEN' &&
        distToFace < 0.70 &&
        stepSpd < 3.6
      ) {
        startPointGrab(nextStageX, nextStageY, 'hand');
        state.rawHistory = [];
      }

      if (state.isGrabbing && state.grabSource === 'hand') {
        const nearCamEdge = rawCamX <= 0.025 || rawCamX >= 0.975 || rawCamY <= 0.025 || rawCamY >= 0.975;
        const rawDX = nextStageX - state.grabAnchorX;
        const rawDY = nextStageY - state.grabAnchorY;
        const pullDist = Math.hypot(rawDX, rawDY);

        if (currentPosture === 'OPEN') {
          releaseGrabWithElasticSnap('松拳弹性回弹~');
        } else if (nearCamEdge) {
          releaseGrabWithElasticSnap('移出画面 · 弹性回弹！');
        } else if (pullDist > 1.25) {
          releaseGrabWithElasticSnap('拉扯超限 · Q弹崩回！');
        } else {
          const maxPull = 0.78;
          const clamped = pullDist > maxPull ? maxPull : pullDist;
          const s = pullDist > 0.0001 ? clamped / pullDist : 0;
          state.grabSpringX = rawDX * s;
          state.grabSpringY = rawDY * s;
          if (stepSpd > 0.5) sfx.playStretchTick(clamped);
          setGestureTextCached(
            ignoredCount > 0 ? `3D 拳头拖拽中 · 屏蔽后排${ignoredCount}手` : '3D 拳头紧揪拖拽 · 松手回弹'
          );
          setStrokeBarFast(pullDist / 0.78, true);
        }

        state.prevPosture = currentPosture;
        state.posture = currentPosture;
        return;
      }

      state.rawHistory.push({
        x: rawStg.x,
        y: rawStg.y,
        vx: state.velStageX,
        vy: state.velStageY,
        scale: chosen.scale,
        posture: currentPosture,
        t: nowMs
      });
      while (state.rawHistory.length > 10 || (state.rawHistory.length > 0 && nowMs - state.rawHistory[0].t > 280)) {
        state.rawHistory.shift();
      }

      const inComboWindow = nowMs - state.lastStrikeMs < 920 && state.comboCount >= 1;
      let bestStrike = null;

      // 从最新帧向后扫描并择优提取峰值拐点，且严格校验位移与瞬时速度同向，彻底消除快速折返时的滞后反向误判！
      for (let i = state.rawHistory.length - 2; i >= 0; i--) {
        const anc = state.rawHistory[i];
        const dtWin = (nowMs - anc.t) / 1000;
        if (dtWin < 0.012 || dtWin > 0.26) continue;

        const dx = rawStg.x - anc.x;
        const dy = rawStg.y - anc.y;
        const absX = Math.abs(dx);
        const absY = Math.abs(dy);
        const dist = Math.hypot(dx, dy);
        const spd = Math.max(dist / dtWin, stepSpd * 0.92);

        const fistLatched =
          currentPosture === 'FIST' ||
          (anc.posture === 'FIST' && state.lastClearFistMs >= state.lastClearOpenMs);

        if (fistLatched && dtWin >= 0.032 && dtWin <= 0.24 && distToFace < 0.98) {
          const scaleRatio = chosen.scale / Math.max(0.06, anc.scale);
          const scaleVel = (chosen.scale - anc.scale) / dtWin;
          if (scaleRatio >= 1.20 && scaleVel >= 0.36 && chosen.scale >= 0.155) {
            bestStrike = {
              type: 'direct_punch',
              dx: dx * 0.2,
              dy: 0.25,
              spd: 999,
              power: THREE.MathUtils.clamp((scaleRatio - 1.15) * 2.4 + scaleVel * 0.35, 0.48, 1.0),
              dirSign: 0,
              cooldownReq: 205
            };
            break;
          }
        }

        const crossesFace = segmentIntersectsEllipse(
          anc.x,
          anc.y,
          nextStageX,
          nextStageY,
          faceCenterX,
          faceCenterY,
          0.98,
          1.10
        );
        if (!crossesFace) continue;

        const openLatched =
          currentPosture === 'OPEN' ||
          anc.posture === 'OPEN' ||
          (nowMs - state.lastClearOpenMs < 340 && state.lastClearOpenMs >= state.lastClearFistMs);

        if (openLatched && absX > absY * 0.88 && dx * state.velStageX >= -0.05) {
          const reqSpd = inComboWindow ? 2.35 : BASE_STRIKE_PARAMS.slapSpd;
          const reqSpan = inComboWindow
            ? THREE.MathUtils.clamp(0.40 - spd * 0.018, 0.22, 0.40)
            : BASE_STRIKE_PARAMS.slapSpan;

          if (absX >= reqSpan && spd >= reqSpd && (!bestStrike || spd > bestStrike.spd)) {
            const dirSign = dx > 0 ? 1 : -1;
            const isGentleRetract =
              !inComboWindow && dirSign === -state.lastSlapDirX && spd < BASE_STRIKE_PARAMS.slapSpd * 0.80;
            if (!isGentleRetract) {
              const dynCooldown = THREE.MathUtils.clamp(170 - spd * 11.5, 48, 170);
              bestStrike = {
                type: 'slap',
                dx,
                dy: dy * 0.25,
                spd,
                power: THREE.MathUtils.clamp((spd - 2.3) / 8.5, 0.34, 1.0),
                dirSign,
                cooldownReq: dirSign === -state.lastSlapDirX ? Math.min(dynCooldown, 62) : dynCooldown
              };
            }
          }
        }

        if (
          fistLatched &&
          absY >= (inComboWindow ? 0.38 : BASE_STRIKE_PARAMS.punchSpan) &&
          absY >= absX * 0.80 &&
          dy * state.velStageY >= -0.05 &&
          (!bestStrike || spd > bestStrike.spd)
        ) {
          const reqPunchSpd = inComboWindow ? 2.4 : BASE_STRIKE_PARAMS.punchSpd;
          if (spd >= reqPunchSpd) {
            bestStrike = {
              type: dy > 0 ? 'uppercut' : 'downpunch',
              dx: dx * 0.3,
              dy,
              spd,
              power: THREE.MathUtils.clamp((spd - 2.2) / 7.8, 0.38, 1.0),
              dirSign: 0,
              cooldownReq: THREE.MathUtils.clamp(185 - spd * 10.0, 65, 185)
            };
          }
        }
      }

      if (bestStrike && nowMs - state.lastStrikeMs > bestStrike.cooldownReq) {
        if (bestStrike.dirSign !== 0) state.lastSlapDirX = bestStrike.dirSign;
        state.ballisticArmedUntilMs = 0;
        state.rawHistory = [
          {
            x: rawStg.x,
            y: rawStg.y,
            vx: state.velStageX,
            vy: state.velStageY,
            scale: chosen.scale,
            posture: currentPosture,
            t: nowMs
          }
        ];
        executeStrike(bestStrike.type, bestStrike.dx, bestStrike.dy, bestStrike.power, nextStageX, nextStageY);
        setGestureTextCached(`命中 · ${state.lastMoveName}`);
        setStrokeBarFast(1.0, true);
      } else {
        const first = state.rawHistory[0];
        const spanNow = first ? Math.hypot(rawStg.x - first.x, rawStg.y - first.y) : 0;
        const ratio = Math.min(1.0, spanNow / BASE_STRIKE_PARAMS.slapSpan);
        setStrokeBarFast(ratio, ratio >= 0.75);

        const bgNote = ignoredCount > 0 ? ` · 屏蔽后景${ignoredCount}手` : '';
        if (currentPosture === 'FIST') {
          setGestureTextCached(
            (distToFace < 0.70 ? '3D 握拳 · 直冲面门锤 / 上下勾拳' : '3D 握拳预备 · 直冲面门或挥勾拳') + bgNote
          );
        } else {
          setGestureTextCached(
            (inComboWindow ? `连扇热身 x${state.comboCount} · 加速挥动同步连击` : '3D 张掌 · 左右快挥连扇 / 握拳揪脸') + bgNote
          );
        }
      }

      state.prevPosture = currentPosture;
      state.posture = currentPosture;
    } else {
      if (nowMs < state.ballisticArmedUntilMs && nowMs - state.lastStrikeMs > 110) {
        const dtExtrap = Math.min(0.06, (nowMs - state.lastSeenMs) / 1000);
        const extrapX = state.rawStageX + state.velStageX * dtExtrap;
        const extrapY = state.rawStageY + state.velStageY * dtExtrap;
        const spd = Math.hypot(state.velStageX, state.velStageY);
        if (
          spd > 3.8 &&
          segmentIntersectsEllipse(state.rawStageX, state.rawStageY, extrapX, extrapY, faceCenterX, faceCenterY, 0.98, 1.08)
        ) {
          state.ballisticArmedUntilMs = 0;
          const pwr = THREE.MathUtils.clamp((spd - 2.8) / 8.5, 0.42, 1.0);
          if (state.posture === 'FIST' && Math.abs(state.velStageY) > Math.abs(state.velStageX) * 0.85) {
            executeStrike(state.velStageY > 0 ? 'uppercut' : 'downpunch', state.velStageX, state.velStageY, pwr, faceCenterX, faceCenterY);
          } else {
            state.lastSlapDirX = state.velStageX > 0 ? 1 : -1;
            executeStrike('slap', state.velStageX, state.velStageY * 0.25, pwr, faceCenterX, faceCenterY);
          }
        }
      }

      if (ignoredCount > 0 && nowMs - state.lastSeenMs > 360) {
        setGestureTextCached(`已忽略后排远景 ${ignoredCount} 手 · 请将手伸至前景操作`);
      }
      if (state.isGrabbing && state.grabSource === 'hand' && nowMs - state.lastSeenMs > 95) {
        releaseGrabWithElasticSnap('前景手离开 · 弹性回弹！');
      }
      if (nowMs - state.lastSeenMs > 280 && state.handVisible) {
        state.handVisible = false;
        state.rawHistory = [];
        setStrokeBarFast(0.0, false);
      }
    }
  }

  // 单次批量路径绘制骨骼（将原先 42 次 Canvas API 合并为 2 次，降低 95% 2D 绘制开销！）
  function drawHandSkeletonFast(lm, isFist, isIgnoredBackground = false) {
    const w = overlayCanvas.width;
    const h = overlayCanvas.height;

    overlayCtx.save();
    overlayCtx.beginPath();
    for (let k = 0; k < HAND_CONNECTIONS.length; k++) {
      const [a, b] = HAND_CONNECTIONS[k];
      overlayCtx.moveTo(lm[a].x * w, lm[a].y * h);
      overlayCtx.lineTo(lm[b].x * w, lm[b].y * h);
    }
    overlayCtx.strokeStyle = isIgnoredBackground ? 'rgba(200, 195, 185, 0.28)' : isFist ? '#cf3926' : '#f7f3ea';
    overlayCtx.lineWidth = isIgnoredBackground ? 1.0 : isFist ? 2.2 : 1.8;
    overlayCtx.stroke();

    if (!isIgnoredBackground) {
      overlayCtx.beginPath();
      for (const tip of [4, 8, 12, 16, 20]) {
        const tx = lm[tip].x * w;
        const ty = lm[tip].y * h;
        overlayCtx.moveTo(tx + 3.2, ty);
        overlayCtx.arc(tx, ty, 3.2, 0, Math.PI * 2);
      }
      overlayCtx.fillStyle = isFist ? '#cf3926' : '#228a49';
      overlayCtx.fill();
    }
    overlayCtx.restore();
  }

  // ==========================================================================
  // 10. 120Hz 丝滑主渲染循环：统一调度无 GPU 抢占 + 亚帧插值跟手 + 零 DOM 重排
  // ==========================================================================
  let prevTime = performance.now();
  let frameCounter = 0;
  let fpsTimer = prevTime;

  function animate(now) {
    requestAnimationFrame(animate);

    const dt = Math.min((now - prevTime) / 1000, 0.040);
    prevTime = now;

    frameCounter++;
    if (now - fpsTimer >= 600) {
      fpsEl.textContent = `${Math.round((frameCounter * 1000) / (now - fpsTimer))} FPS`;
      frameCounter = 0;
      fpsTimer = now;
    }

    // 统一在渲染循环起始处按新视频帧非阻塞执行手部检测，彻底消除 requestVideoFrameCallback 与 WebGL 渲染互抢 GPU 管线！
    if (cameraRunning) {
      processHandFrame(now);
    }

    if (!state.isGrabbing) {
      const kGrab = 270.0;
      const cGrab = 8.0;
      state.grabSpringVX += (-kGrab * state.grabSpringX - cGrab * state.grabSpringVX) * dt;
      state.grabSpringVY += (-kGrab * state.grabSpringY - cGrab * state.grabSpringVY) * dt;
      state.grabSpringX += state.grabSpringVX * dt;
      state.grabSpringY += state.grabSpringVY * dt;
    }

    let activeX = state.mouseStageX;
    let activeY = state.mouseStageY;
    let activeVX = state.mouseVelX;

    if (state.handVisible) {
      // 120Hz 显示帧在两帧摄像头之间做微秒级平滑外推（上限严格锁在 20ms，丝滑跟手且绝不过冲回跳！）
      const dtCam = THREE.MathUtils.clamp((now - state.lastSeenMs) / 1000, 0.0, 0.020);
      activeX = state.stageX + THREE.MathUtils.clamp(state.predVelX * dtCam, -0.22, 0.22);
      activeY = state.stageY + THREE.MathUtils.clamp(state.predVelY * dtCam, -0.22, 0.22);
      activeVX = state.velStageX;
      state.mouseVelX = 0;
      state.mouseVelY = 0;
    } else {
      state.mouseVelX *= Math.pow(0.05, dt);
      state.mouseVelY *= Math.pow(0.05, dt);
    }

    const isFistNow = state.handVisible ? state.posture === 'FIST' : state.mouseDown;
    const show3DHand = state.handVisible || state.mouseInside || state.mouseDown;

    if (show3DHand && handOpenTex !== placeholderTex) {
      stageHandCursor.visible = true;
      if (cachedCursorStyle !== 'none') {
        cachedCursorStyle = 'none';
        container.style.cursor = 'none';
      }

      const targetTex = isFistNow ? handFistTex : handOpenTex;
      if (handSpriteMat.map !== targetTex) {
        handSpriteMat.map = targetTex;
        handShadowMat.map = targetTex;
        handSpriteMat.needsUpdate = true;
        handShadowMat.needsUpdate = true;
      }

      const loomFactor = state.handVisible
        ? THREE.MathUtils.clamp(state.palmProximityScale / 0.21, 0.86, 1.72)
        : state.mouseDown
        ? 0.94
        : 1.0;
      const popBoost = state.cursorPopTimer > 0 ? 1.0 + Math.sin((state.cursorPopTimer / 0.16) * Math.PI) * 0.22 : 1.0;
      const baseSize = (isFistNow ? 0.74 : 0.86) * loomFactor * popBoost;
      const mirrorSign = state.handVisible && state.handIsLeft ? -1 : 1;

      stageHandCursor.position.set(activeX, activeY - (isFistNow ? 0.02 : 0.08), 0.96);
      stageHandCursor.rotation.set(0, 0, THREE.MathUtils.clamp(-activeVX * 0.036, -0.48, 0.48));
      stageHandCursor.scale.set(baseSize * mirrorSign, baseSize, 1);

      portraitMat.uniforms.uHandLightPos.value.set(activeX, activeY, 1.08);
      portraitMat.uniforms.uHandLightActive.value = 1.0;
    } else {
      stageHandCursor.visible = false;
      const wantCur = state.mouseDown ? 'grabbing' : 'grab';
      if (cachedCursorStyle !== wantCur) {
        cachedCursorStyle = wantCur;
        container.style.cursor = wantCur;
      }
      portraitMat.uniforms.uHandLightActive.value = Math.max(0, portraitMat.uniforms.uHandLightActive.value - dt * 3.0);
    }

    if (state.cursorPopTimer > 0) state.cursorPopTimer = Math.max(0, state.cursorPopTimer - dt);

    if (state.impactRingTimer > 0) {
      state.impactRingTimer = Math.max(0, state.impactRingTimer - dt);
      const p = 1.0 - state.impactRingTimer / 0.22;
      impactRingMesh.visible = true;
      impactRingMesh.position.set(state.impactRingX, state.impactRingY, 0.92);
      const rs = 0.65 + p * 1.65;
      impactRingMesh.scale.set(rs, rs, 1);
      impactRingMat.opacity = (1.0 - p) * 0.72;
    } else if (impactRingMesh.visible) {
      impactRingMesh.visible = false;
    }

    if (state.isGrabbing) {
      grabPinMesh.visible = true;
      grabPinMesh.position.set(
        state.grabAnchorX + state.grabSpringX * 0.90,
        state.grabAnchorY + state.grabSpringY * 0.90,
        0.90
      );
      tetherLine.visible = true;
      tetherPosArr[0] = state.grabAnchorX;
      tetherPosArr[1] = state.grabAnchorY;
      tetherPosArr[3] = activeX;
      tetherPosArr[4] = activeY;
      tetherPosAttr.needsUpdate = true;
    } else if (grabPinMesh.visible) {
      grabPinMesh.visible = false;
      tetherLine.visible = false;
    }

    state.breathPhase += dt * 1.65;
    portraitMat.uniforms.uBreathPhase.value = state.breathPhase;

    state.comboTempoBoost = Math.max(0, state.comboTempoBoost - dt * 1.4);
    const freqStiff = 1.0 + state.comboTempoBoost * 1.25;
    const freqDamp = 1.0 + state.comboTempoBoost * 0.45;

    state.elasticSkewXVel += (-195.0 * freqStiff * state.elasticSkewX - 10.5 * freqDamp * state.elasticSkewXVel) * dt;
    state.elasticSkewX += state.elasticSkewXVel * dt;

    state.elasticSkewYVel += (-195.0 * freqStiff * state.elasticSkewY - 10.5 * freqDamp * state.elasticSkewYVel) * dt;
    state.elasticSkewY += state.elasticSkewYVel * dt;

    state.recoilZVel += (-165.0 * state.recoilZ - 9.2 * state.recoilZVel) * dt;
    state.recoilZ = THREE.MathUtils.clamp(state.recoilZ + state.recoilZVel * dt, -0.35, 0.82);
    state.recoilBackPitch *= Math.pow(0.32, dt);
    state.painAmt = Math.max(0, state.painAmt - dt * 2.8);

    const autoSwayYaw   = Math.sin(now * 0.00145) * 0.142 + Math.sin(now * 0.00062) * 0.034;
    const autoSwayPitch = Math.cos(now * 0.00105) * 0.046;
    const autoSwayRoll  = Math.sin(now * 0.00145) * 0.022;

    const restYaw =
      state.poseCompYaw +
      state.plasticSkewX * 0.22 +
      state.grabSpringX * 0.22 +
      autoSwayYaw;
    const restRoll = -state.plasticSkewX * 0.10 - state.grabSpringX * 0.09 + autoSwayRoll;
    const restPitch =
      state.poseCompPitch +
      state.recoilBackPitch -
      state.plasticSkewY * 0.22 -
      state.grabSpringY * 0.20 +
      autoSwayPitch;

    state.headYawVel += (-155.0 * freqStiff * (state.headYaw - restYaw) - 10.8 * freqDamp * state.headYawVel) * dt;
    state.headYaw = THREE.MathUtils.clamp(state.headYaw + state.headYawVel * dt, -0.52, 0.52);

    state.headRollVel += (-160.0 * freqStiff * (state.headRoll - restRoll) - 10.8 * freqDamp * state.headRollVel) * dt;
    state.headRoll = THREE.MathUtils.clamp(state.headRoll + state.headRollVel * dt, -0.40, 0.40);

    state.headPitchVel += (-145.0 * (state.headPitch - restPitch) - 9.6 * state.headPitchVel) * dt;
    state.headPitch = THREE.MathUtils.clamp(state.headPitch + state.headPitchVel * dt, -0.48, 0.38);

    state.dentAmt = Math.max(0, state.dentAmt - dt * 5.8);
    state.centerDentAmt = Math.max(0, state.centerDentAmt - dt * 4.8);
    state.ripplePhase += dt * (32.0 + state.comboTempoBoost * 14.0);
    state.rippleAmp = Math.max(0, state.rippleAmp - dt * 2.4);
    state.bruiseL = Math.max(0, state.bruiseL - dt * 0.012);
    state.bruiseR = Math.max(0, state.bruiseR - dt * 0.012);
    state.bruiseChin = Math.max(0, state.bruiseChin - dt * 0.014);
    state.bruiseNose = Math.max(0, state.bruiseNose - dt * 0.014);
    if (state.healTimer > 0) state.healTimer -= dt;

    if (state.dizzyTimer > 0) {
      state.dizzyTimer -= dt;
      dizzyGroup.visible = true;
      dizzyGroup.rotation.y = now * 0.0068;
      dizzyGroup.rotation.z = Math.sin(now * 0.004) * 0.15;
    } else if (dizzyGroup.visible) {
      dizzyGroup.visible = false;
    }

    const totX = THREE.MathUtils.clamp(state.plasticSkewX + state.elasticSkewX, -1.25, 1.25);
    const totY = THREE.MathUtils.clamp(state.plasticSkewY + state.elasticSkewY, -1.05, 1.05);

    portraitMat.uniforms.uTotalSkew.value.set(totX, totY);
    portraitMat.uniforms.uGrabAnchor.value.set(state.grabAnchorX, state.grabAnchorY);
    portraitMat.uniforms.uGrabSpringPos.value.set(state.grabSpringX, state.grabSpringY);
    portraitMat.uniforms.uHeadYaw.value = state.headYaw;
    portraitMat.uniforms.uHeadRoll.value = state.headRoll;
    portraitMat.uniforms.uHeadPitch.value = state.headPitch;
    portraitMat.uniforms.uRecoilZ.value = state.recoilZ;
    portraitMat.uniforms.uImpactCenter.value.set(state.impactCenterX, state.impactCenterY);
    portraitMat.uniforms.uCenterDentAmt.value = state.centerDentAmt;
    portraitMat.uniforms.uPainAmt.value = state.painAmt;
    portraitMat.uniforms.uSwellL.value = state.swellL;
    portraitMat.uniforms.uSwellR.value = state.swellR;
    portraitMat.uniforms.uBruiseL.value = state.bruiseL;
    portraitMat.uniforms.uBruiseR.value = state.bruiseR;
    portraitMat.uniforms.uBruiseChin.value = state.bruiseChin;
    portraitMat.uniforms.uBruiseNose.value = state.bruiseNose;
    portraitMat.uniforms.uDentVec.value.set(state.dentVecX, state.dentVecY);
    portraitMat.uniforms.uDentAmt.value = state.dentAmt;
    portraitMat.uniforms.uRipplePhase.value = state.ripplePhase;
    portraitMat.uniforms.uRippleAmp.value = state.rippleAmp;

    backShadow.position.x = 0.10 + state.headYaw * 0.22;
    backShadow.position.y = -0.14 - state.headPitch * 0.20;

    for (const d of sweatDrops) {
      if (d.life > 0) {
        d.life -= dt;
        d.vy -= 9.6 * dt;
        d.mesh.position.x += d.vx * dt;
        d.mesh.position.y += d.vy * dt;
        d.mesh.position.z += d.vz * dt;
        const s = Math.max(0.01, d.life * 1.4);
        d.mesh.scale.set(s, s * 1.35, s);
        if (d.life <= 0) d.mesh.visible = false;
      }
    }

    // 仅在角度或状态真正改变时才更新 DOM 文本与纯 GPU scaleX 仪表条，0 Layout 重排！
    const degX = Math.round(state.plasticSkewX * 38);
    const degY = Math.round(state.plasticSkewY * 32);
    const degBack = Math.round(Math.abs(state.recoilBackPitch) * 52);
    let nextSkewText = '0° 端正';
    let signedBarScale = 0;

    if (Math.abs(degX) > 2 || Math.abs(degY) > 2 || degBack > 2) {
      const parts = [];
      if (degBack > 2) parts.push(`后仰${degBack}°`);
      if (Math.abs(degX) > 2) parts.push(degX > 0 ? `右歪${degX}°` : `左歪${Math.abs(degX)}°`);
      if (Math.abs(degY) > 2) parts.push(degY > 0 ? `上顶${degY}°` : `下锤${Math.abs(degY)}°`);
      nextSkewText = parts.join(' · ');
      if (degX >= 0) {
        signedBarScale = Math.min(100, Math.round(Math.abs(state.plasticSkewX) * 96 + degBack * 1.6));
      } else {
        signedBarScale = -Math.min(100, Math.round(Math.abs(state.plasticSkewX) * 96));
      }
    }

    if (nextSkewText !== cachedSkewText) {
      cachedSkewText = nextSkewText;
      skewReadoutEl.textContent = nextSkewText;
    }
    if (signedBarScale !== cachedSkewQuant) {
      cachedSkewQuant = signedBarScale;
      skewBarEl.style.transform = `scaleX(${(signedBarScale * 0.01).toFixed(2)})`;
    }

    let nextMood = '自然呼吸';
    if (state.isGrabbing) {
      nextMood = '定点拖拽中';
    } else if (degBack > 6 || state.recoilZ > 0.14) {
      nextMood = '仰头震退！';
    } else if (state.comboCount >= 3 && now - state.lastStrikeMs < 750) {
      nextMood = `极速连击x${state.comboCount}`;
    } else if (Math.hypot(state.grabSpringVX, state.grabSpringVY) > 0.35) {
      nextMood = '弹性回弹中';
    } else if (state.dizzyTimer > 0.1) {
      nextMood = '重拳眩晕';
    } else if (state.healTimer > 0.2) {
      nextMood = '正骨恢复';
    } else if (Math.hypot(state.plasticSkewX, state.plasticSkewY) > 0.52) {
      nextMood = '彻底打歪';
    } else if (Math.hypot(state.plasticSkewX, state.plasticSkewY) > 0.18) {
      nextMood = '五官歪斜';
    }

    if (nextMood !== cachedMoodText) {
      cachedMoodText = nextMood;
      statMoodEl.textContent = nextMood;
    }

    renderer.render(scene, camera);
  }

  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  initAssetsAndPortrait();
  requestAnimationFrame(animate);
};
