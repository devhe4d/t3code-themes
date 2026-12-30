# T3 Code Themes

[Browse the gallery](https://devhe4d.github.io/t3code-themes/) · [Download all 17 themes](https://devhe4d.github.io/t3code-themes/t3code-themes.zip) · [Browse JSON configs](docs/themes/)

17 independent themes for T3 Code desktop and web. Each JSON file contains both light and dark modes. Change modes in **Settings → Appearance**.

### Install one or all

- **From the gallery** — Select a theme and choose **Install theme**, or choose **Install all 17**. In a supported desktop browser, select the T3 Code themes folder and allow writing. The gallery remembers the folder for the current page session. Existing filenames are skipped.
- **From a file** — Download one JSON or unzip the collection. Open **Settings → Appearance → Add a theme** in T3 Code. Drop one or more JSON files into the import area. You can also copy a single theme as JSON and paste it into the dialog. Use the importer for updates or custom locations.
- **From Terminal** — Open the install dialog and copy the macOS / Linux command. It fetches a ZIP with curl and uses unzip to extract only the chosen files. No downloaded script runs.

The default local folder is `~/.t3/userdata/themes`. On macOS press **⌘⇧G** in the picker to enter the path. If the themes folder does not exist, select its `userdata` parent. T3’s [environment theme loader](https://github.com/pingdotgg/t3code/blob/main/apps/server/src/environmentTheme.ts) reads up to 32 theme files. If you already have many themes, use the importer instead. For remote T3 environments, run the command on the host or use the in-app importer.

Select a theme in Appearance after installation. To remove an imported theme use T3's theme controls. For folder installs, switch away first and remove only the JSON files you added. These themes do not change your sidebar layout or current selection when installed through the folder picker.

### Collection

The first ten follow [Dotfyle’s trending Neovim colorschemes](https://dotfyle.com/neovim/colorscheme/trending) as viewed on December 30, 2026. Rankings change. These are independent adaptations. The chat palette, terminal, controls and interaction states use T3's color roles. The preview illustrates those roles and does not replicate the full app or its syntax engine.

| Theme | Dark | Light | Palette source |
| --- | --- | --- | --- |
| [Catppuccin](https://devhe4d.github.io/t3code-themes/#catppuccin) | Mocha | Latte | [catppuccin/nvim](https://github.com/catppuccin/nvim/tree/edefef779ab08ce1a4a404713e3012b0d202bd35) · [license](licenses/catppuccin.txt) |
| [Tokyo Night](https://devhe4d.github.io/t3code-themes/#tokyo-night) | Night | Day | [folke/tokyonight.nvim](https://github.com/folke/tokyonight.nvim/tree/cdc07ac78467a233fd62c493de29a17e0cf2b2b6) · [license](licenses/tokyo-night.txt) |
| [Kanagawa](https://devhe4d.github.io/t3code-themes/#kanagawa) | Wave | Lotus | [rebelot/kanagawa.nvim](https://github.com/rebelot/kanagawa.nvim/tree/bb85e4bfc8d89b0e62c8fa53ccdd13d12e2f77b3) · [license](licenses/kanagawa.txt) |
| [Rosé Pine](https://devhe4d.github.io/t3code-themes/#rose-pine) | Main | Dawn | [rose-pine/neovim](https://github.com/rose-pine/neovim/tree/ff483051a47e27d84bdef47703538df1ed9f4a47) · [license](licenses/rose-pine.txt) |
| [Nightfox](https://devhe4d.github.io/t3code-themes/#nightfox) | Nightfox | Dayfox | [EdenEast/nightfox.nvim](https://github.com/EdenEast/nightfox.nvim/tree/4dacd3f0185a2227bdf3b6c0975a8f0bf87cac9a) · [license](licenses/nightfox.txt) |
| [One Dark](https://devhe4d.github.io/t3code-themes/#one-dark) | Dark | Light | [navarasu/onedark.nvim](https://github.com/navarasu/onedark.nvim/tree/b011f0eb58f2ffb2d84dc10017e28f3adf6db5a3) · [license](licenses/one-dark.txt) |
| [Gruvbox Material](https://devhe4d.github.io/t3code-themes/#gruvbox-material) | Medium dark | Medium light | [sainnhe/gruvbox-material](https://github.com/sainnhe/gruvbox-material/tree/831b471aa32642bbe0ee746bb972759176ef9383) · [license](licenses/gruvbox-material.txt) |
| [GitHub](https://devhe4d.github.io/t3code-themes/#github) | Dark Default | Light Default | [projekt0n/github-nvim-theme](https://github.com/projekt0n/github-nvim-theme/tree/c106c9472154d6b2c74b74565616b877ae8ed31d) · [license](licenses/github.txt) |
| [Everforest](https://devhe4d.github.io/t3code-themes/#everforest) | Medium dark | Medium light | [sainnhe/everforest](https://github.com/sainnhe/everforest/tree/755cfac99d7390ca5c23de120a5145267e73f496) · [license](licenses/everforest.txt) |
| [Cyberdream](https://devhe4d.github.io/t3code-themes/#cyberdream) | Default | Light | [scottmckendry/cyberdream.nvim](https://github.com/scottmckendry/cyberdream.nvim/tree/70626af44ea8bca570851411f812a3fbda0855cd) · [license](licenses/cyberdream.txt) |
| [Ayu](https://devhe4d.github.io/t3code-themes/#ayu) | Dark | Light | [Shatur/neovim-ayu](https://github.com/Shatur/neovim-ayu/tree/e5a9f0fa2918d6b5f57c21b3ac014314ee5e41c8) · [license](licenses/ayu.txt) |
| [Apple Glass](https://devhe4d.github.io/t3code-themes/#apple-glass) | Dark | Light | Original |
| [Carbon](https://devhe4d.github.io/t3code-themes/#carbon) | Dark | Light | Original |
| [Fired Clay](https://devhe4d.github.io/t3code-themes/#fired-clay) | Dark | Light | Original |
| [Lichen](https://devhe4d.github.io/t3code-themes/#lichen) | Dark | Light | Original |
| [Neon Plum](https://devhe4d.github.io/t3code-themes/#neon-plum) | Dark | Light | Original |
| [Tideline](https://devhe4d.github.io/t3code-themes/#tideline) | Dark | Light | Original |

Apple Glass uses neutral translucent CSS, with an opaque fallback for reduced transparency. It approximates glass within T3 Code. Built-in status colors and app icons may still use color.

### Validate and package

Use Node.js 22+, zip and unzip. Edit the JSON in [docs/themes](docs/themes) and keep [the catalog](docs/catalog.json) in sync. Run `node check.mjs --pack` to validate all 61 color roles in each mode, check contrast pairs and rebuild the ZIP. Run `node check.mjs` to check the existing archive byte for byte. GitHub Pages serves the docs directory directly.

Palette credits and license notices are linked above. No Neovim plugin code is required. This project is independent of T3 Code, Dotfyle and the upstream theme authors.
