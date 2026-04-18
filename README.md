# Perspective Canvas

A 1-point perspective cube drawing app built with React + react-konva.

## Tech Stack

- **React 18** — UI framework
- **react-konva** — canvas rendering and drag interactions
- **Vite** — dev server and bundler
- **Tailwind CSS** — utility styling

## Getting Started

```bash
# Install dependencies
npm install

# Start the dev server
npm run dev
```

Then open http://localhost:5173 in your browser.

## Deploy to Vercel (free)

1. Push this folder to a GitHub repo
2. Go to vercel.com and import the repo
3. Vercel auto-detects Vite — just click Deploy
4. Done! You get a live URL instantly.

## Project Structure

```
src/
  perspective.js        # All the math: VP, lerp, cubePoly, snapToNeighbor
  App.jsx               # Root layout, state for mode/size/snap
  components/
    Toolbar.jsx         # Buttons for mode, size, snap, clear
    Canvas.jsx          # Stage + layers, click/drag handling
    Cube.jsx            # Draws one cube using react-konva shapes
```

## How the perspective math works

Every cube is defined by a center point `(cx, cy)` and a size `sz`.
The `cubePoly()` function computes 8 corner points:
- 4 front face corners (a plain square)
- 4 receding corners, each lerp'd 30% toward the vanishing point

If `cy < VP.y` the cube is above the horizon — the bottom face is shown.
If `cy > VP.y` the cube is below the horizon — the top face is shown.
The side face shown (left or right) depends on whether `cx` is left or right of `VP.x`.
