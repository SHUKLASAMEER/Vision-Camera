import { useExportPresenter } from '@/shared/presenters/useExportPresenter'
import { useImportPresenter } from '@/shared/presenters/useImportPresenter'
import { CLIENT_EXPORT_COLUMNS } from '@/modules/client/models/clientExport.columns'
import { CLIENT_IMPORT_SCHEMA } from '@/modules/client/models/clientImport.schema'

// Import and export for clients, shared by the Add and View pages.
export function useClientFiles({ onImported }) {
  const fileImport = useImportPresenter({ schema: CLIENT_IMPORT_SCHEMA, onImported })
  const fileExport = useExportPresenter({
    endpoint: '/clients',
    fileName: 'clients',
    columns: CLIENT_EXPORT_COLUMNS,
  })
  return {
    importModalProps: fileImport.modalProps,
    fileActions: { ...fileExport, onImport: fileImport.openImport },
  }
}
