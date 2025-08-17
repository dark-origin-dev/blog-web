import { Box, createTheme, CssBaseline, ThemeProvider } from '@mui/material';
import { Route, BrowserRouter as Router, Routes } from 'react-router';
import ThemeToggleButton from './components/ThemeToggleButton';
import DashboardPage from './pages/DashboardPage';
import PostViewPage from './pages/PostViewPage';

const theme = createTheme({
  colorSchemes: {
    dark: true,
  },
});

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ textAlign: 'right', p: 1 }}>
        <ThemeToggleButton />
      </Box>
      <Router>
        <Routes>
          <Route path="/" element={<DashboardPage />} />
          <Route path="/post/:postId" element={<PostViewPage />} />
        </Routes>
      </Router>
    </ThemeProvider>
  );
}

export default App;