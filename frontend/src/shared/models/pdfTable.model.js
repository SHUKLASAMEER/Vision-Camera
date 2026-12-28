import { matchHeader } from './importRows.model.js'

// Distances are relative to the text height, so they work for any font size.
const SAME_LINE = 0.5
const SAME_CELL_GAP = 0.6
const WRAPPED_LINE_GAP = 1.7

// A PDF has no table, only pieces of text with positions. Pieces at the same
// height form a line; pieces close together on a line form a cell.
export function toLines(items) {
  const pieces = items
    .filter((item) => item.str.trim() && item.height > 0)
    .sort((a, b) => b.y - a.y || a.x - b.x)

  const lines = []
  for (const piece of pieces) {
    const line = lines.at(-1)
    if (line && Math.abs(line.y - piece.y) <= piece.height * SAME_LINE) line.pieces.push(piece)
    else lines.push({ y: piece.y, height: piece.height, pieces: [piece] })
  }

  return lines.map(({ y, height, pieces: linePieces }) => {
    const cells = []
    for (const piece of [...linePieces].sort((a, b) => a.x - b.x)) {
      const last = cells.at(-1)
      const gap = last ? piece.x - last.end : Infinity
      if (gap <= piece.height * SAME_CELL_GAP) {
        const space = gap > piece.height * 0.1 && !last.text.endsWith(' ') ? ' ' : ''
        last.text += space + piece.str
        last.end = piece.x + piece.width
      } else cells.push({ text: piece.str, start: piece.x, end: piece.x + piece.width })
    }
    return { y, height, cells }
  })
}

function getDistance(cell, column) {
  const overlap = Math.min(cell.end, column.end) - Math.max(cell.start, column.start)
  if (overlap > 0) return -overlap
  return Math.min(Math.abs(cell.start - column.start), Math.abs(cell.end - column.end), -overlap)
}

// Titles are often centred over left-aligned text, so a title alone doesn't
// show how wide its column is. Lines that fill every column do.
function measureColumns(header, lines) {
  const fullLines = lines.filter((line) => line.cells.length === header.length)
  return header.map((title, index) => ({
    start: Math.min(title.start, ...fullLines.map((line) => line.cells[index].start)),
    end: Math.max(title.end, ...fullLines.map((line) => line.cells[index].end)),
  }))
}

function toRow(cells, columns) {
  if (cells.length === columns.length) return cells.map((cell) => cell.text)
  const row = columns.map(() => '')
  for (const cell of cells) {
    const distances = columns.map((column) => getDistance(cell, column))
    const index = distances.indexOf(Math.min(...distances))
    row[index] = `${row[index]} ${cell.text}`.trim()
  }
  return row
}

// A long value continues on a close line below. Such a line has nothing in the
// anchor column (for example quantity), which every real row fills.
function isContinuation(line, row, previous, anchorIndex) {
  return (
    previous !== null &&
    anchorIndex !== -1 &&
    previous.y - line.y <= line.height * WRAPPED_LINE_GAP &&
    !row[anchorIndex] &&
    Boolean(previous.row[anchorIndex]) &&
    line.cells.length < previous.cellCount
  )
}

function toRows(lines, columns, anchorIndex) {
  const rows = []
  let previous = null
  for (const line of lines) {
    const row = toRow(line.cells, columns)
    if (isContinuation(line, row, previous, anchorIndex)) {
      const joined = previous.row.map((text, index) => `${text} ${row[index]}`.trim())
      rows[rows.length - 1] = joined
      previous = { ...previous, row: joined, y: line.y }
    } else {
      rows.push(row)
      previous = { row, y: line.y, cellCount: line.cells.length }
    }
  }
  return rows
}

const getTexts = (line) => line.cells.map((cell) => cell.text)

// pages: one array of { str, x, y, width, height } per page. Returns rows of
// cells with the header first, or [] when no header line is found.
export function tableFromPdfPages(pages, schema) {
  const pageLines = pages.map(toLines)
  const headerPage = pageLines.findIndex((lines) => lines.some((line) => matchHeader(getTexts(line), schema)))
  if (headerPage === -1) return []

  const headerIndex = pageLines[headerPage].findIndex((line) => matchHeader(getTexts(line), schema))
  const header = pageLines[headerPage][headerIndex]
  const titles = getTexts(header)
  const bodyPages = [pageLines[headerPage].slice(headerIndex + 1), ...pageLines.slice(headerPage + 1)]
    .map((lines) => lines.filter((line) => !matchHeader(getTexts(line), schema)))

  const columns = measureColumns(header.cells, bodyPages.flat())
  const anchorIndex = matchHeader(titles, schema).indexOf(schema.anchorField)
  return [titles, ...bodyPages.flatMap((lines) => toRows(lines, columns, anchorIndex))]
}
