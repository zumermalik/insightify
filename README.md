# Insightify

This repo is the technical blueprint. If you’re looking for a productivity app with 50 onboarding screens and data-mining telemetry, you’re in the wrong place. 

I built this because most video transcribers give you a wall of text that’s impossible to digest. **Insightify** is a surgical tool. It extracts the narrative arc of a video, maps the cognitive load onto a tactile learning curve, and spits out a study deck you can actually use. 

![image](insightify-1.png)
![image](insightify-2.png)
Stoic engineering. High-density learning. Zero friction.

### The Stack
No "AI slop" frameworks. This is a high-performance, deterministic stack built for bare-metal feel:
* **React + TypeScript** (Strictly typed for logic sovereignty)
* **Tailwind CSS** (Tactile Futurism / Glassmorphism)
* **Framer Motion** (Liquid-smooth UI transitions)
* **Radix UI** (Unstyled, accessible primitives)

### Getting Started (The Sprint)
This is a local-first environment. No mandatory cloud logins required to see the architecture.

1. **Clone & Install**
   ```bash
   git clone https://github.com/zumermalik/insightify.git
   cd insightify
   npm install --legacy-peer-deps
   ```
2. **Launch Dev Environment**
   ```bash
   npm run dev
   ```

### Core Logic
* **The Learning Curve:** Chronological mapping of information density. It doesn't just show you what was said; it shows you where the "meat" of the knowledge is so you know when to pay attention.
* **Study Deck:** Auto-generated 3D flashcards. 
* **Anki Pipeline:** One-click export to `.csv`. Move your knowledge from the browser to your long-term memory without copy-pasting like a bot.

### Future Architecture
* [ ] **Narrative Arc Mapping:** AI-driven detection of the "climax" in educational content.
* [ ] **Multi-Agent Critique:** Contrast the video’s thesis against a counter-argument agent.
* [ ] **Local-First Persistence:** Moving from state-based memory to a dedicated Redis/LocalDB sync.

If you want to talk neuro-symbolic architectures or high-performance Rust proxies, open an issue or find me. Let's build.



# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
