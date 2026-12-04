import Login from './pages/Login.jsx';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './Layout';
import Dashboard from './pages/DashboardTemp.jsx';
import Compliance from './pages/Compliance';
import Audit from './pages/Audit.jsx';
import Settings from './pages/Settings.jsx';
function Placeholder({ title }) {
  return <div style={{ padding: 30 }}><h1>{title}</h1><p>Coming soon.</p></div>;
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route element={<Layout />}>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/compliance" element={<Compliance />} />
          <Route path="/audit" element={<Audit />} />
         <Route path="/settings" element={<Settings />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;