import { useState } from 'react'
import { showToast } from 'src/components/Elements/Toast'
import { Button, ConfirmModal } from 'src/components/Elements'
import { useAuth } from 'src/features/auth'
import { useDeleteAccount } from 'src/features/auth/api/deleteAccount'
import { trackUserDelete } from 'src/lib/analytics'
import { SettingsField } from '../ui'

export const DeleteAccount = () => {
  const deleteAccountMutation = useDeleteAccount()
  const { user, logout } = useAuth()
  const [confirmDelete, setConfirmDelete] = useState(false)

  if (!user) {
    return null
  }

  const onDeleteAccount = () => {
    deleteAccountMutation
      .mutateAsync({
        userId: user.id,
      })
      .then(() => {
        logout()
        trackUserDelete()
        showToast('Account deleted successfully', {
          variant: 'success',
        })
      })
      .catch(() => {
        showToast('Failed to delete account', {
          variant: 'error',
        })
      })
  }

  return (
    <SettingsField
      title={
        <>
          Delete account?
          <br />
          <span className="mt-3 block text-xs">
            This action is irreversible and will delete all your data. Proceed with caution.
          </span>
        </>
      }>
      <ConfirmModal
        showModal={confirmDelete}
        title="Confirm delete account"
        description="Are you sure you want to delete your account? This action is irreversible and will delete all your data including your streaks and settings."
        onClose={() => setConfirmDelete(false)}
        onConfirm={onDeleteAccount}
      />

      <Button
        size="small"
        onClick={() => setConfirmDelete(true)}
        isLoading={deleteAccountMutation.isLoading}>
        Delete account
      </Button>
    </SettingsField>
  )
}
