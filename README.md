# Flipper! - Memory Card Matching Game

Welcome to **Flipper!**, a premium, beautifully crafted, glassmorphic Memory Card Matching Game. It is designed to be highly responsive, visually delightful, and packed with playful micro-interactions.

Built with **Next.js 15 (App Router)** and styled using the cutting-edge **Tailwind CSS v4**.

---

## 🌟 Features

- **Brain-Boosting gameplay**: Match 18 pairs of distinct numbers arranged on a responsive 6x6 grid.
- **Rich Aesthetics (Glassmorphism)**: Beautiful frosted-glass panels, floating glow cards, and smooth gradient text overlays.
- **Dynamic 3D Card Flips**: Real CSS 3D perspective rotations (`rotateY`) that make flipping cards feel tactile and satisfying.
- **Dynamic Pastel Palette**: Each card number is assigned a unique, soft pastel theme to help build spatial memory and add visual interest.
- **Integrated Timer & Counter**:
  - The game timer starts automatically on your very first card flip.
  - Keeps count of total pairs flipped (moves).
  - Stops precisely when you match the last pair.
- **Zero-Dependency Confetti**: Pure CSS keyframe confetti animation celebration overlay when you conquer the board!
- **Surgical Edge-Case Management**:
  - Double clicking or rapid clicking is safely locked out during matching animations.
  - Clicking on already flipped or matched cards has zero effect.
- **Mobile-Responsive**: Looks and plays great on smartphones, tablets, and desktops alike.

---

## 🏗️ Project Architecture

```
Flipper/
├── app/
│   ├── globals.css      # Custom styles, Tailwind imports, Glassmorphism, 3D flip, Confetti
│   ├── layout.js        # RootLayout loading the playful Google Font "Outfit"
│   └── page.js          # Home screen joining state logic with the presentation view
├── components/
│   ├── Board.jsx        # 6x6 Grid layout containing the cards
│   ├── Card.jsx         # Card component with 3D animation and pastel values
│   ├── StatsPanel.jsx   # Top panel tracking time, moves, and hosting the reset trigger
│   └── WinModal.jsx     # Celebratory victory pop-up with confetti
├── hooks/
│   └── useMemoryGame.js # Completely decoupled game logic, timer and match state hook
└── package.json
```

---

## 🚀 How to Run Locally

### Prerequisites
Make sure you have [Node.js (v20+)](https://nodejs.org/) installed.

### 1. Install Dependencies
At the project root, run:
```bash
npm install
```

### 2. Start the Development Server
Run the local dev server:
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser to play!

### 3. Build for Production
To build the application for deployment or verification:
```bash
npm run build
```

---

## 🌩️ Deployment to Vercel

This app is fully optimized for immediate deployment to Vercel.

### Option A: Via GitHub (Recommended)
1. Push your local repository to GitHub (see commands below).
2. Go to the [Vercel Dashboard](https://vercel.com).
3. Click **Add New** > **Project**.
4. Import your GitHub repository.
5. Vercel automatically detects Next.js. Click **Deploy**.

### Option B: Via Vercel CLI
If you prefer deploying straight from your terminal:
1. Install the Vercel CLI globally:
   ```bash
   npm install -g vercel
   ```
2. Run the deploy command at the project root:
   ```bash
   vercel
   ```
3. Follow the prompts to log in and set up your project. To deploy to production:
   ```bash
   vercel --prod
   ```
