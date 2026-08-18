## projects
- add project: https://github.com/HarbhajanKhanna797/Baymax-prototype (README fetched — soft-bodied
  voice-activated healthcare companion robot: Arduino + Raspberry Pi + OpenCV + Gemini AI, voice
  interaction, face detection, LiDAR obstacle avoidance, temperature sensing, scissor-lift folding
  torso)
- also pull in the following projects from the resume's Projects section and add them (with resume
  bullet points folded into short descriptions):
  - **LED CUBE** (Project Lead, Feb:'25–Mar'25) — 12×12×12 LED cube, Arduino + LED drivers + shift
    registers, shown at IISc Open Day
  - **Ensemble Methods** (Switch Team Lead / Random Forest Research Lead, Mar'26–Apr'26) — Noisy
    Random Forest, controlled-randomness feature selection, Breiman strength–correlation metric
    fix — **this appears to be the same work as the existing `Ensemble-Methods` GitHub repo already
    on the site**, just described in far more depth in the resume — see question below on whether to
    merge or keep separate
  - (AlgoLens is already on the site from its own README)

## resume section
- remove the standalone Resume section/page from the single-page flow.
- restructure the site into multiple pages (Home, Projects, Activities, etc.) instead of one long
  scrolling page — taking layout/spacing *inspiration* from https://mrigank.in/'s front page (not
  copying its content, text, or exact design — per your instruction, this is inspiration only for
  how whitespace and structure are used).
- "View Resume" becomes a nav link/button that opens `resume.pdf` in a new browser tab (not embedded
  inline anymore).

## about me / background
- background image `backdrop.webp` (glowing orange neurons on a dark blue-grey background) — this
  actually matches the existing animated neural-network canvas concept well, so the plan is to
  restyle the canvas animation (organic branching neuron shapes + warm orange glow on a cool
  dark-blue base, closer to this reference image) rather than replace it with a static photo, so the
  site keeps its motion. See question below if a static image is actually what you want instead.
- profile picture and About Me text go side by side (image left, text right, or a similar split
  layout) instead of stacked.
- image should be shown in full (not cropped) — will size/frame it with `object-fit: contain` rather
  than `cover`.

## new sections
- **Previous Work** section — internships from the resume, with descriptions:
  - **GTS Infosoft LLP** — Summer Intern, May'25–Jul'25 (computer-vision dartboard calibration model,
    data-labeling pipeline, IoT telemetry GPS-cleaning pipeline, movement-activity classifier)
  - **Emergence AI** — Research Intern, May'26–Jul'26 (Lean-based EDSL for embedded controller
    verification, stream-based formal specs, AST-centric compiler pipeline)
- **Late-night thoughts** section — a place for raw/impulsive thoughts, needs a fancy name and a way
  to actually add entries over time (see questions below).

---

## Open questions

1. **Ensemble Methods — merge or duplicate?** The resume describes a much deeper "Ensemble Methods"
   research project than the current `Ensemble-Methods` GitHub repo card (which currently just says
   "A project exploring ensemble learning methods"). Should I **replace** that card's description
   with the fuller resume version, or keep the GitHub-repo card as is and add this as a **separate**
   project entry?

   ans: both are same. enhance the description but dont make duplicate

2. **LED CUBE repo link** — is there a GitHub repo/link for the LED Cube project, or should it be
   listed without a link (just description + IISc Open Day mention)?

   ans: for now dont add link. ill make a repo when i get time and ill get back to you but for now no link


3. **Site pages** — which exact pages do you want? My best guess: `Home` (hero/intro + nav),
   `About`, `Activities` (current courses), `Projects`, `Previous Work` (internships), `Thoughts`,
   and `Contact` (or Contact folded into the Home/footer). Confirm or adjust this list.

   ans: contact should be with about or home page, all other names are good but instead of thoughts it should be named "The Midnight Archive". keep in mind they all should be different redirects and not folded below each other. home and about me can be folded but rest sould be different pages. if make it is not possible then only resort to keep all in one page


4. **Background** — confirmed OK to keep it as an animated canvas restyled to resemble
   `backdrop.webp` (motion preserved), or do you actually want the static photo itself used as the
   page background (no animation)?

   ans: i want the background to look like the picture i added but it should have motion of "pulses" going from one neuron to other. the point is to keepo it animated like this

5. **Thoughts section — name** — want me to propose a name (e.g. "3 AM Thoughts", "Shower Thoughts",
   "The Static"), or do you already have one in mind?

   ans: The Midnight Archive

6. **Thoughts section — how do entries get added?** The site is a static GitHub Pages build with no
   backend/database. Options:
   - a) You edit a data file (like `courses.ts`/`projects.ts`) and redeploy whenever you want to add
     a thought — simplest, consistent with "manual updates" from SPEC.md.
   - b) A lightweight setup where you can add entries without touching code (e.g. a markdown file per
     thought, or a small headless CMS) — more setup work now for less friction later.
   Which do you want?

   ans: do B only if anyone can stiill visit webpage without downloading any file directly from github

7. **Multi-page navigation** — OK to add `react-router` (client-side routing) for this, and are you
   fine with it still deploying as a single GitHub Pages site (all pages under one repo/URL), just
   with distinct routes/URLs per section?

   ans: decide yourself

8. at the end of each page, instead of "built by prince soni adaniya", select some random quotes from 48 laws of power book and put them there. if they can cirulate randomly then even better if thats not possible then just select randomly and put them there
9. instead of black, use light red and light blue-cyan colouring and the orange you used for neurons, make it brighter.
10. make the colour of the pulse as magenta and make thew orange neurons a little bigger
11. make the about box bigger so it stretch more left and right and crop my profile 14 percent from both top and bottom. 
12. make the font of laws a listtle big and increase opacity.
13. if possible, to each entry in midnight archive, add a comment section or option to like and
14. make the red brighter aand lighter and same for the dark blue area.
15. in the midnight archive section, make the boxes bigger and make the background of this section more chaotic like diferent coloured neurons and signals. some bursting with glitter and some appearing out of nowhere like complete chaos. this section depicts my chaotic brain. change the first entry to something chaotic like htis too