import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import Card from '../ui/Card';

const data = [
  { name: 'Completed', value: 45 },
  { name: 'In Progress', value: 30 },
  { name: 'Pending', value: 25 },
];
const COLORS = ['#3b82f6', '#f59e0b', '#ef4444'];

const TaskCompletionChart = () => (
  <Card className="p-6">
    <h3 className="text-lg font-semibold mb-4">Task Status</h3>
    <ResponsiveContainer width="100%" height={240}>
      <PieChart>
        <Pie data={data} cx="50%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
          {data.map((_, index) => <Cell key={index} fill={COLORS[index % COLORS.length]} />)}
        </Pie>
        <Tooltip />
        <Legend />
      </PieChart>
    </ResponsiveContainer>
  </Card>
);

export default TaskCompletionChart;