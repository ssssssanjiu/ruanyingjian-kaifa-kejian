# 3D Avatar 真人立体手势物理互动

基于 WebGL 与浏览器端开源视觉神经网络构建的 **2K 真人 3D 立体互动实验室**，支持 120Hz 低延迟手势连扇、上勾拳、直冲面门仰头暴击、定点弹性揪脸回弹，以及任意单张人像照片的在线真 3D 重建。

## 核心特性

- **开源预训练神经网络真 3D 建模**：集成 [Depth-Anything-V2](https://github.com/DepthAnything/Depth-Anything-V2)（[ONNX 权重](https://huggingface.co/onnx-community/depth-anything-v2-small)）单目深度估计与 [MODNet](https://huggingface.co/Xenova/modnet) 无绿幕人像发丝级抠图，通过 [Transformers.js](https://huggingface.co/docs/transformers.js/pipelines) 在浏览器本地完成 2K 保真三维重建。
- **120FPS 预烘焙无损法线渲染**：基于 [Three.js](https://threejs.org/) 自定义着色器与无损 [DataTexture](https://threejs.org/docs/pages/DataTexture.html) 四通道几何法线贴图，实现自然立体呼吸晃动、三维高光流动与颈椎受击物理形变。
- **零延迟高频手势交互**：基于 [MediaPipe Hand Landmarker](https://developers.google.com/edge/mediapipe/solutions/vision/hand_landmarker) 实时追踪最近前景手，结合一阶自适应低通滤波与换向去过冲算法，支持高频往返连扇、握拳勾拳、直冲面门锤与胡克定律弹性拖拽。

## 本地运行

方式一：直接双击项目目录下的 `启动手势服务.command`，浏览器将自动打开 `http://localhost:8765`。

方式二：在终端进入项目目录启动静态服务：

```bash
python3 -m http.server 8765
```

随后在浏览器访问 `http://localhost:8765` 即可体验鼠标或摄像头手势互动。
