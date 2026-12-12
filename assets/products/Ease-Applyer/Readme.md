# Ease Applyer

Free After Effects script by [ScriptDigger](https://ScriptDigger.github.io).
![Ae Script Free Download](https://ScriptDigger.github.io/assets/products/Ease-Applyer/Ease-Applyer-2.jpg)
Ease Applyer sets the **influence** and **speed** of keyframe ease (incoming and outgoing) from a preset or from your own values, and applies it with one click to as many keyframes as you need.

## Features

- Preset list of popular eases: Cubic In-Out (default, 65), Easy Ease (F9), Sine, Quad, Quart, Quint, Circ, Expo, Strong Ease, Material Standard, Soft Ease, Linear and Hold.
- Four editable values, each with a slider and a text field: incoming influence, incoming speed, outgoing influence, outgoing speed. Defaults: influence 65, speed 0.
- Four ways to apply it:
  - **Apply to selected keyframes**: only the keyframes selected in the active comp.
  - **Apply to selected property**: every keyframe of the selected properties.
  - **Apply to selected comps**: every keyframe of every layer in the comps selected in the Project panel.
  - **Apply to all comps**: every keyframe in the whole project (asks for confirmation first).
- Works with any keyframed property: position, scale, opacity, shape paths, effects and more. Multi-dimensional properties get the same ease on every dimension.
- Each run is one undo step.

## Install and run

1. Copy `Ease-Applyer.jsx` anywhere, or into `Scripts/ScriptUI Panels` to dock it as a panel.
2. In After Effects choose **File > Scripts > Run Script File...** and pick `Ease-Applyer.jsx`.
3. Choose a preset, or type your own influence and speed.
4. Press one of the four **Apply** buttons.

The `!` button opens the ScriptDigger website.

## Notes

- Influence is limited to 0.1 - 100 (After Effects limit). Speed is in units per second.
- **Linear** and **Hold** change the keyframe interpolation type instead of influence/speed.
- Presets are based on the common cubic-bezier curves: out influence = x1, in influence = 1 - x2, speed 0.
- The script does not move or change keyframe values or times. It only changes interpolation.

## Requirements

Adobe After Effects (tested in After Effects 2025). Windows and macOS.

## License

Free to use in personal and commercial projects. Please do not resell the script.
