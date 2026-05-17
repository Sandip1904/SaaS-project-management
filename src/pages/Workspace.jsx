import { useState, useEffect } from 'react';
import { createWorkspace, getUserWorkspaces } from '../firebase/firestore';
import { useAuth } from '../hooks/useAuth';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Modal from '../components/ui/Modal';
import Input from '../components/ui/Input';
import { Plus } from 'lucide-react';

const Workspace = () => {
  const { user } = useAuth();
  const [workspaces, setWorkspaces] = useState([]);
  const [showCreate, setShowCreate] = useState(false);
  const [name, setName] = useState('');

  useEffect(() => {
    if (user) {
      getUserWorkspaces(user.uid).then(setWorkspaces);
    }
  }, [user]);

  const handleCreate = async () => {
    if (user && name.trim()) {
      await createWorkspace({ name: name.trim(), description: '', ownerId: user.uid, memberIds: [user.uid] });
      setName('');
      setShowCreate(false);
      const updated = await getUserWorkspaces(user.uid);
      setWorkspaces(updated);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Workspaces</h1>
        <Button onClick={() => setShowCreate(true)}><Plus className="w-4 h-4" /> New Workspace</Button>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {workspaces.map(ws => (
          <Card key={ws.id} hover>
            <h3 className="text-lg font-semibold">{ws.name}</h3>
            <p className="text-sm text-gray-500">{ws.memberIds?.length} members</p>
          </Card>
        ))}
      </div>
      <Modal isOpen={showCreate} onClose={() => setShowCreate(false)} title="New Workspace">
        <Input label="Workspace name" value={name} onChange={(e) => setName(e.target.value)} />
        <div className="flex justify-end gap-3 mt-4">
          <Button variant="ghost" onClick={() => setShowCreate(false)}>Cancel</Button>
          <Button onClick={handleCreate}>Create</Button>
        </div>
      </Modal>
    </div>
  );
};

export default Workspace;