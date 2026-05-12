import { useState } from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import api from '../services/api';
import toast from 'react-hot-toast';

export default function Profile() {
  const { user, setUser } = useAuth();
  const [name, setName] = useState(user?.name || '');
  const [profileImage, setProfileImage] = useState(user?.profileImage || '');
  const [saving, setSaving] = useState(false);

  const save = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const { data } = await api.put('/auth/me', { name, profileImage });
      setUser(data);
      toast.success('Profile updated');
    } catch { toast.error('Update failed'); }
    finally { setSaving(false); }
  };

  return (
    <div className="max-w-xl mx-auto space-y-4">
      <h2 className="text-xl font-bold text-navy">Your Profile</h2>
      <form onSubmit={save} className="card space-y-4">
        <div className="flex items-center gap-4">
          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-navy to-steel grid place-items-center text-white text-3xl font-bold overflow-hidden">
            {profileImage ? <img src={profileImage} alt="" className="w-full h-full object-cover" /> : user?.name?.[0]?.toUpperCase()}
          </div>
          <div>
            <div className="font-semibold text-navy">{user?.name}</div>
            <div className="text-sm text-ink/60">{user?.email}</div>
          </div>
        </div>
        <div><label className="label">Name</label><input className="input" value={name} onChange={(e) => setName(e.target.value)} /></div>
        <div><label className="label">Profile Image URL</label><input className="input" value={profileImage} onChange={(e) => setProfileImage(e.target.value)} placeholder="https://…" /></div>
        <button className="btn-primary w-full" disabled={saving}>{saving ? 'Saving…' : 'Save Changes'}</button>
      </form>
    </div>
  );
}
