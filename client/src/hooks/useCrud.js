import { useEffect, useState, useCallback } from 'react';
import api from '../services/api';
import toast from 'react-hot-toast';

export default function useCrud(path) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await api.get(path);
      setItems(data);
    } catch (e) { toast.error('Failed to load'); }
    finally { setLoading(false); }
  }, [path]);

  useEffect(() => { load(); }, [load]);

  const create = async (body) => {
    const { data } = await api.post(path, body);
    setItems((p) => [data, ...p]);
    toast.success('Created');
  };
  const update = async (id, body) => {
    const { data } = await api.put(`${path}/${id}`, body);
    setItems((p) => p.map((x) => (x._id === id ? data : x)));
    toast.success('Updated');
  };
  const remove = async (id) => {
    await api.delete(`${path}/${id}`);
    setItems((p) => p.filter((x) => x._id !== id));
    toast.success('Deleted');
  };

  return { items, loading, create, update, remove, reload: load };
}
