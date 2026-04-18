import { exportPng, exportSvg } from '../utils/export'

export default function useExport(svgRef) {
  return {
    exportPng: () => svgRef?.current && exportPng(svgRef.current),
    exportSvg: () => svgRef?.current && exportSvg(svgRef.current),
  }
}
