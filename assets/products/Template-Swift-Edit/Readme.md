# Template Swift Edit

![Template Swift Edit](assets/thumbnail.png)

**A free Adobe After Effects script that collects every editable part of a ready-made template into one clean, dockable panel.**

Media placeholders, texts, colors and controls are all in one place, so you don't have to dig through nested comps. Click an item and its composition opens in the Viewer.

🌐 More free scripts: **[scriptdigger.github.io](https://scriptdigger.github.io)**
▶️ Video tutorial: **[youtube.com/@bluepixelbox](https://www.youtube.com/@bluepixelbox)**

---

## Features

- **4 tabs:** Medias, Texts, Colors and Controls
- **Rig-safe:** layers and controllers driven by expressions are never listed, so you can't break the template's rig
- **Auto-open:** selecting or changing an item opens its comp in the Viewer
- **Edit order:** comps and text layers are sorted by the number in their name (`Edit 01`, `Edit 02`, `Edit 03`, …)
- **Cover scaling:** imported media fills the comp, keeps its aspect ratio and is centered
- **Batch media:** fill every matched comp in order from a multi-file selection, with optional repeat
- **Multi Text Changer:** one line = one text layer
- **Undoable:** every change is a single undo step (`Ctrl/Cmd + Z`)
- Works as a **dockable panel** or a **floating window** (limited to half the screen size)

## Installation

1. Download `Template-Swift-Edit.jsx` from [scriptdigger.github.io](https://scriptdigger.github.io) or from this repository's **Releases**.
2. Copy it into the After Effects **ScriptUI Panels** folder:
   - **Windows:** `C:\Program Files\Adobe\Adobe After Effects <version>\Support Files\Scripts\ScriptUI Panels\`
   - **macOS:** `/Applications/Adobe After Effects <version>/Scripts/ScriptUI Panels/`
3. Restart After Effects and open it from **Window → Template-Swift-Edit.jsx**.

You can also run it once from **File → Scripts → Run Script File…** without installing it.

> To use the **!** (website) button, enable **Preferences → Scripting & Expressions → Allow Scripts to Write Files and Access Network**.

## How to use

### Medias
1. Type search terms separated by commas. The default is `edit media`. Case, spaces, `_`, `-` and `.` are ignored, so `Edit_Media_01` and `EDIT MEDIA v2` both match.
2. Click **Find Comps**. Matches are listed in edit order.
3. Select a comp and click **Import to Selected**. The file replaces all layers in that comp and is cover-scaled.
4. Or click **Multi-Select Media** to fill every listed comp in order. Tick **Repeat if fewer files?** to loop your files when there are fewer files than comps.

### Texts
- Click a text layer and type in the edit box. The layer updates live, and leaving the box commits the change.
- **Filter** (optional): limit the list to comp or layer names that match, for example `edit text`.
- **Multi Text Changer:** click **Load Current**, edit the lines (one line per layer, in list order), then click **Apply Lines**.
  - Layers without a line are set to empty (`""`).
  - If you write more lines than there are layers, an alert tells you how many more text layers you need.

### Colors
- Select a **Color Control** and click **Pick Color**, or click the swatch. The swatch and HEX value update instantly.

### Controls
- Select a **Slider**, **Angle**, **Checkbox** or **Point** control, enter a value and press **Enter**.

## Tips

- Number your placeholders (`Edit Media 01`, `Edit Media 02`, …) to control the fill order.
- Click **Scan / Refresh Project** after adding or removing layers or comps.
- Importing media **replaces all layers** inside the target comp. Use placeholder comps that hold only the media.
- Text styling follows the first character of each text layer.

## Requirements

- Adobe After Effects CC or later (Windows / macOS)

## Links

- 🌐 Website: [scriptdigger.github.io](https://scriptdigger.github.io)
- ▶️ YouTube: [@bluepixelbox](https://www.youtube.com/@bluepixelbox)

---

Made with ❤️ by **ScriptDigger** · Free to use. If it helps you, give the repo a ⭐
