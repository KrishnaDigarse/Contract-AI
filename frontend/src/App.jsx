import { Routes, Route, Navigate } from 'react-router-dom'
import { useAuth } from '@clerk/react'
import LandingPage from './pages/LandingPage'
import Application from './pages/Application'

function App() {
  const { isLoaded, isSignedIn } = useAuth()

  if (!isLoaded) {
    return <div className="min-h-screen bg-background text-foreground flex items-center justify-center">Loading...</div>
  }

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/30">
      <Routes>
        <Route path="/" element={
          isSignedIn ? <Navigate to="/app" replace /> : <LandingPage />
        } />
        <Route path="/app" element={
          isSignedIn ? <Application /> : <Navigate to="/" replace />
        } />
      </Routes>
    </div>
  )
}

export default App
