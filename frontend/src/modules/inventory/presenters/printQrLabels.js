const PRINT_STYLES = `
  @page { margin: 10mm; }
  body { margin: 0; font-family: Arial, sans-serif; color: #000; }
  .label { display: inline-block; box-sizing: border-box; width: 58mm; padding: 3mm; margin: 0 2mm 2mm 0;
    border: 1px dashed #999; text-align: center; break-inside: avoid; vertical-align: top; }
  img { width: 40mm; height: 40mm; }
  p { margin: 1mm 0 0; font-size: 9pt; overflow-wrap: anywhere; }
  .name { font-weight: bold; }
`

function createLabelElement(doc, label) {
  const element = doc.createElement('div')
  element.className = 'label'
  const image = doc.createElement('img')
  image.src = label.image
  element.append(image)

  const lines = [
    [label.partName, 'name'],
    [`${label.partCode} · Qty ${label.qty}`, ''],
    [label.serial, ''],
  ]
  for (const [text, className] of lines) {
    const line = doc.createElement('p')
    line.className = className
    line.textContent = text
    element.append(line)
  }
  return element
}

// Prints from a hidden frame so only the labels, not the whole page, go to paper.
export async function printQrLabels(labels) {
  const frame = document.createElement('iframe')
  frame.style.cssText = 'position:fixed;width:0;height:0;border:0'
  document.body.append(frame)

  const doc = frame.contentDocument
  const style = doc.createElement('style')
  style.textContent = PRINT_STYLES
  doc.head.append(style)
  doc.body.append(...labels.map((label) => createLabelElement(doc, label)))

  await Promise.all(Array.from(doc.images, (image) => image.decode()))
  frame.contentWindow.addEventListener('afterprint', () => frame.remove())
  frame.contentWindow.print()
}
