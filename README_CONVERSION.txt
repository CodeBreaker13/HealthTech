Converted project created from /mnt/data/proteen-react-tail-forge-main .zip

What I did (best-effort):
- Renamed and converted .tsx/.ts files to .jsx/.js and removed TypeScript annotations using heuristic regexes.
- Added Tailwind config (tailwind.config.cjs), postcss.config.cjs and src/index.css with Tailwind directives.
- Preserved folder structure and other files.
- Updated package.json scripts to use vite dev/build/preview and added tailwind/postcss/autoprefixer devDependencies entries (you still need to run npm/yarn to install).

Important notes:
- This is an automated, best-effort conversion. Manual fixes are VERY likely required:
  - Complex TypeScript typings, generics, and some syntax may remain or be broken.
  - Please run the project locally, install dependencies and fix any compilation/runtime errors.
  - Search for leftover TypeScript artifacts like 'interface', 'type', or unused imports.

How to use:
1. Move to the project root (where package.json is): e.g. cd /mnt/data/proteen_converted/converted/proteen-react-tail-forge-main
2. Install dependencies: npm install
3. Install Tailwind and dev deps if not installed: npm install -D tailwindcss postcss autoprefixer
4. Start dev server: npm run dev

Files created:
- /mnt/data/proteen_converted/converted/proteen-react-tail-forge-main/tailwind.config.cjs
- /mnt/data/proteen_converted/converted/proteen-react-tail-forge-main/postcss.config.cjs
- /mnt/data/proteen_converted/converted/proteen-react-tail-forge-main/src/index.css
- README_CONVERSION.txt

Location of converted project: /mnt/data/proteen_converted/converted
Converted zip: /mnt/data/proteen-react-tailwind-converted.zip