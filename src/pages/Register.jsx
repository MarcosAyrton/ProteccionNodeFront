import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../lib/api.js';
import { useToasts } from '../components/Toast.jsx';
import { motion } from 'framer-motion';
import AnimatedButton from '../components/AnimatedButton.jsx';

export default function Register() {
  const [form, setForm] = useState({ nombre: '', email: '', edad: '', contrasenia: '' });
  const [loading, setLoading] = useState(false);
  const toast = useToasts();
  const navigate = useNavigate();

  const onChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api().post('/auth/register', {
        nombre: form.nombre,
        email: form.email,
        edad: Number(form.edad || 0),
        contrasenia: form.contrasenia,
      });
      toast.success('Registro exitoso. Ahora podés iniciar sesión.');
      navigate('/inicio-sesion');
    } catch (err) {
      toast.error(err.message);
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
        className="card"
      >
        <h1 className="text-2xl font-bold">Crear cuenta</h1>
        <p className="text-white/60 mt-1">Completá tus datos para registrarte.</p>
        <div className="mt-5 space-y-3">
          <input className="input" name="nombre" placeholder="Nombre" value={form.nombre} onChange={onChange} />
          <input className="input" name="email" placeholder="Email" value={form.email} onChange={onChange} />
          <input className="input" name="edad" placeholder="Edad" type="number" value={form.edad} onChange={onChange} />
          <input className="input" name="contrasenia" placeholder="Contraseña" type="password" value={form.contrasenia} onChange={onChange} />
        </div>
        <div className="mt-5 flex items-center gap-3">
          <AnimatedButton disabled={loading}>{loading ? 'Creando...' : 'Registrarme'}</AnimatedButton>
          <Link to="/inicio-sesion" className="btn btn-outline">Ya tengo cuenta</Link>
        </div>
      </motion.form>
    </div>
  );
}