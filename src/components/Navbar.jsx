import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext.jsx';

function RoleBadge({ role }) {
  if (!role) return null;
  const map = {
    admin: 'badge-admin',
    moderador: 'badge-mod',
    cliente: 'badge-cli',
  };
  const label = role?.[0]?.toUpperCase() + role?.slice(1);
  return <span className={`badge ${map[role] || 'badge-cli'}`}>{label}</span>;
}

export default function Navbar() {
  const { token, user, logout, isAdmin } = useAuth();
  const location = useLocation();
  const NavLink = ({ to, children }) => {
    const active = location.pathname === to || location.pathname.startsWith(to + '/');
    return (
      <Link
        to={to}
        className={`px-3 py-2 rounded-lg transition ${active ? 'bg-white/10' : 'hover:bg-white/5'}`}
      >
        {children}
      </Link>
    );
  };

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="sticky top-0 z-50 backdrop-blur supports-[backdrop-filter]:bg-gray-900/50 border-b border-white/10"
    >
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center gap-3">
        <div className="flex items-center gap-2">
          <svg width="28" height="28" viewBox="0 0 24 24" className="text-indigo-400">
            <path fill="currentColor" d="M12 2L2 7l10 5l10-5z" opacity=".4"></path>
            <path fill="currentColor" d="M2 17l10 5l10-5M2 12l10 5l10-5"></path>
          </svg>
          <span className="font-semibold">ShopX</span>
        </div>

        <div className="flex-1 flex items-center gap-1">
          <NavLink to="/">Inicio</NavLink>
          {token ? (
            <>
              <NavLink to="/productos">Productos</NavLink>
              <NavLink to="/usuarios">Usuarios</NavLink>
              {isAdmin && <NavLink to="/admin">Panel Admin</NavLink>}
            </>
          ) : null}
        </div>

        {!token ? (
          <div className="flex items-center gap-2">
            <NavLink to="/inicio-sesion">Login</NavLink>
            <NavLink to="/registro">Registro</NavLink>
          </div>
        ) : (
          <div className="flex items-center gap-3">
            <RoleBadge role={user?.role} />
            <span className="text-sm text-white/70">{user?.nombre || user?.email}</span>
            <button onClick={logout} className="btn btn-outline">Logout</button>
          </div>
        )}
      </div>
    </motion.nav>
  );
}
