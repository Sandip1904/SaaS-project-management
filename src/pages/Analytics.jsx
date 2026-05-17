import ProductivityChart from '../components/analytics/ProductivityChart';
import TaskCompletionChart from '../components/analytics/TaskCompletionChart';
import Card from '../components/ui/Card';

const Analytics = () => (
  <div className="space-y-6">
    <h1 className="text-2xl font-bold">Analytics</h1>
    <div className="grid lg:grid-cols-2 gap-6">
      <ProductivityChart />
      <TaskCompletionChart />
    </div>
    <Card>
      <h3 className="text-lg font-semibold mb-4">Team Performance</h3>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 dark:bg-gray-900">
            <tr>
              <th className="text-left p-3">Member</th>
              <th className="text-left p-3">Tasks Done</th>
              <th className="text-left p-3">On Time</th>
              <th className="text-left p-3">Avg. Days</th>
            </tr>
          </thead>
          <tbody>
            {[['Alice', 18, '95%', 3.2], ['Bob', 12, '88%', 4.1]].map((row, i) => (
              <tr key={i} className="border-t border-gray-100 dark:border-gray-800">
                {row.map((cell, j) => <td key={j} className="p-3">{cell}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  </div>
);

export default Analytics;