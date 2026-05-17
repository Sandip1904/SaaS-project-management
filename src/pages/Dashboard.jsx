import { useAuth } from '../hooks/useAuth';
import Card from '../components/ui/Card';
import { BarChart3, CheckSquare, Clock, Users } from 'lucide-react';
import ProductivityChart from '../components/analytics/ProductivityChart';
import TaskCompletionChart from '../components/analytics/TaskCompletionChart';

const Dashboard = () => {
  const { user } = useAuth();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Welcome back, {user?.displayName || 'User'}</h1>
        <p className="text-gray-500 dark:text-gray-400">Here's your workspace overview.</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card hover><div className="flex items-center gap-4"><div className="p-3 bg-blue-100 dark:bg-blue-900 rounded-xl"><BarChart3 className="w-6 h-6 text-blue-600" /></div><div><p className="text-sm text-gray-500">Total Projects</p><p className="text-2xl font-bold">12</p></div></div></Card>
        <Card hover><div className="flex items-center gap-4"><div className="p-3 bg-green-100 dark:bg-green-900 rounded-xl"><CheckSquare className="w-6 h-6 text-green-600" /></div><div><p className="text-sm text-gray-500">Tasks Completed</p><p className="text-2xl font-bold">45</p></div></div></Card>
        <Card hover><div className="flex items-center gap-4"><div className="p-3 bg-yellow-100 dark:bg-yellow-900 rounded-xl"><Clock className="w-6 h-6 text-yellow-600" /></div><div><p className="text-sm text-gray-500">Pending</p><p className="text-2xl font-bold">23</p></div></div></Card>
        <Card hover><div className="flex items-center gap-4"><div className="p-3 bg-purple-100 dark:bg-purple-900 rounded-xl"><Users className="w-6 h-6 text-purple-600" /></div><div><p className="text-sm text-gray-500">Team Members</p><p className="text-2xl font-bold">8</p></div></div></Card>
      </div>
      <div className="grid lg:grid-cols-2 gap-6">
        <ProductivityChart />
        <TaskCompletionChart />
      </div>
    </div>
  );
};

export default Dashboard;