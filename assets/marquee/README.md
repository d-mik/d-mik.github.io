# Marquee strip

Only this folder feeds the strip on the first screen of the site; no other image of the repository is used. Every image in it runs in the strip. Nothing else to edit:
add, remove or rename a file, commit, and the strip follows after the next publish (1-2 minutes).

- Formats: WebP (best), JPG, PNG, AVIF, GIF.
- Order: by file name. Number them to control it: `01-booth.webp`, `02-packaging.webp`, ...
- Size: about 720 px tall is enough (the strip is at most 240 px high, phones are 3x). Keep each file
  under ~150 KB. Any width works: tiles take the image's own proportion between 3:4 and 2:1.
- The file name (without number and extension) becomes the image's text for screen readers:
  `02-packaging-redesign.webp` reads as "packaging redesign".
- While the folder holds no image, the strip shows coloured placeholder tiles.
