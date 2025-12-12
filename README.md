# Test Your Knowledge – Quiz App

A pixel-perfect, glassmorphism-style quiz application built with **Next.js 15 (App Router)**, **TypeScript**, and **Tailwind CSS**. It features a single-page quiz flow, animated score result screen, and a custom UI with gradients, rounded cards, and a paw-mascot GIF.

The design uses the fonts **DM Serif Display**, **Inter**, and **Caveat Brush** loaded from Google Fonts for a playful yet elegant look.

---

## Features

- 4-question quiz with multiple-choice answers and a final percentage score
- Smooth transitions between questions with a progress bar
- Pixel-perfect layout: glassmorphism card, gradients, rounded corners, and custom arrows
- Responsive layout for desktop, tablet, and mobile viewports
- Accessible buttons with `aria-label`s and keyboard focus styles

---

## Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS + custom global CSS
- **Fonts:** DM Serif Display, Inter, Caveat Brush (via Google Fonts)
- **Images:** Next.js `<Image />` component (paw GIF mascot)

---

## Project Structure

.
├─ app/
│  ├─ layout.tsx         # Root layout, fonts and global styles
│  ├─ page.tsx           # Main quiz page (questions, options, navigation)
│  └─ globals.css        # All custom styles (cards, gradients, buttons, result screen)
├─ components/
│  └─ ResultScreen.tsx   # Result view with animated score and restart button
├─ public/
│  └─ images/
│     └─ paw-icon.gif    # Mascot image used in quiz and result screens
├─ next.config.js
├─ tailwind.config.ts
├─ postcss.config.js
├─ tsconfig.json
├─ .eslintrc.json
├─ .prettierrc
├─ .prettierignore
├─ .gitignore
└─ package.json


The main quiz logic lives in `app/page.tsx`, which manages current question index, selected options, score calculation, and toggling between quiz and result screen using React hooks.

---

## Getting Started (Local Development)

### 1. Install dependencies

npm install

or
yarn

or
pnpm install


### 2. Run the development server

npm run dev

or
yarn dev

or
pnpm dev



### 3. Open the app

Visit `http://localhost:3000` in your browser. The quiz card with gradient background, question container, options, and arrow buttons should render as per the CSS.

---

## Scripts

- `npm run dev` – Start local development server
- `npm run build` – Create production build
- `npm run start` – Start production server after build
- `npm run lint` – Run ESLint
- `npm run type-check` – TypeScript type checking
- `npm run format` – Format all supported files using Prettier

---

## Styling Details

Key UI pieces are defined in `app/globals.css`:

- **Quiz card:** `.quiz-container`, `.quiz-card-inner` use glassmorphism background, blur, and box-shadow.
- **Title:** `.quiz-title` uses DM Serif Display with a left-to-right gradient .
- **Question:** `.question-container` uses

background: linear-gradient(89.72deg, #C6E9F7 0.09%, #E5F8FF 99.91%);
border: 1px solid #96E5FF;



at width `896px` and height `78px`.

- **Options:** `.option-button` uses a semi-transparent gradient with `border-radius: 10px`, `height: 78px`, and bold option .
- **Navigation arrows:** `.nav-button` is sized to `width: 116px; height: 50px;` with a `10px` gap in `.navigation-buttons`.
- **Result screen:** `.result-container`, `.result-card`, `.result-score`, and `.result-message` show the final percentage score and a contextual message like “Perfect Score!”.

Responsive media queries at `1920px`, `768px`, and `480px` adjust typography, paddings, and card sizes for different screens.

---

## Deployment to Vercel

Vercel is the recommended platform for deploying Next.js apps and integrates directly with GitHub, GitLab, and Bitbucket.

### 1. Prepare the repository

If not already under Git:

git init
git add .
git commit -m "Initial commit – Quiz App"
git branch -M main
git remote add origin https://github.com/<your-username>/quiz-app.git
git push -u origin main



### 2. Create a Vercel account

- Go to https://vercel.com and sign in with GitHub, GitLab, or Bitbucket.
- Authorize Vercel to access your repositories when prompted.

### 3. Import the project

1. Click **“New Project”** in the Vercel dashboard.  
2. Select your `quiz-app` repository from the list.  
3. Vercel will auto-detect **Next.js** and set defaults:

   - Framework Preset: **Next.js**  
   - Build Command: `next build`  
   - Output Directory: `.next`

No extra configuration is required for this app.

### 4. Configure environment variables (optional)

This quiz app does not require environment variables by default. If you add any in future:

- In the project settings on Vercel, go to **Settings → Environment Variables**.
- Add your keys and values there (for **Production**, **Preview**, or **Development** as needed).

### 5. Deploy

- Click **“Deploy”**.
- Wait for Vercel to build and deploy the project; you will get a live URL like:

https://quiz-app-yourname.vercel.app



- Every push to the selected branch (`main` by default) will trigger an automatic redeploy.

---

## Running in Production Locally

To simulate production locally:

npm run build
npm run start

open http://localhost:3000


---

## Customization

- Update questions and answers in `app/page.tsx` (`QUESTIONS` array).
- Modify colors, gradients, and layout in `app/globals.css`.
- Replace `/public/images/paw-icon.gif` if you want a different mascot.

---

## License

This project is intended as a personal/educational example quiz app.  
Before publishing it as open source or commercial software, add an explicit license (for example, MIT) and make sure any third-party assets (fonts, images, icons) are used according to their respective licenses.