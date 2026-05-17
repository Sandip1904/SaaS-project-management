import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Calendar, User } from 'lucide-react';
import Badge from '../ui/Badge';
import { cn } from '../../utils/cn';

const priorityColor = {
  low: 'border-l-green-400',
  medium: 'border-l-yellow-400',
  high: 'border-l-red-400',
};

const TaskCard = ({ task }) => {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: task.id,
    data: { type: 'task', task },
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className={cn(
        'bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4 shadow-sm cursor-grab active:cursor-grabbing border-l-4',
        priorityColor[task.priority],
        isDragging && 'opacity-50 shadow-xl'
      )}
    >
      <h4 className="text-sm font-medium mb-2">{task.title}</h4>
      <div className="flex flex-wrap items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
        {task.dueDate && (
          <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {task.dueDate}</span>
        )}
        <span className="flex items-center gap-1"><User className="w-3 h-3" /> {task.assigneeIds?.length || 0}</span>
      </div>
      {task.tags?.length > 0 && (
        <div className="mt-2 flex flex-wrap gap-1">
          {task.tags.map(tag => <Badge key={tag} variant="info" className="text-[10px]">{tag}</Badge>)}
        </div>
      )}
    </div>
  );
};

export default TaskCard;