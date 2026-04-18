export function exportPng(svgEl) {
  const serializer = new XMLSerializer()
  const svgStr = serializer.serializeToString(svgEl)
  const blob = new Blob([svgStr], { type: 'image/svg+xml' })
  const url = URL.createObjectURL(blob)
  const img = new Image()
  const scale = 2

  img.onload = () => {
    const canvas = document.createElement('canvas')
    canvas.width  = svgEl.clientWidth  * scale
    canvas.height = svgEl.clientHeight * scale
    const ctx = canvas.getContext('2d')
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height)
    URL.revokeObjectURL(url)

    canvas.toBlob(pngBlob => {
      const a = document.createElement('a')
      a.href = URL.createObjectURL(pngBlob)
      a.download = 'perspective-reference.png'
      a.click()
      setTimeout(() => URL.revokeObjectURL(a.href), 1000)
    }, 'image/png')
  }

  img.src = url
}

export function exportSvg(svgEl) {
  const clone = svgEl.cloneNode(true)
  const serializer = new XMLSerializer()
  const svgStr = '<?xml version="1.0" encoding="UTF-8"?>\n' + serializer.serializeToString(clone)
  const blob = new Blob([svgStr], { type: 'image/svg+xml' })
  const a = document.createElement('a')
  a.href = URL.createObjectURL(blob)
  a.download = 'perspective-reference.svg'
  a.click()
  setTimeout(() => URL.revokeObjectURL(a.href), 1000)
}
