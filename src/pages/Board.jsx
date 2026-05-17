import { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../hooks/useAuth';
import { getBoardColumns, getColumnTasks, createBoardColumn, createTask, updateTask, updateColumnTasks } from '../firebase/firestore';
import KanbanBoard from '../components/board/KanbanBoard';
import { Spinner } from '../components/ui/Spinner';
import EmptyState from '../components/ui/EmptyState';

const Board = () => {
  const { user } = useAuth();
  const [columns, setColumns] = useState([]);
  const [tasks, setTasks] = useState({});
  const [projectId] = useState('demo-project'); // in real app, from router params or context
  const [loading, setLoading] = useState(true);

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const cols = await getBoardColumns(projectId);
      setColumns(cols);
      const taskMap = {};
      for (const col of cols) {
        const colTasks = await getColumnTasks(projectId, col.id);
        taskMap[col.id] = colTasks;
      }
      setTasks(taskMap);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [projectId]);

  useEffect(() => { fetchData(); }, [fetchData]);

  const handleAddColumn = async (title) => {
    await createBoardColumn(projectId, { title });
    fetchData();
  };

  const handleAddTask = async (columnId, taskData) => {
    await createTask(projectId, columnId, {
      title: taskData?.title || 'New Task',
      description: taskData?.description || '',
      priority: taskData?.priority || 'medium',
      dueDate: taskData?.dueDate || null,
      assigneeIds: taskData?.assigneeIds || [],
      tags: taskData?.tags || [],
    });
    fetchData();
  };

  const handleTaskMove = async (taskId, fromCol, toCol, newIndex) => {
    const fromTasks = tasks[fromCol]?.filter(t => t.id !== taskId) || [];
    const toTasks = tasks[toCol] ? [...tasks[toCol]] : [];
    const movedTask = tasks[fromCol]?.find(t => t.id === taskId);
    if (!movedTask) return;
    toTasks.splice(newIndex, 0, { ...movedTask, columnId: toCol });
    await updateColumnTasks(projectId, fromCol, fromTasks.map(t => t.id));
    await updateColumnTasks(projectId, toCol, toTasks.map(t => t.id));
    await updateTask(projectId, fromCol, taskId, { columnId: toCol });
    fetchData();
  };

  if (loading) return <Spinner />;
  if (columns.length === 0) return <EmptyState title="No board columns" description="Create your first column to get started" action={<button onClick={() => handleAddColumn('To Do')}>Add Column</button>} />;

  return (
    <KanbanBoard
      columns={columns}
      tasks={tasks}
      onTaskMove={handleTaskMove}
      onAddColumn={handleAddColumn}
      onAddTask={handleAddTask}
    />
  );
};

export default Board;