import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ExpenseProvider } from './context/ExpenseContext';
import Layout from './components/layout/Layout';
import ReportsList from './pages/ReportsList';
import ReportDetails from './pages/ReportDetails';

const App = () => {
  return (
    <ExpenseProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<ReportsList />} />
            <Route path="report/:id" element={<ReportDetails />} />
          </Route>
        </Routes>
      </Router>
    </ExpenseProvider>
  );
};

export default App;