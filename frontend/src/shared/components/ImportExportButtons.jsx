import { FileDown, FileUp } from 'lucide-react'
import Button from '@/shared/components/Button'

function ImportExportButtons({ exporting, onImport, onExport }) {
  return (
    <>
      <Button variant="outline" onClick={onImport}>
        <FileUp size={16} />
        Import
      </Button>
      <Button variant="outline" onClick={onExport} loading={exporting}>
        {!exporting && <FileDown size={16} />}
        Export
      </Button>
    </>
  )
}

export default ImportExportButtons
