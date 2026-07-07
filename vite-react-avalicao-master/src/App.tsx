import './App.css'
import Router from './routes'
import { MusicProvider } from './contexts/MusicContext'

function App() {

  return (
    <MusicProvider>
      <Router />
    </MusicProvider>
  )
}

export default App
