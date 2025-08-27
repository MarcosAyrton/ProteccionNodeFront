import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext.jsx';
import { PrivateRoute, PublicRoute } from './routes/RouteGuarding.jsx';
import Navbar from './components/Navbar.jsx';
import { ToastProvider } from './components/Toast.jsx';
import "./App.css"

import Home from './pages/Home.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import Productos from './pages/Productos.jsx';
import Usuarios from './pages/Usuarios.jsx';
import AdminPanel from './pages/AdminPanel.jsx';

export default function App() {
  return (
    <AuthProvider>
      <ToastProvider>
        <BrowserRouter>
          <Navbar />
          <main className="max-w-6xl mx-auto px-4 py-6">
            <Routes>
              <Route element={<PublicRoute />}>
                <Route path="/inicio-sesion" element={<Login />} />
                <Route path="/registro" element={<Register />} />
              </Route>

              <Route element={<PrivateRoute />}>
                <Route path="/" element={<Home />} />
                <Route path="/productos/*" element={<Productos />} />
                <Route path="/usuarios/*" element={<Usuarios />} />
                <Route path="/admin" element={<AdminPanel />} />
              </Route>
            </Routes>
          </main>
        </BrowserRouter>
      </ToastProvider>
    </AuthProvider>
  );
}
