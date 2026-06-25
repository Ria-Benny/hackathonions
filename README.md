# 🇩🇰 Denmark FIFA Fan Zone — Danish Dynamite Hub

Welcome to the **Denmark FIFA Fan Zone**, a premium, interactive online fan community hub designed for the supporters of the Denmark National Football Team (*De Rød-Hvide*). 

This project is built using modern front-end web technologies to deliver a glassmorphic design that matches the colors of the Danish flag (Crimson Red & White) and features rich interactive animations, audio synthesis, and canvas-based particles.

---

## 🌟 Key Features

*   **🏆 Euro 1992 & Team Stats Header**: A customized header that highlights Denmark's historic accomplishments, current FIFA rankings, and world cup stats.
*   **🔊 Interactive Stadium Sound Synthesizer**: Built entirely using the **Web Audio API**—no external media files required! Click the **"ROAR FOR DENMARK!"** button to synthesize a live stadium crowd cheer swell and rhythmic supporter drum beats directly in your browser.
*   **📊 Fan Decibel Meter**: A visual dashboard bar indicating real-time crowd energy. Clicking the cheer button swells the decibel levels, which then decays naturally over time.
*   **🎉 Red & White Canvas Confetti**: A high-performance HTML5 Canvas particle system that blasts red and white confetti rain across the screen on cheers.
*   **🎴 3D Legends Corner (Flip Cards)**:
    *   Showcases two iconic Danish legends: **Michael Laudrup (#10)** and **Peter Schmeichel (#1)**.
    *   Features custom SVG vector artwork representing their classic shirts with individual ambient neon aura glows.
    *   Interactive 3D hover elevation and card flipping (rotates 180 degrees on click) to reveal caps, goals, and legacy honors.
*   **💬 Supporter Comments Feed**: A real-time message board where fans can submit custom messages. Includes support for upvotes (with haptic transitions and sound responses) and smooth slide-in entry animations.
*   **🚀 Floating Emoji Reactions**: A floating reaction panel at the bottom center of the page. Tap on emojis (🇩🇰, ⚽, 🏆, 🔥, 🦁) to trigger physics-like floating emojis that sway and float upwards.

---

## 🛠️ Tech Stack & Design System

*   **Structure**: Semantic HTML5 markup
*   **Styling**: Vanilla CSS (no framework dependencies) utilizing a sleek Dark Glassmorphic Theme.
*   **Logic & Effects**: Vanilla Javascript (Web Audio API, HTML5 Canvas, DOM animation APIs)
*   **Typography**: Google Fonts integration (*Outfit* for bold headings, *Montserrat* for body text)

---

## 🚀 How to Run the Website

Since the website is built with vanilla files, you have multiple easy ways to run it:

### Method 1: Double-Click (Easiest)
Simply double-click the **[index.html](index.html)** file in your file explorer. It will open in your default web browser immediately.
*   *Note: All features (including Web Audio API and animations) run perfectly over the `file://` protocol.*

### Method 2: Python Local Server (Recommended for development)
If you have Python installed, open your terminal/command prompt in the project directory and run:
```bash
python -m http.server 8080
```
Then, open your web browser and navigate to:
👉 **[http://localhost:8080](http://localhost:8080)**

### Method 3: Node.js http-server
If you have Node.js and npm installed:
```bash
npx http-server -p 8080
```
Then open:
👉 **[http://localhost:8080](http://localhost:8080)**

---

## 📦 How to Push this to GitHub

Since Git is not globally configured in your local command line, follow these steps to upload this project to your repository:

1.  **Download Git** if not already installed from [git-scm.com/downloads](https://git-scm.com/downloads).
2.  Open your terminal inside this folder: `C:\Users\subha\.gemini\antigravity\scratch\denmark-fan-zone`
3.  Execute the following commands in sequence:
    ```bash
    # 1. Initialize local repository
    git init

    # 2. Point default branch to main
    git checkout -b main

    # 3. Add all project files
    git add .

    # 4. Commit files
    git commit -m "Initial commit: Denmark FIFA Fan Zone Website"

    # 5. Link the remote GitHub repository
    git remote add origin https://github.com/Ria-Benny/hackathonions

    # 6. Push to GitHub (Requires logging into your GitHub account)
    git push -u origin main
    ```

---

## 📁 File Structure

```
denmark-fan-zone/
├── index.html     # Page structure, semantic tags, and inline SVGs
├── index.css      # Custom styling, dark glassmorphism system, and keyframe animations
├── index.js       # Audio synthesis, confetti, floating emojis, comments feed, and card interactions
└── README.md      # Documentation and instruction manual
```

---
*Vi er røde, vi er hvide! VI ER DANSK DYNAMITE! 🇩🇰*
