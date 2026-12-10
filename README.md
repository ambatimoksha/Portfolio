# Ambati Moksha — Personal Developer Portfolio

Modern, responsive, and recruiter-friendly personal portfolio built with **React**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**, configured for one-click deployment on **Vercel**.

## Folder Structure

```text
portfolio/
├── public/
│   ├── Ambati_Moksha_Resume.pdf   # Downloadable resume PDF
│   └── favicon.svg                # Site icon
├── src/
│   ├── components/                # Modular UI components (Navbar, Hero, About, JourneyTimeline, Skills, CareerInterests, Projects, ProjectDetails, Education, Learning, Achievements, CodingProfiles, Contact, Footer, ThemeToggle, ResumeModal, BrandIcons, SectionHeader, ProjectThumbnail)
│   ├── data/
│   │   └── portfolioData.ts       # Single source of truth for all personal info, skills, projects, timeline, and links
│   ├── hooks/
│   │   └── useTheme.ts            # Dark/light theme state persisted in localStorage
│   ├── pages/
│   │   └── HomePage.tsx           # Main page composition with lazy-loaded modals
│   ├── sections/
│   │   └── index.ts               # Section barrel exports organized for clean page composition
│   ├── styles/
│   │   └── theme.css              # CSS custom properties for dark & light themes
│   ├── types/
│   │   └── portfolio.ts           # Strict TypeScript interfaces for portfolio data
│   ├── utils/
│   │   └── scroll.ts              # Smooth section scrolling helper
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── .env.example                   # Optional contact form endpoint configuration
├── vercel.json                    # Vercel SPA rewrite configuration
├── tsconfig.json
└── package.json
```

## Local Setup & Commands

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Type-check TypeScript
npm run typecheck

# Lint codebase
npm run lint

# Build for production
npm run build

# Preview production bundle locally
npm run preview
```

## Customizing Your Content

All portfolio copy, links, and placeholders live in [`src/data/portfolioData.ts`](src/data/portfolioData.ts):

1. **Profile Photo**: Place your image in `public/profile.jpg` and set `photoUrl: '/profile.jpg'` inside `personalInfo`.
2. **Resume PDF**: Replace `public/Ambati_Moksha_Resume.pdf` with any updated PDF (or update `resumeUrl` / `resumeFileName`).
3. **Project Screenshots & Links**:
   - Place screenshots in `public/projects/` and set `screenshotUrl` on each project item.
   - Add `githubUrl` or `liveUrl` on `Wanderlust`, `Connectify`, or `Heart Disease Prediction` when available.
   - Update the editable metric/observation notes under `mlDetails` on `Heart Disease Prediction` from your Jupyter Notebook.
4. **Coding Profiles**: Add your `HackerRank` and `GeeksforGeeks` usernames and URLs inside `codingProfiles`.
5. **Contact Form Backend (Optional)**:
   - Create a Formspree (or compatible JSON endpoint) form and set `VITE_FORMSPREE_ENDPOINT` in `.env` (or in Vercel Project Settings -> Environment Variables).
   - Without `VITE_FORMSPREE_ENDPOINT`, the form validates inputs and opens a pre-filled email draft in the visitor's mail client rather than faking delivery.

## Deploying to Vercel

1. Push this repository to GitHub.
2. Import the repository in [Vercel](https://vercel.com/).
3. Vercel automatically detects **Vite** (`npm run build`, output directory `dist`).
4. Optional: add `VITE_FORMSPREE_ENDPOINT` under **Environment Variables**.
5. Click **Deploy** — [`vercel.json`](vercel.json) handles SPA routing automatically.
