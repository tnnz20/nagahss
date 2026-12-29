export function useCollabModal() {
  const isOpen = useState<boolean>('collab-modal-open', () => false)

  return {
    isOpen,
    openCollabModal: () => {
      isOpen.value = true
    },
    closeCollabModal: () => {
      isOpen.value = false
    }
  }
}
