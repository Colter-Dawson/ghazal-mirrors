# Ghazal Mirrors — Build Brief for Claude Code

*Comparative Literature final project by Colter Dawson (BYU). Read this whole file before writing any code.*

---

## 0. TL;DR

Build a **public static website** that Colter's teacher can open from a link (no login) to view and grade the project.

- **Home page:** one block (card) per literary character, each showing an **outline drawing** of that character.
- **Click a character:** opens that character's page with their **ghazal about themselves**.
- **Sidebar on each character page:** lists the *other* characters. Clicking one **swaps the ghazal to that character's point of view** of the original character. The POV version keeps the original poem's structure and changes the **descriptive words** to match what that viewer would think.
- Changed words are **highlighted**, and each change has a short **research note** explaining why that viewer would see it that way.

---

## 1. Concept and thesis

The project merges Colter's world (software) with the world of literature. Each character tells their own story as a ghazal. Switching POV shows how a different character, from a different time, place and value system, would describe the same person and the same events.

**Why it matters (put this on an About page):**
- Shows how each character **sees themselves** within the events of their own book.
- Shows that **values change across time and place**. A Greek hero, a Viking warrior, a Spanish conquistador and a 19th-century Swedish writer judge courage, revenge, home and mercy differently.
- Offers **many angles on one story**. Each perspective shows what the *viewer* values; no single version gets the final word.
- The viewers never met each other (Cabeza de Vaca could not have known Thorfinn). Each POV judges the subject **by the viewer's values**, not by anything the viewer witnessed. State this framing on the site.

---

## 2. Characters

| id | Character | Source | Era / culture | Self-POV ghazal |
|---|---|---|---|---|
| `odysseus` | Odysseus | Homer, *The Odyssey* | Ancient Greece | ✅ (Appendix) |
| `thorfinn` | Thorfinn | *Vinland Saga* (Makoto Yukimura; manga and anime) | 11th-century Viking | ✅ (Appendix) |
| `cabeza` | Álvar Núñez Cabeza de Vaca | *La Relación* (1542) | 16th-century Spain / Americas | ✅ (Appendix) |
| `bremer` | Fredrika Bremer | *The Homes of the New World* (1853) | 19th-century Sweden / America | ✅ (Appendix) |
| *TBD* | *1–2 more possible* | | | ⬜ |

**The site must be data-driven:** adding a character = adding one data file plus one outline drawing, with no code changes.

**POV count:** each character needs one version per viewer. 4 characters = 16 poem versions (4 self + 12 POV). 5 characters = 25.

---

## 3. Pages and UI

### 3.1 Home (`/`)
- Title: **Ghazal Mirrors** (working title), with a one-line subtitle explaining the idea.
- Responsive grid of character cards. Each card has:
  - an **outline drawing** (single-color SVG line art on a plain background),
  - the name,
  - the source book and era in small text.
- Hover: subtle lift or glow. Click: go to `/character/:id`.
- Links to **About** and **How to use** (for the teacher).

### 3.2 Character page (`/character/:id`)
- **Main area:** the ghazal, shown as 8 couplets with clear spacing between them.
- **Header above the poem:** "Odysseus, in his own words" or "Odysseus, as seen by Cabeza de Vaca."
- **Sidebar** (right on desktop, bottom sheet or tabs on mobile):
  - First item: **"Self"** (the original), selected by default.
  - Then one entry per *other* character: small outline icon + name.
  - The active viewer is clearly highlighted.
- **Switching POV:**
  - The poem updates in place with a short fade or crossfade, without a page reload.
  - Words that differ from the self-POV version are **highlighted** (e.g. underlined in a viewer-specific color).
  - Hover or tap a highlighted word to show a tooltip: the **original word**, and a **one-sentence research note** on why this viewer would say it.
  - Optional toggle: **"Show changes" on/off**, for clean reading.
- **"Viewer's lens" panel** (collapsible, below the poem): 2–4 bullets on what this viewer values and condemns, with sources.
- Back link to Home. The URL reflects the state (e.g. `/character/odysseus?pov=cabeza`) so the teacher can link to a specific version.

