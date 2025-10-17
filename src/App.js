import React from 'react';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { CompaniesProvider } from './context/CompaniesContext';
import Header from './components/Header';
import FilterBar from './components/FilterBar';
import CompanyList from './components/CompanyList';
import './App.css';

const theme = createTheme({
  palette: {
    primary: {
      main: '#1976d2',
    },
    secondary: {
      main: '#dc004e',
    },
  },
});

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <CompaniesProvider>
        <div className="App">
          <Header />
          <FilterBar />
          <CompanyList />
        </div>
      </CompaniesProvider>
    </ThemeProvider>
  );
}

export default App;
