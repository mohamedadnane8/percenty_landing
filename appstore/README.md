# Percenty App Store screenshots

Made with [Koubou](https://github.com/bitomule/Koubou) (`uv tool install koubou`, command `kou`).

| Folder | What it is |
|---|---|
| `raw/` | The six app screens, each with a clean 9:41 status bar. Replace one of these to retake a screen. |
| `templates/` | The layout (`shot.html`, `shot.css`) and the Nunito font the site uses. |
| `koubou-6.9.yaml` | Captions and screens for the 6.9" size (1320 x 2868). Edit the words here. |
| `koubou-6.3.yaml` | The same six at the required 6.3" size (1206 x 2622). Keep the words in sync with the 6.9" file. |
| `tools/clean_status.py` | Rebuilds `raw/` from the phone screenshots in Downloads. Not needed if you retake in the Simulator with a clean status bar. |
| `output/` | The finished PNGs to upload to App Store Connect. |

Regenerate after any change:

```bash
kou generate koubou-6.9.yaml
kou generate koubou-6.3.yaml
```

Upload both folders under iPhone in App Store Connect. The app is iPhone-only and light-mode only, so no iPad or dark screenshots are needed.
