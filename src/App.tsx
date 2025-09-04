import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout/Layout';
import Dashboard from './pages/Dashboard';
import Students from './pages/Students';
import Plans from './pages/Plans';
import Rooms from './pages/Rooms';
import Professionals from './pages/Professionals';
import StudioSettings from './pages/StudioSettings';
import Enrollments from './pages/Enrollments';
import NotFound from './pages/NotFound';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="students" element={<Students />} />
          <Route path="plans" element={<Plans />} />
          <Route path="rooms" element={<Rooms />} />
          <Route path="professionals" element={<Professionals />} />
          <Route path="settings/studio" element={<StudioSettings />} />
          <Route path="enrollments" element={<Enrollments />} />
          <Route path="attendance" element={<div className="p-8 text-center text-gray-500">Página de Frequência em desenvolvimento</div>} />
          <Route path="schedule" element={<div className="p-8 text-center text-gray-500">Página de Agenda em desenvolvimento</div>} />
          <Route path="financial" element={<div className="p-8 text-center text-gray-500">Página Financeira em desenvolvimento</div>} />
          <Route path="reports" element={<div className="p-8 text-center text-gray-500">Página de Relatórios em desenvolvimento</div>} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
