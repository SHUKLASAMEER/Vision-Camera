import { useCallback, useState } from 'react'

// Usage: const { confirm, dialogProps } = useConfirmDialog()
// const ok = await confirm({ title, message }); if (!ok) return
// Render <ConfirmDialog {...dialogProps} /> once per view.
export function useConfirmDialog() {
  const [state, setState] = useState({ open: false, title: '', message: '', resolve: null })
  const [loading, setLoading] = useState(false)

  const confirm = useCallback(({ title, message }) => {
    return new Promise((resolve) => {
      setState({ open: true, title, message, resolve })
    })
  }, [])

  const handleConfirm = () => {
    state.resolve?.(true)
    setState((prev) => ({ ...prev, open: false }))
  }

  const handleCancel = () => {
    state.resolve?.(false)
    setState((prev) => ({ ...prev, open: false }))
  }

  return {
    confirm,
    loading,
    setLoading,
    dialogProps: {
      open: state.open,
      title: state.title,
      message: state.message,
      loading,
      onConfirm: handleConfirm,
      onCancel: handleCancel,
    },
  }
}
