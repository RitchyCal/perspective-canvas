import { create } from 'zustand'
import { temporal } from 'zundo'
import { nanoid } from 'nanoid'

const VB_W = 1200
const VB_H = 700

const defaultVPs = {
  vp1: { x: VB_W / 2,        y: VB_H * 0.38 },
  vpL: { x: VB_W * 0.08,     y: VB_H * 0.38 },
  vpR: { x: VB_W * 0.92,     y: VB_H * 0.38 },
}

function makeBox(mode) {
  return {
    id:      nanoid(),
    mode,
    x:       VB_W / 2 - 60,
    y:       VB_H / 2 - 45,
    w:       120,
    h:       90,
    depth:   80,
    opacity: 1,
    stroke:  '#2a6aad',
  }
}

const useSceneStore = create(
  temporal(
    (set, get) => ({
      boxes:           [],
      vanishingPoints: defaultVPs,
      selectedId:      null,
      mode:            '1pt',
      showGrid:        true,
      darkCanvas:      false,

      addBox: (mode) => {
        const box = makeBox(mode || get().mode)
        set(s => ({ boxes: [...s.boxes, box], selectedId: box.id }))
      },

      deleteBox: (id) => set(s => ({
        boxes:      s.boxes.filter(b => b.id !== id),
        selectedId: s.selectedId === id ? null : s.selectedId,
      })),

      moveBox: (id, dx, dy) => set(s => ({
        boxes: s.boxes.map(b =>
          b.id === id ? { ...b, x: b.x + dx, y: b.y + dy } : b
        ),
      })),

      resizeBox: (id, dw, dh) => set(s => ({
        boxes: s.boxes.map(b =>
          b.id === id
            ? { ...b, w: Math.max(20, b.w + dw), h: Math.max(15, b.h + dh) }
            : b
        ),
      })),

      setDepth: (id, depth) => set(s => ({
        boxes: s.boxes.map(b =>
          b.id === id ? { ...b, depth: Math.max(5, Math.min(300, depth)) } : b
        ),
      })),

      setBoxProp: (id, key, value) => set(s => ({
        boxes: s.boxes.map(b => b.id === id ? { ...b, [key]: value } : b),
      })),

      selectBox: (id) => set({ selectedId: id }),

      setVP: (vpKey, x, y) => set(s => ({
        vanishingPoints: { ...s.vanishingPoints, [vpKey]: { x, y } },
      })),

      setMode: (mode) => set({ mode }),

      toggleGrid: () => set(s => ({ showGrid: !s.showGrid })),

      toggleDark: () => set(s => ({ darkCanvas: !s.darkCanvas })),

      duplicateBox: (id) => {
        const box = get().boxes.find(b => b.id === id)
        if (!box) return
        const newBox = { ...box, id: nanoid(), x: box.x + 20, y: box.y + 20 }
        set(s => ({ boxes: [...s.boxes, newBox], selectedId: newBox.id }))
      },
    }),
    {
      // Only track box geometry + VPs in undo history; skip UI state
      partialize: (s) => ({
        boxes:           s.boxes,
        vanishingPoints: s.vanishingPoints,
      }),
    }
  )
)

export default useSceneStore
