import { Routes, Route } from 'react-router-dom';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Praticar from './pages/Praticar';
import Trilhas from './pages/Trilhas';
import Desempenho from './pages/Desempenho';
import Layout from './components/Layout';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Login />} />
      <Route element={<Layout />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/praticar" element={<Praticar />} />
        <Route path="/trilhas" element={<Trilhas />} />
        <Route path="/desempenho" element={<Desempenho />} />
      </Route>
    </Routes>
  );
}

export default App;
