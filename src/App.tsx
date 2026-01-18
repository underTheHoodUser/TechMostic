import { CssBaseline, ThemeProvider, useTheme } from "@mui/material"
import {App as AboutPage} from './About/App'
function App() {
  const theme = useTheme()
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <AboutPage />
    </ThemeProvider>

  )
}

export default App
