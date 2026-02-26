import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import { useTask } from '../contexts/TaskContext';

const Dashboard: React.FC = () => {
  const { stats, loading } = useTask();

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-64">
        <div className="loading"></div>
      </div>
    );
  }

  if (!stats) {
    return (
      <div className="text-center text-gray-400">
        No task statistics available
      </div>
    );
  }

  const statusData = [
    { name: 'To Do', value: stats.byStatus.todo, color: '#ef4444' },
    { name: 'In Progress', value: stats.byStatus.in_progress, color: '#f59e0b' },
    { name: 'Done', value: stats.byStatus.done, color: '#10b981' },
  ];

  const priorityData = [
    { name: 'Low', value: stats.byPriority.low, color: '#3b82f6' },
    { name: 'Medium', value: stats.byPriority.medium, color: '#8b5cf6' },
    { name: 'High', value: stats.byPriority.high, color: '#ec4899' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-primary">Dashboard</h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="card">
          <div className="text-2xl font-bold text-primary">{stats.total}</div>
          <div className="text-sm text-gray-400">Total Tasks</div>
        </div>
        <div className="card">
          <div className="text-2xl font-bold text-error">{stats.byStatus.todo}</div>
          <div className="text-sm text-gray-400">To Do</div>
        </div>
        <div className="card">
          <div className="text-2xl font-bold text-warning">{stats.byStatus.in_progress}</div>
          <div className="text-sm text-gray-400">In Progress</div>
        </div>
        <div className="card">
          <div className="text-2xl font-bold text-success">{stats.byStatus.done}</div>
          <div className="text-sm text-gray-400">Completed</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card">
          <h2 className="text-xl font-semibold mb-4 text-primary">Tasks by Status</h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={statusData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${percent ? (percent * 100).toFixed(0) : 0}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {statusData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="card">
          <h2 className="text-xl font-semibold mb-4 text-primary">Tasks by Priority</h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={priorityData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${percent ? (percent * 100).toFixed(0) : 0}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {priorityData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
