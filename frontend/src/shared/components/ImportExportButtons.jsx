import { FileDown, FileUp } from 'lucide-react'
import Button from '@/shared/components/Button'

// Shows only the buttons whose handler is given.
function ImportExportButtons({ exporting, onImport, onExport }) {
  return (
    <>
      {onImport && (
        <Button variant="header" onClick={onImport}>
          <FileUp size={16} />
          Import
        </Button>
      )}
      {onExport && (
        <Button variant="header" onClick={onExport} loading={exporting}>
          {!exporting && <FileDown size={16} />}
          Export
        </Button>
      )}
    </>
  )
}

export default ImportExportButtons
