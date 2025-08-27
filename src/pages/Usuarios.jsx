import { useEffect, useMemo, useState } from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import { api } from '../lib/api.js';
import { useToasts } from '../components/Toast.jsx';

const ROLES = ['admin', 'moderador', 'cliente'];

export default function Usuarios() {
  const { token, isAdmin } = useAuth();
  const client = api(token);
  const toast = useToasts();

  const [users, setUsers] = useState([]);
  const [saving, setSaving] = useState({});
  const [filter, setFilter] = useState('');

  const load = async () => {
    try {
      const res = await client.get('/usuarios');
      setUsers(res.data ?? res);
    } catch (e) {
      toast.error(e.message);
    }
  };

  useEffect(() => { load(); }, []);

  const filtered = useMemo(() => {
    const q = filter.trim().toLowerCase();
    if (!q) return users;
    return users.filter((u) =>
      [u.nombre, u.email, u.role].some((x) => String(x ?? '').toLowerCase().includes(q))
    );
  }, [users, filter]);

  const changeRoleLocal = (id, role) => {
    setUsers((prev) => prev.map((u) => (u.id === id ? { ...u, role } : u)));
  };

  const saveRole = async (id, role) => {
    if (!isAdmin) return;
    setSaving((s) => ({ ...s, [id]: true }));
    try {
      await client.patch(`/usuarios/${id}/role`, { role });
      toast.success('Rol actualizado');
    } catch (e) {
      toast.error(e.message);
      await load(); // revertir
    } finally {
      setSaving((s) => ({ ...s, [id]: false }));
    }
  };

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-bold">Usuarios</h1>
        <input
          className="input max-w-xs"
          placeholder="Buscar por nombre, email o rol..."
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        />
      </div>
      <div className="overflow-x-auto">
        <table className="table">
          <thead className="text-white/70">
            <tr>
              <th className="th">ID</th>
              <th className="th">Nombre</th>
              <th className="th">Email</th>
              <th className="th">Rol</th>
              {isAdmin && <th className="th">Acciones</th>}
            </tr>
          </thead>
          <tbody>
            {filtered.map((u) => (
              <tr key={u.id} className="hover:bg-white/5">
                <td className="td">{u.id}</td>
                <td className="td">{u.nombre}</td>
                <td className="td">{u.email}</td>
                <td className="td">
                  {isAdmin ? (
                    <select
                      className="select"
                      value={u.role}
                      onChange={(e) => changeRoleLocal(u.id, e.target.value)}
                    >
                      {ROLES.map((r) => (
                        <option key={r} value={r}>{r}</option>
                      ))}
                    </select>
                  ) : (
                    <span className="badge badge-cli">{u.role}</span>
                  )}
                </td>
                {isAdmin && (
                  <td className="td">
                    <button
                      className="btn btn-primary btn-sm"
                      disabled={saving[u.id]}
                      onClick={() => saveRole(u.id, users.find((x) => x.id === u.id).role)}
                    >
                      {saving[u.id] ? 'Guardando...' : 'Guardar'}
                    </button>
                  </td>
                )}
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td className="td text-center text-white/60" colSpan={isAdmin ? 5 : 4}>
                  Sin resultados
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}