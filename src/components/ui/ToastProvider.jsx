import { Toaster } from 'react-hot-toast';

function ToastProvider() {
  return (
    <Toaster
      position="top-right"
      toastOptions={{
        style: {
          borderRadius: '12px',
          border: '1px solid #e2e8f0',
          background: '#ffffff',
          color: '#0f172a',
          fontWeight: 600,
        },
      }}
    />
  );
}

export default ToastProvider;
