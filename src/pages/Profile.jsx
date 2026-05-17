import { useAuth } from '../hooks/useAuth';
import Avatar from '../components/ui/Avatar';
import Card from '../components/ui/Card';

const Profile = () => {
  const { user } = useAuth();
  return (
    <div className="max-w-2xl space-y-6">
      <h1 className="text-2xl font-bold">Profile</h1>
      <Card>
        <div className="flex items-center gap-6">
          <Avatar src={user?.photoURL || undefined} size="lg" name={user?.displayName || user?.email || 'User'} />
          <div>
            <h2 className="text-xl font-semibold">{user?.displayName || 'User'}</h2>
            <p className="text-gray-500">{user?.email}</p>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default Profile;