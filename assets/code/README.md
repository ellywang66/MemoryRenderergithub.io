# Memory Renderer Code

This folder contains the scripts used to build SEVA scenes from dorm videos and render robot-view trajectories from sparse spatial memory.

The workflow is as follows:

1. set up the SEVA environment
2. turn a raw video into a SEVA-ready scene
3. regenerate the split for predefined memory budget 
4. run SEVA to render the predicted robot view

## Files

- `seva_env.sh`
  Sets up the `seva` conda environment and installs the main dependencies.

- `video_to_seva_scene.py`
  Takes a raw video, samples preview frames, scores them, keeps the best
  consecutive stretch, runs COLMAP, and converts the result into SEVA format.

- `run_batch_video_to_seva.sh`
Runs the rendering pipeline over selected dorm videos. By default, it looks for source files named like IMG_1880.MOV. You can choose which videos to process by editing the VIDEO_IDS list in the script, for example ```VIDEO_IDS=(1880)```.
## Usage

To set up the environment:

```bash
bash seva_env.sh
```

Run the batch pipeline:

```bash
conda activate seva
cd /path/to/SEVA
bash run_batch_video_to_seva.sh
```

Build one scene from one video into SEVA format:

```bash
python video_to_seva_scene.py \
  --video ./videos/IMG_1880.MOV \
  --scene-dir ./data/1880_scene \
  --num-inputs 2
```

## Notes

- The website examples only use the `2`-input setting.


