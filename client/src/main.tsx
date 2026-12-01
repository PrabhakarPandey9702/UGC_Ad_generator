import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App'
import { BrowserRouter } from 'react-router-dom'
import { ClerkProvider } from '@clerk/react'
import { dark } from '@clerk/themes'

createRoot(document.getElementById('root')!).render(
  <ClerkProvider
    appearance={{
      theme: dark,
      variables: {
        colorPrimary: '#4f39f6',
        colorTextOnPrimaryBackground: '#ffffff',
      },
    }}
  >
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </ClerkProvider>
)