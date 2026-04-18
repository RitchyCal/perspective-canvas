import { screenToSvg, deltaToSvg } from '../utils/perspectiveMath'

export default function useSvgCoords(svgRef) {
  return {
    screenToSvg: (clientX, clientY) => {
      if (!svgRef?.current) return { x: clientX, y: clientY }
      return screenToSvg(clientX, clientY, svgRef.current)
    },
    deltaToSvg: (dx, dy) => {
      if (!svgRef?.current) return { dx, dy }
      return deltaToSvg(dx, dy, svgRef.current)
    },
  }
}
