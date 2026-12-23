# Guidelines for AI agents

Static site for J.A.S. Interactive on GitHub Pages. Plain HTML, CSS and JS, no build step.

- Every page exists twice: English at the root, Czech under `cs/`. Change both.
- CSS and JS files carry a number (`site-18.css`). When you change one, save it under the next number and update every page that loads it, so browsers don't keep the old copy.

## Publishing a MintOS ISO

ISO files never go into this repository: GitHub rejects files over 100 MB.

1. Build the ISO in the MintOS project, not here.
2. Name it `mintos27-<version>-<YYYY.MM.DD>-x86_64.iso`, for example `mintos27-27.0.0-dev-2026.12.22-x86_64.iso`. Any other name is skipped.
3. Upload it to the shared [MintOS folder on Google Drive](https://drive.google.com/drive/folders/1IZoc1tkIxu3wVxQ9drnk0rgmND2JTFBf). For a second build on the same day, upload a new file with the same name; don't replace the old one through "Manage versions".
4. Wait. mintos.lowtech.cz checks the folder every 15 minutes, downloads new files, checks them, computes the SHA-256 and updates `builds.json`. The download pages here read that file.

Uploading from a script needs [rclone](https://rclone.org/drive/) with a Google Drive remote that the owner has set up once (called `gdrive` here):

```sh
rclone copy mintos27-*.iso gdrive: --drive-root-folder-id 1IZoc1tkIxu3wVxQ9drnk0rgmND2JTFBf
```

`rclone copy` updates a file that has the same name, so use the Drive website for a second build on the same day.

If the remote is missing, ask the owner to set it up. Never commit its configuration or tokens.

To confirm a release, wait for the download to finish and check that `latest.file` and `latest.sha256` match your ISO:

```sh
curl -s https://mintos.lowtech.cz/builds.json
sha256sum mintos27-*.iso
```

Only the five newest builds stay on the server.

## Download pages

`mintos27/download/index.html` and `cs/mintos27/download/index.html` describe one release by hand: its name, date, size, checksum, warnings and known problems. `js/download-1.js` adds the Google Drive link from `builds.json`. If a newer build is out, it also points the button at it and changes the version, file and checksum.

The warnings and known problems don't change by themselves. After a release, update them in both languages, together with the values in the elements whose `id` starts with `iso-`. Copy the link and the SHA-256 from `builds.json`, and only once the new build is listed there.
