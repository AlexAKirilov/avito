import React from 'react';
import { Routes, Route, Navigate, Link, useLocation } from 'react-router-dom';
import { AppBar, Tabs, Tab, Container } from '@mui/material';
import AdListPage from './pages/AdListPage/AdListPage';
import AdDetailPage from './pages/AdDetailPage/AdDetailPage';
import StatsPage from './pages/StatsPage/StatsPage';

function App() {
  const location = useLocation();
  
  return (
    <div>
      <AppBar position="static">
        <Tabs value={location.pathname.startsWith('/list') ? 0 : location.pathname.startsWith('/stats') ? 1 : 0}>
          <Tab label="Список объявлений" component={Link} to="/list" value="/list" />
          <Tab label="Аналитика" component={Link} to="/stats" value="/stats" />
        </Tabs>
      </AppBar>
      
      <Container maxWidth="xl" style={{ marginTop: 20 }}>
        <Routes>
          <Route path="/" element={<Navigate to="/list" />} />
          <Route path="/list" element={<AdListPage />} />
          <Route path="/item/:id" element={<AdDetailPage />} />
          <Route path="/stats" element={<StatsPage />} />
        </Routes>
      </Container>
    </div>
  );
}

export default App;

