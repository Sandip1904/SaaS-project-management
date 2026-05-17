import { useState, useContext } from 'react';
import { useAuth } from '../hooks/useAuth';
import { ThemeContext } from '../context/ThemeContext';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import Input from '../components/ui/Input';
import { updateProfile } from 'firebase/auth';

const Settings = () => {
  const { user } = useAuth();
  const { theme, toggleTheme } = useContext(ThemeContext);
  const [name, setName] = useState(user?.displayName || '');
  const [saved, setSaved] = useState(false);

  const handleSave = async () => {
    if (user) {
      await updateProfile(user, { displayName: name });
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    }
  };

  return (
    <div className="max-w-2xl space-y-8">
      <h1 className="text-2xl font-bold">Settings</h1>
      <Card>
        <h2 className="text-lg font-semibold mb-4">Profile</h2>
        <div className="space-y-4">
          <Input label="Display name" value={name} onChange={(e) => setName(e.target.value)} />
          <Button onClick={handleSave}>{saved ? 'Saved!' : 'Update profile'}</Button>
        </div>
      </Card>
      <Card>
        <h2 className="text-lg font-semibold mb-4">Appearance</h2>
        <div className="flex items-center justify-between">
          <span>Dark mode</span>
          <button
            onClick={toggleTheme}
            className={`w-12 h-6 rounded-full relative transition-colors ${theme === 'dark' ? 'bg-primary-600' : 'bg-gray-300'}`}
          >
            <span className={`absolute left-1 top-1 w-4 h-4 rounded-full bg-white transition-transform ${theme === 'dark' ? 'translate-x-6' : ''}`} />
          </button>
        </div>
      </Card>
    </div>
  );
};

export default Settings;