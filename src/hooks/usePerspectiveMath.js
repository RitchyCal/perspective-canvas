import { useMemo } from 'react'
import { compute1pt, compute2pt } from '../utils/perspectiveMath'

export default function usePerspectiveMath(box, vps) {
  return useMemo(() => {
    if (!box || !vps) return null
    return box.mode === '1pt'
      ? compute1pt(box, vps.vp1)
      : compute2pt(box, vps.vpL, vps.vpR)
  }, [box, vps])
}
