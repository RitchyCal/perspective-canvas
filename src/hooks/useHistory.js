import { useEffect } from 'react'
import useSceneStore from '../store/sceneStore'

export default function useHistory() {
  useEffect(() => {
    const handler = (e) => {
      const { undo, redo } = useSceneStore.temporal.getState()
      if ((e.ctrlKey || e.metaKey) && !e.shiftKey && e.key === 'z') {
        e.preventDefault()
        undo()
      }
      if ((e.ctrlKey || e.metaKey) && (e.key === 'y' || (e.shiftKey && e.key === 'z'))) {
        e.preventDefault()
        redo()
      }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [])
}
