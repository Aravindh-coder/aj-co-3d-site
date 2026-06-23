# AJ & Co — 3D Mobile Service & Sales Website

A cinematic, 3D-animated website for a mobile repair and accessories shop, built to showcase interactive UI, WebGL, and motion design skills.

Live Demo: add your deployed link here once hosted
Repo: https://github.com/Aravindh-coder/aj-co-3d-site

## Features

- 3D Hero Section — animated spinning phone model with orbiting glow rings, built with react-three-fiber and three.js
- Shatter-and-reassemble title animation — letters fly in from random 3D positions and snap into place
- Cinematic scroll transitions — sections scale, blur, and fade like camera push-ins between movie scenes
- Animated canvas background — neural-network-style particle field, orbiting satellites, UFOs with tractor beams, shooting stars, and a parallax 3D perspective grid that reacts to mouse movement
- Glassmorphism UI — frosted-glass cards, buttons, and icons with backdrop blur, so the animated background is visible through the interface
- Glass-shatter effect on scroll — glowing glass shards burst and fall with physics on fast scroll
- Product catalog — categorized, searchable product grid with Razorpay checkout integration
- Services booking — service cards with pricing, each linking to a pre-filled WhatsApp message
- WhatsApp-first contact flow — contact form and all buy/ask actions open WhatsApp with the message pre-composed
- Fully responsive — works across desktop and mobile screen sizes

## Tech Stack

  Framework: React + Vite
  Routing: React Router DOM
  3D / WebGL: three.js, react-three-fiber, react-three-drei
  Animation: Framer Motion
  Payments: Razorpay Checkout
  Styling: Custom CSS (glassmorphism, gradients, backdrop blur)

## Getting Started

  git clone https://github.com/Aravindh-coder/aj-co-3d-site.git
  cd aj-co-3d-site
  npm install --legacy-peer-deps
  npm run dev

Open http://localhost:5173 in your browser.

## Project Structure

  src/components/CinematicBG.jsx   - Animated canvas background
  src/components/ShatterTitle.jsx  - 3D letter-shatter title animation
  src/components/ScrollScene.jsx   - Cinematic scroll-linked scaling/blur wrapper
  src/components/Hero3D.jsx        - Hero section with 3D phone model
  src/components/NavBar.jsx        - Top navigation
  src/components/Services3D.jsx    - Services grid
  src/components/Products3D.jsx    - Product catalog with category tabs and search
  src/components/ProductCard.jsx   - Individual product card and Razorpay checkout
  src/components/ContactForm.jsx   - Contact form to WhatsApp
  src/pages/Home.jsx
  src/pages/About.jsx
  src/pages/Services.jsx
  src/pages/Products.jsx
  src/pages/Contact.jsx
  src/styles/global.css            - Glassmorphism, buttons, gradients

## Notes

This project uses a Razorpay test key for demonstration purposes — no real payments are processed.
WhatsApp number and shop address in the code are placeholders specific to this demo business and should be replaced for any other use.

## License

This project is for portfolio/demonstration purposes.
