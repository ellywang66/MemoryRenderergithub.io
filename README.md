# Dorm World Model

Spatial memory from sparse video for robot view synthesis.

This repo contains the project website and pipeline scripts for a world-model
experiment: remember a dorm room from a handful of images, then render what a
robot would see moving back through that space.

## What's in This Repo

- `index.html`, `styles.css`, `app.js` — the project website.
- `scripts/video_to_seva_scene.py` — convert a raw video into a SEVA-ready scene.
- `scripts/run_batch_video_to_seva.sh` — full-video batch pipeline.
- `scripts/run_chunked_batch_video_to_seva.sh` — chunked-video batch pipeline.
- `scripts/setup_seva.sh` — one-shot SEVA environment setup.

## Quick Start

### Run the website locally

```bash
python3 -m http.server 8765
# open http://127.0.0.1:8765/
```

### Reproduce the results

See the full instructions in the pipeline scripts or run:

```bash
conda activate seva
cd /path/to/SEVA
bash run_batch_video_to_seva.sh
```

## Pipeline

1. Sample low-FPS preview frames from a dorm video.
2. Score frames for sharpness and edge density; keep the best window.
3. Run COLMAP reconstruction on the selected frames.
4. Convert the COLMAP model into SEVA scene files and sparse splits.
5. Render the robot view with SEVA using a stable virtual camera.

## Requirements

- SEVA checkout with `stable-virtual-camera/`
- Python 3.9+ with `opencv-python` and `numpy`
- `ffmpeg`, `ffprobe`, `colmap`

## Acknowledgments

This project uses [Stable Virtual Camera (SEVA)](https://github.com/Stability-AI/stable-virtual-camera)
and [COLMAP](https://colmap.github.io/).