### 3.3 About (`/about`)
- Project thesis (Section 1), what a ghazal is (couplets, *radif* refrain, *qafia* rhyme, *maqta* signature couplet), the POV method, sources list, credit: "Poems by Colter Dawson."

### 3.4 How to use (`/how-to`)
- 3–4 short steps for the teacher: pick a character → read → click a name in the sidebar → hover highlighted words.

---

## 4. Visual design

- Literary, clean feel: parchment or off-white background, dark ink text, a serif font for poems (e.g. EB Garamond or Cormorant from Google Fonts) and a clean sans-serif for UI.
- Each character gets an **accent color** used for their card, their sidebar entry, and the highlights when they are the viewer.
- Generous whitespace. Poems are the focus.
- Must look good on a laptop *and* a phone.
- Accessibility: sufficient contrast, keyboard navigable sidebar, `aria-live` on the poem region when the POV changes.

### Outline drawings
- Simple **SVG line art**, one per character, in a consistent style (same stroke width, single color, roughly bust or full-figure silhouette).
- Odysseus, Cabeza de Vaca and Fredrika Bremer: original drawings based on period clothing (Greek warrior/traveler; 16th-century Spanish explorer; 19th-century woman writer).
- **Thorfinn: draw an original, generic young Viking warrior** (e.g. tunic, short twin daggers). Do **not** trace or replicate the *Vinland Saga* character design; it is copyrighted.
- Store each as `public/outlines/<id>.svg` so Colter can swap in his own art later.

---

## 5. Data model

One JSON file per character in `src/data/characters/<id>.json`:

```json
{
  "id": "odysseus",
  "name": "Odysseus",
  "source": "Homer, The Odyssey",
  "era": "Ancient Greece",
  "accent": "#2B5C8A",
  "outline": "/outlines/odysseus.svg",
  "lens": {
    "values": ["cunning", "glory", "homecoming", "loyalty to household"],
    "condemns": ["weakness", "dishonor", "violating guest-friendship (xenia)"],
    "sources": ["The Odyssey, Books 9, 22"]
  },
  "ghazal": {
    "self": {
      "couplets": [
        ["A complicated, lost and off-course, a confused, wandering man,",
         "Riddled with stories of grandeur, perhaps a lying man."]
      ]
    },
    "povs": {
      "cabeza": {
        "status": "draft",
        "couplets": [["...", "..."]],
        "notes": [
          { "couplet": 1, "line": 1, "original": "complicated", "replacement": "greedy",
            "why": "Cabeza de Vaca, after his journey, condemns conquest for treasure (La Relación, ch. 32–33)." }
        ]
      }
    }
  }
}
```

