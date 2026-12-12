# Script Digger - Jekyll site

GitHub Pages ready (uses only plugins GitHub supports: `jekyll-seo-tag`, `jekyll-sitemap`).

## Run locally
```bash
bundle install
bundle exec jekyll serve      # http://localhost:4000
```
Open it through `http://localhost`, never as a `file://` page - YouTube refuses to play embedded videos without a real origin (that is one cause of **Error 153**).

## Deploy
Repo **Settings > Pages > Deploy from a branch > main / (root)**. Replace the old files with this folder's contents and push.

## Structure
| Path | What it is |
|---|---|
| `_config.yml` | Site title, description, URL, SEO plugin settings, collections |
| `_layouts/` | `default`, `home`, `listing`, `script` (script page), `tutorial` |
| `_includes/` | `head` (SEO + referrer), `header`, `footer`, `card`, `section-cards`, `video-embed`, `schema` (JSON-LD), breadcrumbs |
| `_data/sections.yml` | The home page tabs (Products / Free Tools / Tutorials) |
| `_data/external.yml` | Cards that live on another page (DJ Subtitle, Free Screen Visuals) |
| `_data/help.yml`, `navigation.yml` | Help section links, header menu |
| `_scripts/*.md` | One file per free script -> page at `/scripts/<name>/` |
| `_tutorials/*.md` | One file per tutorial -> page at `/tutorials/<name>/` |
| `assets/css/` | `base`, `layout`, `cards`, `player`, `pages` |
| `assets/js/` | `player.js` (video modal + inline player), `catalog.js` (tabs + search) |
| `assets/products/` | Your `.jsx` files, images and `.mp4` (unchanged paths, so old download links keep working) |

## Add a new free script
1. Put `My-Script.jsx` and `My-Script.jpg` (16:9) in `assets/products/My-Script/`.
2. Copy any file in `_scripts/`, rename it `my-script.md`, edit the front matter. Done - the card, page, sitemap entry and structured data are created automatically.

## Videos
Put **one** of these in the front matter of a script, tutorial or `_data/external.yml` item:
```yaml
youtube: 7c7NmvvK9KM            # just the 11-character id (from youtu.be/<id>, watch?v=<id> or /shorts/<id>)
youtube_short: true             # only for YouTube Shorts (vertical player)
video_file: /assets/products/My-Script/demo.mp4   # a file stored in this repo
```
GitHub rejects single files over 100 MB; keep `.mp4` files well below that. (The two existing videos, Ease-Applyer.mp4 and Text-Replacer.mp4, are not in the zip - keep your originals in place.)

### What fixed YouTube "Error 153"
The player says "configuration error" when YouTube cannot tell which page embeds it. The site now:
1. sets `<meta name="referrer" content="strict-origin-when-cross-origin">` on every page,
2. creates the iframe with `referrerpolicy="strict-origin-when-cross-origin"`,
3. adds `?origin=<your site>&enablejsapi=1` to the embed URL,
4. listens for the player's error message and shows a **Watch on YouTube** button instead of a dead player,
5. always shows a plain "Watch on YouTube" link.

If Error 153 still appears for one specific video, open that video in YouTube Studio > Content > the video > **Show more > Allow embedding** and enable it. The owner of the video must allow embedding.

## SEO included
Per-page `<title>`, meta description, canonical URL, Open Graph + Twitter cards (jekyll-seo-tag), Google verification tag, `sitemap.xml` (jekyll-sitemap), `robots.txt`, `404.html`, JSON-LD (WebSite, Organization, ItemList, SoftwareApplication, VideoObject, BreadcrumbList, Article), server-rendered cards (no JS needed for crawlers), single `<h1>` per page, descriptive image `alt` text, lazy-loaded images and click-to-load video players for speed.
After deploying, submit `https://scriptdigger.github.io/sitemap.xml` in Google Search Console.

## Things to check
- `date:` values in `_scripts` / `_tutorials` are placeholders used for structured data - set the real publish dates.
- DJ Subtitle and Free Screen Visuals pages (`/DJ-Subtitle/`, `/Free-Screen-Visuals/`) were not in the repo, so they stay as external links.
