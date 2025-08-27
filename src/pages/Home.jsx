import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext.jsx';
import { Link } from 'react-router-dom';
import AnimatedButton from '../components/AnimatedButton.jsx';

function HeroShape({ className = '', path, color = '#6366f1', delay = 0 }) {
  return (
    <motion.svg
      viewBox="0 0 200 200"
      className={`absolute ${className}`}
      initial={{ opacity: 0, rotate: -10, scale: 0.9 }}
      animate={{ opacity: 0.8, rotate: 0, scale: 1 }}
      transition={{ duration: 1.2, delay }}
    >
      <path d={path} fill={color} opacity="0.15" />
    </motion.svg>
  );
}

export default function Home() {
  const { user, isAdmin } = useAuth();

  return (
    <div className="relative">
      <HeroShape
        className="-top-12 -left-10 w-64 h-64"
        color="#A78BFA"
        delay={0.1}
        path="M35,-60.5C48.1,-54,62.9,-49.3,71.1,-38.6C79.3,-28,81,-11.5,79.2,4.2C77.4,20,72.1,35,61.2,47.7C50.3,60.5,33.8,71.1,16.5,73.3C-0.9,75.5,-18,69.3,-33,60.1C-47.9,50.8,-60.8,38.4,-67.3,22.5C-73.8,6.6,-73.9,-12.8,-65.9,-27.6C-58,-42.5,-41.9,-52.9,-26.6,-59.8C-11.3,-66.6,3.3,-69.9,16.3,-67.3C29.4,-64.8,41,-56.9,35,-60.5Z"
      />
      <HeroShape
        className="top-28 -right-8 w-72 h-72"
        color="#60A5FA"
        delay={0.3}
        path="M44.4,-65.8C57.3,-58.1,67.9,-47.3,73.6,-34.4C79.3,-21.6,80.2,-6.8,78.7,7.1C77.1,20.9,73,33.8,65.4,45.8C57.8,57.7,46.7,68.6,33.6,73.4C20.6,78.1,10.3,76.8,-2.6,81.1C-15.6,85.5,-31.2,95.6,-45.4,93.2C-59.6,90.9,-72.3,76.1,-76.5,59.4C-80.6,42.6,-76.2,23.9,-73.8,7C-71.4,-9.8,-71,-24.9,-65,-37.1C-59.1,-49.3,-47.7,-58.6,-35.1,-66.3C-22.5,-74,-11.2,-80,1.1,-81.6C13.5,-83.2,27,-80.4,44.4,-65.8Z"
      />
      <div className="grid lg:grid-cols-2 gap-8 items-center mt-6">
        <motion.div
          initial={{ y: 12, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="card"
        >
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight">
            Bienvenido{user?.nombre ? `, ${user.nombre}` : ''} 👋
          </h1>
          <p className="text-white/70 mt-3">
            Este es tu panel central. Gestioná productos y usuarios con seguridad por roles.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link to="/productos"><AnimatedButton>Ver Productos</AnimatedButton></Link>
            <Link to="/usuarios"><button className="btn btn-outline">Usuarios</button></Link>
            {isAdmin && (
              <Link to="/admin">
                <button className="btn btn-outline">Panel Admin</button>
              </Link>
            )}
          </div>
          <div className="mt-6 grid grid-cols-2 md:grid-cols-3 gap-4">
            <Stat label="Rol" value={user?.role || '—'} />
            <Stat label="Sesión" value={user ? 'Activa' : 'N/D'} />
            <Stat label="Seguridad" value="JWT + Roles" />
          </div>
        </motion.div>

        <motion.div
          initial={{ scale: 0.98, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="card relative overflow-hidden"
        >
          <div className="absolute inset-0 pointer-events-none">
            <motion.div
              className="absolute -inset-24 rounded-full bg-gradient-to-tr from-indigo-500/10 to-emerald-400/10"
              animate={{ rotate: 360 }}
              transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
            />
          </div>
          <h2 className="text-xl font-semibold">Accesos rápidos</h2>
          <div className="mt-4 grid sm:grid-cols-2 gap-4">
            <QuickCard title="Catálogo" desc="Explorá y administrá productos" to="/productos" />
            <QuickCard title="Usuarios" desc="Roles y permisos" to="/usuarios" />
            <QuickCard title="Admin" desc="Herramientas avanzadas" to="/admin" adminOnly />
            <QuickCard title="Docs API" desc="Endpoints y ejemplos" to="#" disabled />
          </div>
        </motion.div>
      </div>
    </div>
  );
}

function Stat({ label, value }) {
  return (
    <div className="glass rounded-xl p-4 border border-white/10">
      <div className="text-xs uppercase tracking-wider text-white/50">{label}</div>
      <div className="text-lg font-semibold">{value}</div>
    </div>
  );
}

function QuickCard({ title, desc, to, adminOnly = false, disabled = false }) {
  const { isAdmin } = useAuth();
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
  if (adminOnly && !isAdmin) return (
    <div className="p-4 rounded-xl border border-white/10 opacity-40">
      <h3 className="font-semibold">{title}</h3>
      <p className="text-sm text-white/60 mt-1">Solo admin</p>
    </div>
  );
  if (to === '#') return content;
  return <Link to={to}>{content}</Link>;
}