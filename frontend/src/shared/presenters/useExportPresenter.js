import { useState } from 'react'
import { apiClient } from '@/shared/services/apiClient'
import { useToast } from '@/shared/hooks/useToast'
import { buildExportSheet } from '@/shared/models/exportSheet.model'

function getToday() {
  return new Date().toLocaleDateString('en-CA') // YYYY-MM-DD in local time
}

// Downloads everything, not only what the page's filters show.
export function useExportPresenter({ endpoint, fileName, columns }) {
  const { showSuccess, showError, showInfo } = useToast()
  const [exporting, setExporting] = useState(false)

  const handleExport = async () => {
    setExporting(true)
    try {
      const [{ data: items }, { default: writeExcelFile }] = await Promise.all([
        apiClient.get(endpoint),
        import('write-excel-file/browser'),
      ])
      if (items.length === 0) {
        showInfo('There is nothing to export yet.')
        return
      }
      const sheet = buildExportSheet(items, columns)
      await writeExcelFile(sheet.data, { columns: sheet.columns, stickyRowsCount: 1 }).toFile(
        `${fileName}-${getToday()}.xlsx`,
      )
      showSuccess(`Exported ${items.length} row(s) to Excel.`)
    } catch (err) {
      showError(err.message || 'Export failed.')
    } finally {
      setExporting(false)
    }
  }

  return { exporting, onExport: handleExport }
}
