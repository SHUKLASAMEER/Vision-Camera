import { MAX_EXTRA_COLUMNS, parseCsv, rowsFromTable } from '@/shared/models/importRows.model'
import { tableFromPdfPages } from '@/shared/models/pdfTable.model'

const MAX_FILE_BYTES = 10 * 1024 * 1024
const MAX_PDF_PAGES = 100

// Each reader returns a list of tables (one per sheet) of raw cells.
async function readExcel(file) {
  const { default: readExcelFile } = await import('read-excel-file/browser')
  const sheets = await readExcelFile(file)
  return sheets.map((sheet) => sheet.data)
}

async function readCsv(file) {
  return [parseCsv(await file.text())]
}

async function readPdf(file, schema) {
  const [pdfjs, { default: PdfWorker }] = await Promise.all([
    import('pdfjs-dist/legacy/build/pdf.mjs'),
    import('pdfjs-dist/legacy/build/pdf.worker.min.mjs?worker'),
  ])
  const port = new PdfWorker()
  const worker = new pdfjs.PDFWorker({ port })
  const task = pdfjs.getDocument({ data: await file.arrayBuffer(), worker })

  try {
    const pdf = await task.promise
    if (pdf.numPages > MAX_PDF_PAGES) {
      throw new Error(`This PDF has more than ${MAX_PDF_PAGES} pages. Split it and import the parts.`)
    }
    const pages = []
    for (let number = 1; number <= pdf.numPages; number += 1) {
      const page = await pdf.getPage(number)
      const { items } = await page.getTextContent()
      pages.push(
        items.map(({ str, transform, width, height }) => ({
          str,
          x: transform[4],
          y: transform[5],
          width,
          height,
        })),
      )
    }
    if (pages.every((items) => items.every((item) => !item.str.trim()))) {
      throw new Error('This PDF is a scanned picture, so its text cannot be read. Use an Excel file or a PDF saved from software.')
    }
    return [tableFromPdfPages(pages, schema)]
  } catch (error) {
    if (error.name === 'PasswordException') throw new Error('This PDF is locked with a password. Remove the password first.')
    throw error
  } finally {
    await task.destroy()
    worker.destroy()
    port.terminate()
  }
}

export function getRequiredLabels({ fields }) {
  const labels = Object.values(fields)
    .filter((field) => field.required)
    .map((field) => field.label)
  return `${labels.slice(0, -1).join(', ')} and ${labels.at(-1)}`
}

const READERS = { xlsx: readExcel, csv: readCsv, pdf: readPdf }
export const ACCEPTED_FILES = Object.keys(READERS).map((extension) => `.${extension}`).join(',')

export async function readImportFile(file, schema) {
  const extension = file.name.split('.').pop().toLowerCase()
  if (extension === 'xls') {
    throw new Error('Old .xls files are not supported. In Excel, use Save As and choose .xlsx.')
  }
  const read = READERS[extension]
  if (!read) throw new Error('Choose an Excel (.xlsx), CSV or PDF file.')
  if (file.size > MAX_FILE_BYTES) throw new Error('This file is larger than 10 MB.')

  const results = (await read(file, schema)).map((table) => rowsFromTable(table, schema)).filter(Boolean)
  if (results.length === 0) {
    throw new Error(
      `No ${schema.noun} table was found. The file needs column titles such as ${getRequiredLabels(schema)}.`,
    )
  }
  const extraColumns = [...new Set(results.flatMap((result) => result.extraColumns))]
  if (extraColumns.length > MAX_EXTRA_COLUMNS) {
    throw new Error(`This file has ${extraColumns.length} extra columns. Keep at most ${MAX_EXTRA_COLUMNS}.`)
  }
  return {
    extraColumns,
    rows: results.flatMap((result) => result.rows),
    skipped: results.reduce((sum, result) => sum + result.skipped, 0),
  }
}
