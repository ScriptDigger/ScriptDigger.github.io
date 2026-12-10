# Text Replacer for Adobe After Effects

**Find Once. Replace Everywhere.**

Text Replacer is a lightweight After Effects script that helps you quickly find and replace text across your compositions and projects.

Instead of manually editing dozens or hundreds of text layers, simply enter your search text, provide the replacement, and choose where you want to apply the changes.

## Features

- **Replace in Selected Text Layers**  
  Replace text in selected text layers inside the active composition.

- **Replace All Texts in Selected Comps**  
  Find and replace text in every text layer inside selected compositions in the Project panel.

- **Replace Text Layers in Entire Project**  
  Search and replace text throughout all compositions in your current After Effects project.

- **Multiple Occurrences**  
  Replace all matching occurrences within each text document.

- **Keyframed Text Support**  
  Supports text documents with Source Text keyframes.

- **Undo Support**  
  All replacement operations are grouped into a single undo action.

## How to Install

1. Download `Text-Replacer.jsx` from this repository.
2. Open Adobe After Effects.
3. Go to **File → Scripts → Run Script File**.
4. Select `Text-Replacer.jsx`.
5. The Text Replacer panel will open.

### Optional: Install as a Dockable Panel

1. Copy the JSX file into the After Effects `Scripts/ScriptUI Panels` folder.
2. Restart After Effects.
3. Open it from **Window → Text-Replacer.jsx**.
4. Dock the panel anywhere in your workspace.

## How to Use

### Step 1 — Find What
Enter the text you want to search for.

### Step 2 — Replace With
Enter the new text that should replace the original text.

### Step 3 — Choose a Replacement Mode

| Mode | Description |
|---|---|
| Selected Text Layers | Replaces text in selected text layers in the active composition. |
| Selected Comps | Replaces text in all text layers inside selected compositions. |
| Entire Project | Replaces text in all compositions in the current project. |

### Example

Find what:

`The text you want to change`

Replace with:

`Your text`

The script will automatically replace every matching occurrence within the selected scope.

## Important Notes

- Text matching is case-sensitive.
- All matching occurrences are replaced.
- Text Source expressions are skipped to avoid overwriting expression-driven content.
- Keyframed Source Text is supported.
- Text formatting and character styling are preserved where supported by After Effects.
- All changes can be undone using Ctrl+Z (Windows) or Cmd+Z (macOS).

**Tip:** Save a backup of your project before performing replacements across the entire project.

## Compatibility

- Adobe After Effects
- ExtendScript / JSX
- Windows and macOS

## About ScriptDigger

ScriptDigger creates practical tools and scripts designed to improve creative workflows and eliminate repetitive tasks in Adobe After Effects.

Website: https://ScriptDigger.github.io

---

**Spend less time editing. Spend more time creating.**