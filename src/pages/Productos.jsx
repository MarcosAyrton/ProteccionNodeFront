import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import { api } from '../lib/api.js';
import { useToasts } from '../components/Toast.jsx';
import { motion } from 'framer-motion';

export default function Productos() {
  const { token, isAdmin } = useAuth();
  const client = api(token);
  const toast = useToasts();

  const [items, setItems] = useState([]);
  const [form, setForm] = useState({ nombre: '', precio: '', stock: '' });
  const [loading, setLoading] = useState(false);

  const load = async () => {
    try {
      const res = await client.get('/productos');
      setItems(res.data ?? res);
    } catch (e) {
      toast.error(e.message);
    }
  };

  useEffect(() => { load(); }, []);

  const create = async (e) => {
    e.preventDefault();
    if (!isAdmin) return;
    setLoading(true);
    try {
      await client.post('/productos', {
        nombre: form.nombre,
        precio: Number(form.precio || 0),
        stock: Number(form.stock || 0),
      });
      setForm({ nombre: '', precio: '', stock: '' });
      await load();
      toast.success('Producto creado');
    } catch (e) {
      toast.error(e.message); // 403 si no admin
    } finally {
      setLoading(false);
    }
  };

  const eliminar = async (id) => {
    if (!confirm('¿Confirmar eliminación?')) return;
    try {
      await client.del(`/productos/${id}`);
      await load();
      toast.success('Producto eliminado');
    } catch (e) {
      toast.error(e.message);
    }
  };

  return (
    <div className="grid lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2 card">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-2xl font-bold">Productos</h1>
        </div>
        <div className="grid md:grid-cols-2 gap-4">
          {items.map((p, i) => (
            <motion.div
              key={p.id}
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: i * 0.03 }}
              className="glass rounded-xl p-4 border border-white/10"
            >
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-semibold">{p.nombre}</div>
                  <div className="text-sm text-white/60">${Number(p.precio).toFixed(2)} · Stock: {p.stock ?? '—'}</div>
                </div>
                {isAdmin && (
                  <div className="flex gap-2">
                    {/* Placeholder de edición si luego querés expandir */}
                    <button className="btn btn-outline text-rose-300 hover:text-rose-200" onClick={() => eliminar(p.id)}>
                      Eliminar
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
          {items.length === 0 && <div className="text-white/60">No hay productos.</div>}
        </div>
      </div>

      <div className="card">
        <h2 className="text-xl font-semibold">Crear producto</h2>
        {!isAdmin && <p className="text-sm text-white/60 mt-1">Solo administradores pueden crear productos.</p>}
        <form onSubmit={create} className={`mt-4 space-y-3 ${!isAdmin ? 'opacity-50 pointer-events-none' : ''}`}>
          <input className="input" placeholder="Nombre" value={form.nombre} onChange={(e) => setForm({ ...form, nombre: e.target.value })} />
          <div className="grid grid-cols-2 gap-3">
            <input className="input" placeholder="Precio" type="number" value={form.precio} onChange={(e) => setForm({ ...form, precio: e.target.value })} />
            <input className="input" placeholder="Stock" type="number" value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })} />
          </div>
          <button className="btn btn-primary w-full" disabled={loading}>{loading ? 'Creando...' : 'Crear'}</button>
        </form>
      </div>
    </div>
  );
}
