import { useDroppable } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import TaskCard from './TaskCard';
import { Plus } from 'lucide-react';

const Column = ({ column, tasks, onAddTask }) => {
  const { setNodeRef, isOver } = useDroppable({ id: column.id, data: { type: 'column', columnId: column.id } });

  return (
    <div className="flex flex-col w-80 flex-shrink-0 max-h-full">
      <div className="flex items-center justify-between mb-3 px-1">
        <h3 className="font-semibold text-sm flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-primary-500" />
          {column.title}
          <span className="bg-gray-200 dark:bg-gray-700 text-xs px-2 py-0.5 rounded-full">{tasks.length}</span>
        </h3>
        <button onClick={onAddTask} className="p-1 rounded hover:bg-gray-100 dark:hover:bg-gray-800"><Plus className="w-4 h-4" /></button>
      </div>
      <div
        ref={setNodeRef}
        className={`flex-1 overflow-y-auto space-y-3 p-2 rounded-xl transition-colors ${isOver ? 'bg-primary-50 dark:bg-primary-900/10' : 'bg-gray-50 dark:bg-gray-900'}`}
      >
        <SortableContext items={tasks.map(t => t.id)} strategy={verticalListSortingStrategy}>
          {tasks.map(task => <TaskCard key={task.id} task={task} />)}
        </SortableContext>
        {tasks.length === 0 && (
          <div className="text-center text-sm text-gray-400 py-6">Drop tasks here</div>
        )}
      </div>
    </div>
  );
};

export default Column;