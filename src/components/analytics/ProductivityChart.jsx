import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import Card from '../ui/Card';

const weeklyData = [
  { day: 'Mon', tasks: 8 },
  { day: 'Tue', tasks: 12 },
  { day: 'Wed', tasks: 7 },
  { day: 'Thu', tasks: 15 },
  { day: 'Fri', tasks: 10 },
];

const ProductivityChart = () => (
  <Card className="p-6">
    <h3 className="text-lg font-semibold mb-4">Weekly Productivity</h3>
    <ResponsiveContainer width="100%" height={200}>
      <BarChart data={weeklyData}>
        <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
        <XAxis dataKey="day" />
        <YAxis />
        <Tooltip />
        <Bar dataKey="tasks" fill="#3b82f6" radius={[4, 4, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  </Card>
);

export default ProductivityChart;