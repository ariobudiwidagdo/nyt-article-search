import { ThemeProvider, CssBaseline } from '@mui/material'
import theme from './theme/theme'
import './App.css'

// Import komponen
import Header from './components/Header'
import HomePage from './components/HomePage'
import { Box } from '@mui/material'

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          minHeight: '100vh',
        }}
      >
        <Header />
        <Box component="main" sx={{ flexGrow: 1 }}>
          <HomePage />
        </Box>
      </Box>
    </ThemeProvider>
  )
}

export default App
