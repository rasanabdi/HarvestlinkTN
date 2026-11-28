# HarvestLink Tennessee – Website Notes
INFS 2400 International Website Project | Rasan Abdlrahman & Erenee Makram | UN SDG 2 (Zero Hunger), Target 2.1

## Quick start
Open `index.html` in a browser (internet needed for Bootstrap, Bootstrap Icons, and Google Fonts via CDN). See below for VS Code, localhost, and GitHub.


## Edit in VS Code
1. Unzip, then in VS Code choose **File > Open Folder** and select `harvestlink-tennessee`.
2. Accept the prompt to install recommended extensions (**Live Server**, **Prettier**).

## Test on localhost
**Option A – Live Server (easiest):** open `index.html`, then click **Go Live** (bottom-right) or right-click > *Open with Live Server*. The site opens at `http://127.0.0.1:5500` and reloads when you save.

**Option B – Python (no extension):** in the VS Code terminal (Ctrl+`), run `python -m http.server 8000` (use `python3` on Mac/Linux), then visit `http://localhost:8000`. Stop with Ctrl+C.

Test mobile: open browser DevTools (F12), click the device toolbar, and try 360px, 768px, and 1200px wide.

## Commit to GitHub
One-time setup (check with `git --version`; install from git-scm.com if needed):
```
git config --global user.name "Your Name"
git config --global user.email "you@example.com"
```
1. On github.com click **New repository**, name it `harvestlink-tennessee`, leave it empty (no README), and create it.
2. In the VS Code terminal, inside the project folder:
```
git init
git add .
git commit -m "Initial commit: HarvestLink Tennessee website"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/harvestlink-tennessee.git
git push -u origin main
```
3. Later changes: `git add .` then `git commit -m "Describe change"` then `git push` (or use the VS Code **Source Control** panel).

## Working as a team
Add Erenee under repo **Settings > Collaborators**. She runs `git clone <repo-url>`, and both use `git pull` before starting work and `git push` after. Edit different pages to avoid merge conflicts.

## Publish (optional)
Repo **Settings > Pages > Deploy from a branch > main / root**. Your site appears at `https://YOUR-USERNAME.github.io/harvestlink-tennessee/` after a minute or two.

## Files
| File | Purpose |
|---|---|
| index.html | Home: hero ZIP search, three action cards, how it works |
| find-food.html | Pantry finder (innovative component), "what to bring" |
| snap-help.html | Plain-language SNAP and benefits help |
| give-produce.html | Surplus produce offer form (demo) |
| volunteer.html | Volunteer sign-up form (demo) |
| about.html | Mission, FAQ accordion, accessibility, team |
| css/style.css | Palette (#1F4D47, #F26522, #C2410C, #FFFAF5, #2B2B2B), fonts, components |
| js/main.js | Language switcher, pantry finder, form validation |
| images/ | The nine inspiration photos (compressed), used across pages |

## Innovative component (be ready to explain)
1. **Live-filtering pantry finder** – vanilla JavaScript filters an array by ZIP, language, and day as the user types. Why: Maria and Dale need an answer in one step, with no account.
2. **EN/ES language switcher** – elements carry a `data-es` attribute; JS swaps the text and remembers the choice. Why: serves Spanish-speaking families (Maria).

## Instructor grading checklist
- [ ] Matches the proposal (pages, personas' needs, palette, fonts)
- [ ] 6+ HTML pages (6 included)
- [ ] HTML, CSS, and Bootstrap used effectively
- [ ] Works on mobile and desktop (test at 360px, 768px, 1200px)
- [ ] Same Bootstrap navigation on every page

## Testing to do before submitting
W3C HTML and CSS validators; WAVE accessibility check; keyboard-only navigation; Chrome, Edge, Firefox, Safari; phone test; test every link and both forms.

## Known limitations / honest notes
- Find Food shows a live Google Maps search plus regional food banks (Second Harvest Middle TN details verified; others link to their websites).
- Forms validate, then open an email draft to the team address; no server stores data.
- Photos are the nine design-inspiration images from the proposal, stored in images/. Add credits for their original sources.
- Spanish text should be reviewed by a fluent speaker.
- No photos are included yet; add your inspiration images.

## Sources
Bootstrap 5.3.3, Bootstrap Icons 1.11.3, Google Fonts (Merriweather, Nunito Sans), UN SDGs (sdgs.un.org/goals), Tennessee DHS (onedhs.tn.gov), Feeding America, Second Harvest Food Bank of Middle Tennessee.
