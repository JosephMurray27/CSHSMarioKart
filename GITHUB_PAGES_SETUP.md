# Hosting CSHS Cougars MK8DX Pit Wall on GitHub Pages

This project uses 100% relative paths (`./`) and static HTML/CSS/JS files, so it deploys straight to GitHub Pages with **zero build steps** and contains **no personal names** in any file or URL.

---

## Option 1: Free Short URL Without Your Personal Name (`https://cshsmk.github.io`)

If you host on your personal GitHub account, GitHub puts your username in the URL (`<username>.github.io/...`). To keep your personal name completely out of the link and make it short for students:

1. Sign in to GitHub and click **`+`** (top right) → **New organization** → choose the **Free** plan.
2. Name the organization **`cshsmk`** (or **`cshs-mk`** / **`cshsesports`**).
3. Inside that organization, create a **Public** repository named **`cshsmk.github.io`** (must match `<org-name>.github.io`!).
4. Upload all files from this folder (`index.html`, `404.html`, `.nojekyll`, `manifest.webmanifest`, `css/`, `js/`). *(Do not upload `CNAME.example` as `CNAME` unless using Option 2 below).*
5. Go to **Repository Settings → Pages → Source: Deploy from a branch → `main` / `/ (root)` → Save**.
6. Within ~60 seconds, your live, clean, student-friendly link is:
   **`https://cshsmk.github.io`**

---

## Option 2: Custom Domain (`https://CSHSMarioKartSkills.com`)

To give students a custom `.com` domain like **`CSHSMarioKartSkills.com`** (or a shorter one like `CSHSMK.com`):

1. Register `cshsmariokartskills.com` at a registrar (e.g., Cloudflare Registrar, Porkbun, or Namecheap).
2. Rename `CNAME.example` in this repo to **`CNAME`** (with `cshsmariokartskills.com` inside it) and push/upload to GitHub.
3. In GitHub **Repository Settings → Pages → Custom domain**, enter **`cshsmariokartskills.com`**, click **Save**, and check **Enforce HTTPS**.
4. At your domain registrar's DNS settings, add GitHub Pages' 4 apex `A` records (`@`):
   - `185.199.108.153`
   - `185.199.109.153`
   - `185.199.110.153`
   - `185.199.111.153`
   And one `CNAME` record for `www` pointing to `cshsmk.github.io`.

---

## Sharing With Students on Phones
Once live, students can open the link in **Safari (iOS)** or **Chrome (Android)** and tap **Share → Add to Home Screen** (or **Install App**) so it behaves like a dedicated app on their phones during matches.
