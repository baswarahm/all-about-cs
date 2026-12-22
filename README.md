# CS Courses: Year 1 Semester 1

> Live on https://cs2627.dev/

One website with revision material for every course this semester. Made by [@baswara.hm](https://www.instagram.com/baswara.hm/).

| Course | Folder |
|---|---|
| CCA102 / CST131 Computer Organisation | [`computer-organisation/`](computer-organisation/) |
| CKC111 Discrete Structures | [`discrete-structures/`](discrete-structures/) |
| CCA101 / CPT111 Principles of Programming | [`principles-of-programming/`](principles-of-programming/) |

`index.html` at the root is the CS Courses home page that links to all three.

Each course navbar shows when it was last updated (Malaysia time) and a one-sentence note. To change it, edit that course's `at` and `text` in [`updates.js`](updates.js).

It is a static site (plain HTML, CSS and JavaScript, no build step).

## Screenshots
The main page:  
<img width="480" height="250" alt="Main page" src="https://github.com/user-attachments/assets/5432c925-c3c3-4ee1-8b8f-5611548e6409" />

CKC111:  
<img width="480" height="250" alt="CKC111 page" src="https://github.com/user-attachments/assets/39f1041f-cdb8-4576-9430-d8db6b30e23e" />

CCA101:  
<img width="480" height="250" alt="CCA101 page" src="https://github.com/user-attachments/assets/345f247f-2b22-48b4-9979-caf77eb4707b" />

CCA102:  
<img width="480" height="250" alt="CCA102 page" src="https://github.com/user-attachments/assets/5b6b4708-f419-4dce-b168-56df397c64a3" />

## Lecturer material stays private

Each course has a `private/` folder with the lecturer's slides, tutorials and labs. `.gitignore` keeps every `private/` folder off GitHub, so the files are only on the owner's computer. On the website, links to these files show a short message instead.

## Run it locally

```bash
python -m http.server 8130
```

Then open http://localhost:8130.

## Publish on GitHub Pages

Repository **Settings → Pages**: Source = *Deploy from a branch*, Branch = `main`, folder `/ (root)`.
The site appears at `https://<username>.github.io/<repo>/`.

## How the site is published

- The site is built from `site/` (Astro). It reads the course data in `principles-of-programming/`, `computer-organisation/`, `discrete-structures/` and `shared/`.
- Every push to `main` runs `.github/workflows/deploy.yml`: check, build, publish. The new site is at `/`, the old site is kept at `/old/`.
- Work on it: `cd site`, `npm install`, `npm run dev`.
- Go back to the old site: Settings > Pages > Source > "Deploy from a branch" (`main`, `/ (root)`).
