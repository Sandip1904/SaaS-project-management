import { useState } from 'react';
import { DndContext, closestCorners, PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
import { arrayMove } from '@dnd-kit/sortable';
import Column from './Column';
import Modal from '../ui/Modal';
import Input from '../ui/Input';
import Button from '../ui/Button';

const KanbanBoard = ({ columns, tasks, onTaskMove, onAddColumn, onAddTask }) => {
  const [showAddCol, setShowAddCol] = useState(false);
  const [colTitle, setColTitle] = useState('');

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } })
  );

  const handleDragEnd = (event) => {
    const { active, over } = event;
    if (!over) return;
    const activeId = String(active.id);
    const overId = String(over.id);
    const activeType = active.data.current?.type;
    const overType = over.data.current?.type;

    if (activeType === 'task' && overType === 'task') {
      const activeColId = active.data.current?.task.columnId;
      const overColId = over.data.current?.task.columnId;
      if (activeColId === overColId) {
        const colTasks = tasks[activeColId] || [];
        const oldIndex = colTasks.findIndex(t => t.id === activeId);
        const newIndex = colTasks.findIndex(t => t.id === overId);
        if (oldIndex !== -1 && newIndex !== -1) {
          const updated = arrayMove(colTasks, oldIndex, newIndex);
          onTaskMove(activeId, activeColId, activeColId, newIndex);
        }
      }
    } else if (activeType === 'task' && overType === 'column') {
      const activeColId = active.data.current?.task.columnId;
      const toColId = overId;
      if (activeColId !== toColId) {
        onTaskMove(activeId, activeColId, toColId, (tasks[toColId] || []).length);
      }
    }
  };

  const handleAddColumn = () => {
    if (colTitle.trim()) {
      onAddColumn(colTitle.trim());
      setColTitle('');
      setShowAddCol(false);
    }
  };

  return (
    <div className="h-full flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold">Kanban Board</h2>
        <Button onClick={() => setShowAddCol(true)} size="sm">Add Column</Button>
      </div>
      <div className="flex-1 overflow-x-auto pb-4">
        <div className="flex gap-6 h-full min-w-max">
          <DndContext sensors={sensors} collisionDetection={closestCorners} onDragEnd={handleDragEnd}>
            {columns.map(col => (
              <Column
                key={col.id}
                column={col}
                tasks={tasks[col.id] || []}
                onAddTask={() => onAddTask(col.id)}
              />
            ))}
          </DndContext>
        </div>
      </div>
      <Modal isOpen={showAddCol} onClose={() => setShowAddCol(false)} title="Create column">
        <Input placeholder="Column name" value={colTitle} onChange={(e) => setColTitle(e.target.value)} />
        <div className="flex justify-end gap-3 mt-4">
          <Button variant="ghost" onClick={() => setShowAddCol(false)}>Cancel</Button>
          <Button onClick={handleAddColumn}>Create</Button>
        </div>
      </Modal>
    </div>
  );
};

export default KanbanBoard;