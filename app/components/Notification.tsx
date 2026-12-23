'use client'

import { useNotification } from './NotificationContext'

export default function Notification() {
  const { message, type } = useNotification()

  if (!message) return null

  return (
    <div
      data-testid='notification'
      role={type === 'success' ? 'status' : 'alert'}
      className={`mb-2.5 rounded px-4 py-2.5 text-white ${type === 'success' ? 'bg-green-700' : 'bg-red-700'}`}
    >
      {message}
    </div>
  )
}