- `ghazal.self` = the original poem (exact text from the Appendix; **do not edit Colter's wording**).
- `ghazal.povs[viewerId]` = the POV version **about this character**, written from the viewer's perspective.
- Word-level highlighting is computed in code by **diffing** the POV couplets against the self couplets (word diff, e.g. the `diff` npm package's `diffWords`), so the highlights always match the text.
- `notes` supply the tooltip text for each changed word or phrase.
- `status`: `"draft"` | `"approved"`. Show a small "Draft" badge on draft versions until Colter approves them.

---

## 6. How POV versions are written (research required)

**Rule: change the descriptive wording, keep the poem's bones.**

1. Keep the **same 8 couplets, same order, same events, same line structure and pacing** as the self-POV ghazal.
2. Change **descriptive words and phrases** (adjectives, nouns describing the person, verbs of judgment) to match how the **viewer** would judge the **subject**.
   - Example, Odysseus self: "A victor standing triumphant, a brilliant, conquering man"
   - Seen by Cabeza de Vaca (post-journey, anti-conquest): "A victor standing triumphant, a brutal, plundering man"
3. **Keep the radif** (the repeated end word, e.g. "man") so the reader can compare versions line by line. Rhyme words (qafia) before the radif may change if the viewer's word choice requires it; keep them rhyming with each other.
4. In the final couplet (maqta), the viewer may address the subject by name or sign their own name, but keep the line's shape.
5. **Every changed word needs a note** (`why`) tied to the viewer's values, citing the viewer's own book (book/chapter) where possible.
6. A viewer judges only by their **values**, never by events they couldn't have known about, except through the poem itself.

### Research to do first (save as `research/<id>.md`)
For **each character as a viewer**, write a short research file:
- Core values and what they condemn, grounded in their source text, with chapter or book citations.
- Key vocabulary they would use (e.g. Cabeza: "mercy," "Christian," "naked," "hunger"; Bremer: "home," "hearth," "freedom," "slavery"; Odysseus: "cunning," "glory," "guest," "gods"; Thorfinn post-redemption: "no enemies," "true warrior," "peace").
- Which lens to use when a character changes over their book. Default: the **end-of-story** self (post-redemption Thorfinn, post-journey Cabeza de Vaca), matching their self-POV ghazals.

### Draft lenses (confirm through research)

| Viewer | Values | Condemns |
|---|---|---|
| Odysseus | Cunning, glory, homecoming, loyalty to household, honoring the gods | Weakness, dishonor, violating hospitality |
| Thorfinn (post-redemption) | Nonviolence, "I have no enemies," true strength | Revenge, killing, war as glory |
| Cabeza de Vaca (post-journey) | Humility, mercy, healing, shared humanity, faith | Greed, conquest, enslaving native peoples |
| Fredrika Bremer | Home, domestic virtue, women's independence, freedom, faith | Slavery, hypocrisy, empty grandeur |

### Authorship
Colter wrote the self-POV ghazals. POV versions drafted by Claude are marked `"status": "draft"`, and **Colter revises and approves each one** before submission. Do not mark anything `approved` yourself.

---

## 7. Tech stack

- **Vite + React + TypeScript**, React Router for pages.
- Plain CSS or CSS modules (no heavy UI library needed).
- `diff` package for word diffing.
- No backend, no database, no login. Everything is static.
- **Deploy** to Netlify, Vercel or GitHub Pages so the teacher gets a public URL. If using GitHub Pages with React Router, use `HashRouter` or add the 404 redirect fix so deep links work.

---

## 8. Build phases

Work in this order. Stop after each phase, summarize what was done, and let Colter check it in the browser.

1. **Scaffold:** Vite + React + TS project, routing, global styles, fonts, data loading from `src/data/characters/*.json`.
2. **Content (self only):** create the 4 character JSON files with the self-POV ghazals copied exactly from the Appendix. Placeholder outline SVGs.
3. **Home page:** character card grid with outlines.
4. **Character page:** poem view + sidebar. POV buttons visible; viewers without a POV yet show "Coming soon."
5. **Research:** `research/<id>.md` for each character (Section 6).
6. **POV drafts:** write the 12 POV versions with notes, `status: "draft"`.
7. **Highlighting and tooltips:** word diff, highlight colors, notes on hover/tap, "Show changes" toggle, lens panel.
8. **Polish:** final outline drawings, animations, mobile layout, About and How-to pages, accessibility pass.
9. **Deploy:** publish and give Colter the public link. Test the link in a private/incognito window and on a phone.

### Done means
- [ ] Teacher can open the link with no login, on laptop and phone.
- [ ] All 4 characters on the home page with outline drawings.
- [ ] Each character page shows the self ghazal, and all 3 other viewers switch the poem correctly.
- [ ] Changed words are highlighted with a research note on each.
- [ ] Self-POV text matches the Appendix word for word.
- [ ] Adding a 5th character requires only a new JSON file and SVG.

---

## 9. Open questions (ask Colter, don't guess)

- ~~Final character list~~ — **Resolved:** keep 4.
- **Resolved:** Bremer poem wording: keep "places" (couplet 1); "girt" → "grit" fixed (couplet 6).
- **Resolved:** Site title is "Ghazal Mirrors."
- **Resolved:** Deadline is 2026-12-03, the same day these answers were given.
- **Resolved:** No podcast audio. Add a "Read aloud" button that uses the browser's built-in voice (Web Speech API `speechSynthesis`) to read the poem currently on screen (self or POV). No audio files.

---

## Appendix: Self-POV ghazals (exact text — do not change wording)

### Odysseus

A complicated, lost and off-course, a confused, wandering man,
Riddled with stories of grandeur, perhaps a lying man.

A victor standing triumphant, a brilliant, conquering man,
But what is a victory if it means your soul is a capsizing man?

Alone in a field, left to his devices, a crying man,
Yearning for home but held back by gods, conniving man.

A short story it should have been, but a loud, pride-showing man,
An effort to escape left his crew dying, his time expiring, man.

Home to rest, but what did he find? A lot of gormandizing men
Taking revenge on his mind; no one can stop him from complaining, man.

A lone, forgotten man in his own land, in the fog, devising man,
To return what is rightfully his — wife, child, and land — a vengeful man.

Slaughtered and laid dying, heaped in a mound, piling man,
Once more a king in his land, returned to his spot as a ruling man.

So well be your story, young Odysseus; I'll make you a beautifying man.
Settle with your heart and don't go astray; be like before, a loving man.

### Thorfinn (Anime Version)

Battle-hardened, a soul in constant torment, fighting,
Revenge is all that must be taken, a life for a life, of confident fighting.

Father killed, but why? An innocent man who relents fighting.
By whom? But a group of bandits; to kill them all, constant fighting.

Side by side, plunder and stealing, no more am I better, fervent fighting,
To challenge again the man who slew my father, persistent fighting.

To have your only goal stolen from you, a man killed, compliant fighting,
No meaning to continue; for what purpose do you live? Immanent fighting.

For what reason is there to fight? Lost, unsaid, inherent fighting.
Restart again in peace and comfort, no longer present fighting.

To remember my father's words: "Thorfinn, who are your enemies?" Stop ardent fighting.
I have no enemies, just humans lost like me, but I remember now: nonexistent fighting.

### Cabeza de Vaca

I sailed across the world from Seville, holding my sword and a seal, so confident in this land,
Hundreds of men under my command, convinced we were heaven-sent in this land.

We arrived, and to our dismay, the tyrant land Florida, dangerous and deathly,
Eating our horses and what we could find to continue our time spent in this land.

Desperate to escape, we crafted sails from scrap, a desperate attempt; we leapt from land.
Harsh winds and waters were our only guide; our makeshifts crumbled from torment in this land.

The people we crushed, killed, and demeaned now sat beside us to comfort and weep;
Their tears moved my heart, a killer turned kind, only evident in this land.

A slave, then trader, a wanderer I became, to gain all knowledge;
I wandered and begged, a guest, a dependent in this land.

Eight years walking towards the sunset, till the Christians, they came, chains in their hands;
I took and hid my brothers from those I once called the same, a penitent in this land.

Cabeza de Vaca, your goal was always gold; you returned empty-handed,
Not for naught, for better than gold, you found your humanity, forever a resident in this land.

### Fredrika Bremer

I crossed the lifeless grey Atlantic, head high with hopes of the New World;
Not places or monuments, nor adventure, I came to learn the art of home.

To Newburgh I came, roses lining my porch a gentle host had planted;
His cottage on the river taught me a new meaning with quiet of home.

With my heart in my chest, excitement to spare, I see Emerson speak of soul; it stood alone.
More than the man, I loved his mind, but to me the soul still needs a rampart of home.

The mill girls I watched, bent at Lowell's looms, all their books lined up beside them;
I saw women earning bread and thought, a sight to see; I called it a brave start of home.

The wild young world I longed to be at now turns a different color, from gold to rust;
This palace full of wonder and amazement turned loud and a fraud, not a great fit of home.

More similar than I thought to the country abroad, this young country at last;
Most likely, like us, it will follow its path, so similar to home, but more grit of home.

Fredrika, you crossed an ocean to judge their houses room by room,
But to your surprise, found in every hearth your home country's counterpart of home.
