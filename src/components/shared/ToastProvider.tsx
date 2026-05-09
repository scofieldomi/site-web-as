'use client'

import { Toaster } from 'react-hot-toast'

export default function ToastProvider() {
  return (
    <Toaster
      position="top-right"
      toastOptions={{
        duration: 4000,
        style: {
          background: '#1A1A1A',
          color: '#F5F5F5',
          border: '1px solid rgba(249, 115, 22, 0.3)',
          borderRadius: '10px',
          fontSize: '14px',
        },
        success: {
          iconTheme: { primary: '#F97316', secondary: '#F5F5F5' },
        },
        error: {
          iconTheme: { primary: '#EF4444', secondary: '#F5F5F5' },
        },
      }}
    />
  )
}
