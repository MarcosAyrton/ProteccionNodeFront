import { useAuth } from '../context/AuthContext.jsx';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function AdminPanel() {
  const { isAdmin } = useAuth();

  return (
    <div className="grid lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2 card relative overflow-hidden">
        <motion.div
          className="absolute inset-0 pointer-events-none"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <motion.div
            className="absolute -inset-20 rounded-full bg-gradient-to-tr from-indigo-500/10 to-rose-400/10"
            animate={{ rotate: 360 }}
            transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
          />
        </motion.div>
        <h1 className="text-2xl font-bold">Panel de Administración</h1>
        {!isAdmin && <p className="text-rose-300 mt-2">No tenés permisos para ver esta sección.</p>}
        <div className={`mt-6 grid sm:grid-cols-2 gap-4 ${!isAdmin ? 'opacity-40 pointer-events-none' : ''}`}>
          <AdminTile title="Gestión de Productos" desc="Crear, editar y eliminar" to="/productos" />
          <AdminTile title="Gestión de Usuarios" desc="Roles y permisos" to="/usuarios" />
          <AdminTile title="Auditoría" desc="Registros y eventos (próx.)" disabled />
          <AdminTile title="Reportes" desc="Métricas y ventas (próx.)" disabled />
        </div>
      </div>

      <div className="card">
        <h2 className="text-lg font-semibold">Consejos de seguridad</h2>
        <ul className="mt-3 list-disc list-inside text-white/70 space-y-1">
          <li>Usá roles adecuados para tareas sensibles.</li>
          <li>Verificá expiración del token (JWT expira en 1h).</li>
          <li>Mantené ocultos los controles a no-admin en el UI.</li>
        </ul>
        <div className="mt-6">
          <Link to="/usuarios" className="btn btn-primary w-full">Ir a Usuarios</Link>
        </div>
      </div>
    </div>
  );
}

function AdminTile({ title, desc, to, disabled = false }) {
  const content = (
    <div className={`p-4 rounded-xl border border-white/10 ${disabled ? 'opacity-50 pointer-events-none' : 'hover:bg-white/5 transition'}`}>
      <div className="flex items-center justify-between">
        <h3 className="font-semibold">{title}</h3>
        <svg width="18" height="18" viewBox="0 0 24 24" className="text-white/60">
          <path fill="currentColor" d="m14 7l-1.4 1.4l3.2 3.2H6v2h9.8l-3.2 3.2L14 18l6-6z" />
        </svg>
      </div>
      <p className="text-sm text-white/60 mt-1">{desc}</p>
    </div>
  );
  if (disabled || to === '#') return content;
  return <Link to={to}>{content}</Link>;
}