# Facial Landmark Detection

A React web app that uses TensorFlow.js and the Face Landmarks Detection model to detect facial landmarks from the webcam and draw overlays on a live video feed.

## Project Overview

- Uses `react-webcam` to capture webcam video.
- Uses `@tensorflow-models/face-landmarks-detection` to estimate face landmarks in real time.
- Draws facial mesh overlays on a canvas positioned over the webcam video.
- Displays current FPS in the UI.

## Project Structure

Root files:
- `package.json` — project dependencies and scripts.
- `package-lock.json` / `yarn.lock` — dependency lock files.
- `README.md` — project documentation.
- `.gitignore` — files excluded from Git.

Public folder:
- `public/index.html` — base HTML page.
- `public/manifest.json` — web app manifest.
- `public/robots.txt` — crawler directives.

Source folder:
- `src/App.js` — main React component and face detection logic.
- `src/App.css` — component styles.
- `src/index.js` — React entry point.
- `src/index.css` — global app styles.
- `src/utilities.js` — mesh triangulation and drawing utility data.
- `src/serviceWorker.js` — optional PWA service worker support.
- `src/setupTests.js` — test setup for React testing library.
- `src/App.test.js` — sample component tests.
- `src/logo.svg` — default React logo asset.

## Key Files and Responsibilities

### `src/App.js`
- Initializes the Face Landmarks Detection model.
- Continuously captures webcam frames.
- Runs `estimateFaces()` on each frame.
- Draws the detected mesh using a `<canvas>` overlay.
- Updates FPS display based on rendering intervals.

### `src/utilities.js`
- Contains the face mesh triangulation indices used for drawing face geometry.
- Helps render landmark lines and mesh shapes on the canvas.

## Dependencies

- `react` / `react-dom` — UI framework.
- `react-scripts` — Create React App tooling.
- `react-webcam` — webcam video component.
- `@tensorflow/tfjs` — TensorFlow.js runtime.
- `@tensorflow-models/face-landmarks-detection` — face landmark detection model.
- `webpack`, `webpack-cli` — build tools (included by dependency tree).

## Getting Started

### Install dependencies

```bash
npm install
```

or, if you prefer Yarn:

```bash
yarn install
```

### Run development server

```bash
npm start
```

Open `http://localhost:3000` in your browser to view the app.

## Build for production

```bash
npm run build
```

This creates an optimized production build in the `build/` folder.

## Notes

- The app requires webcam access in the browser.
- It runs best in modern browsers with WebGL support.
- If using Chrome, allow camera permission when prompted.
- The FPS counter is approximate and updates on each detection cycle.

## Contact

For questions or improvements, inspect `src/App.js` and `src/utilities.js` to extend detection behavior or fine-tune rendering.
