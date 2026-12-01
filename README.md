# Mohamed Harris — AI & Agentic AI Developer

A fully static, responsive portfolio. No dependencies, build step, CDN, or backend are required. All three uploaded photographs are included as optimized WebP assets without face alteration.

## Open locally

Open `index.html` in a browser. Alternatively, from this folder run:

```sh
python -m http.server 8000
```

Then visit http://localhost:8000.

## Edit before publishing

- `config.js`: Update your email and phone if needed, and optionally enable an internship availability status. Contact links are also present in index.html for use without JavaScript.
- `index.html`: Edit biographies, skills, project descriptions and project links. Add verified repository URLs for Speech Translator and ReBite if available. Project descriptions are based on the supplied brief; the architecture graphic is a conceptual schematic, not a runtime demo.
- `styles.css`: Theme tokens and responsive layout. `app.js`: navigation, accessible mobile menu, scroll animation, copyright year and contact configuration.
- `assets/`: Optimized actual photos and favicon. Original photos are not included separately to keep the package small.
- Update Open Graph image to an absolute HTTPS URL after deployment, and add a canonical URL if desired.

## Deploy

Upload the contents of this folder to GitHub Pages, Netlify, Vercel (static site), or another static web host. On GitHub Pages, put files at the root of a repository and enable Pages for the branch/root in Settings. On Netlify use the folder as a manual deploy. No environment variables or build commands are required.

The delivered stack is semantic HTML, CSS and JavaScript rather than the preferred React/TypeScript/Tailwind stack because package installation was unavailable in the build environment. This ensures the supplied website actually runs offline and can be hosted without dependencies.

## Content notes

TaskPilot, SmartDiab, Crop Recommendation and Faculty Participation link to public repositories confirmed on the supplied GitHub profile. The crop link is the one supplied in the brief. Speech Translator and ReBite have no verified repository link in this package; ReBite is presented as a concept. SmartDiab is experimental, not a clinically validated diagnostic system. No personal contribution beyond the brief, metrics, contest dates or extra awards are asserted. LinkedIn is the supplied URL and may require sign-in to view. No form is included because no submission service is configured. The supplied email and phone number use mailto: and tel: links. The award is described as third place, as corrected by the portfolio owner.


Portrait update: original face and hair pixels retained; AI-assisted clothing edit blended below the chin, with a slightly tighter crop. Focus labels and degree caption updated.
