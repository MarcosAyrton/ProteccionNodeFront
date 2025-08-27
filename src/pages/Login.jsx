import { useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { api } from '../lib/api.js';
import { useToasts } from '../components/Toast.jsx';
import { motion } from 'framer-motion';
import AnimatedButton from '../components/AnimatedButton.jsx';

function decodeJwtPayload(token) {
  try {
    const base64Url = token.split('.')[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split('')
        .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
        .join('')
    );
    return JSON.parse(jsonPayload);
  } catch {
    return null;
  }
}

export default function Login() {
  const [email, setEmail] = useState('');
  const [contrasenia, setContrasenia] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const toast = useToasts();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/';

  const onSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      // 1) Loguear y obtener token del backend
      const res = await api().post('/auth/login', { email, contrasenia });
      const token = res.token;
      if (!token) throw new Error('No se recibió token');

      // 2) Decodificar JWT para extraer id y role
      const payload = decodeJwtPayload(token);
      const id = payload?.id;
      let role = payload?.role || null;
      let nombre = res.nombre || null;

      // 3) Si falta role o nombre, consultar al backend con el token
      if (!role || !nombre) {
        const client = api(token);
        if (!id) {
          // Si no hay id en el token, intentar /usuarios (o un /me si existe)
          try {
            const me = await client.get('/usuarios'); // Ajustá si tenés /auth/me
            // Este fallback es opcional y depende de tus endpoints
          } catch {
            /* ignorar, seguiremos con defaults si no hay endpoint */
          }
        } else {
          try {
            const userFromApi = await client.get(`/usuarios/${id}`);
            role = role || userFromApi?.role || null;
            nombre = nombre || userFromApi?.nombre || null;
          } catch {
            /* si falla, seguimos con lo que haya */
          }
        }
      }

      // 4) Armar usuario fiable
      const user = {
        id,
        email,
        role: role || 'cliente', // fallback si el back no lo provee
        nombre: nombre || email.split('@')[0],
      };

      // 5) Guardar en contexto
      login({ token, user });

      toast.success('Inicio de sesión exitoso');
      navigate(from, { replace: true });
    } catch (err) {
      toast.error(err.message || 'Error de inicio de sesión');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-md">
      <motion.form
        onSubmit={onSubmit}
        initial={{ y: 12, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="card glass"
      >
        <h1 className="text-2xl font-bold">Iniciar sesión</h1>
        <p className="text-white/60 mt-1">Ingresá tus credenciales para continuar.</p>
        <div className="mt-5 space-y-3">
          <input className="input" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
          <input className="input" placeholder="Contraseña" type="password" value={contrasenia} onChange={(e) => setContrasenia(e.target.value)} />
        </div>
        <div className="mt-5 flex items-center gap-3">
          <AnimatedButton disabled={loading}>{loading ? 'Ingresando...' : 'Ingresar'}</AnimatedButton>
          <Link to="/registro" className="btn btn-outline">Crear cuenta</Link>
        </div>
      </motion.form>
    </div>
  );
}
