import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Task, Priority, Status, Category } from '../types';
import { Search, Plus, Calendar, Flag, Tag, Filter, Trash2, CheckCircle2, Circle, Repeat } from 'lucide-react';

interface TaskBoardProps {
  tasks: Task[];
  setTasks: React.Dispatch<React.SetStateAction<Task[]>>;
}

const TaskBoard: React.FC<TaskBoardProps> = ({ tasks, setTasks }) => {
  const [filter, setFilter] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [isAdding, setIsAdding] = useState(false);
  const [newTask, setNewTask] = useState<Partial<Task>>({
    title: '',
    category: Category.PERSONAL,
    priority: Priority.MEDIUM,
    status: Status.NOT_STARTED,
    dueDate: new Date().toISOString().split('T')[0],
    isRecurring: false
  });

  const getStatusColor = (status: Status) => {
    switch(status) {
      case Status.COMPLETED: return 'bg-green-100 text-green-700 border-green-200';
      case Status.IN_PROGRESS: return 'bg-blue-100 text-blue-700 border-blue-200';
      case Status.NOT_STARTED: return 'bg-gray-100 text-gray-700 border-gray-200';
      case Status.ON_HOLD: return 'bg-orange-100 text-orange-700 border-orange-200';
      default: return 'bg-gray-100 text-gray-600';
    }
  };

  const getPriorityColor = (priority: Priority) => {
    switch(priority) {
      case Priority.HIGH: return 'text-red-500 bg-red-50';
      case Priority.MEDIUM: return 'text-orange-500 bg-orange-50';
      case Priority.LOW: return 'text-green-500 bg-green-50';
      default: return 'text-gray-500';
    }
  };

  const toggleStatus = (id: string) => {
    setTasks(tasks.map(t => {
      if (t.id === id) {
        return { ...t, status: t.status === Status.COMPLETED ? Status.NOT_STARTED : Status.COMPLETED };
      }
      return t;
    }));
  };

  const deleteTask = (id: string) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  const addTask = () => {
    if (!newTask.title) return;
    const task: Task = {
      id: Date.now().toString(),
      title: newTask.title,
      category: newTask.category as Category,
      priority: newTask.priority as Priority,
      status: newTask.status as Status,
      dueDate: newTask.dueDate as string,
      isRecurring: newTask.isRecurring,
    };
    setTasks([task, ...tasks]);
    setIsAdding(false);
    setNewTask({
        title: '',
        category: Category.PERSONAL,
        priority: Priority.MEDIUM,
        status: Status.NOT_STARTED,
        dueDate: new Date().toISOString().split('T')[0],
        isRecurring: false
    });
  };

  const filteredTasks = tasks.filter(t => {
    const matchesSearch = t.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filter === 'All' || t.status === filter || t.priority === filter;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="p-4 md:p-8 max-w-7xl mx-auto min-h-screen">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
        <div>
          <h2 className="text-3xl font-bold text-pastel-text">My Tasks 📝</h2>
          <p className="text-gray-500 mt-1">Manage your goals and to-dos.</p>
        </div>
        <button 
          onClick={() => setIsAdding(!isAdding)}
          className="bg-pastel-rose text-white px-6 py-3 rounded-xl font-bold shadow-md hover:bg-rose-500 transition-colors flex items-center gap-2"
        >
          <Plus size={20} />
          New Task
        </button>
      </div>

      {/* Add Task Form */}
      <AnimatePresence>
        {isAdding && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="bg-white rounded-3xl p-6 shadow-sm border border-pastel-pink mb-8 overflow-hidden"
          >
            <h3 className="text-lg font-bold text-gray-700 mb-4">Add New Task</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4">
              <input 
                type="text" 
                placeholder="Task Title..." 
                className="col-span-2 lg:col-span-2 p-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-pastel-pink"
                value={newTask.title}
                onChange={e => setNewTask({...newTask, title: e.target.value})}
              />
              <select 
                className="p-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-pastel-pink"
                value={newTask.category}
                onChange={e => setNewTask({...newTask, category: e.target.value as Category})}
              >
                {Object.values(Category).map(c => <option key={c} value={c}>{c}</option>)}
              </select>
              <select 
                className="p-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-pastel-pink"
                value={newTask.priority}
                onChange={e => setNewTask({...newTask, priority: e.target.value as Priority})}
              >
                {Object.values(Priority).map(p => <option key={p} value={p}>{p}</option>)}
              </select>
              <div className="flex items-center">
                 <button
                    onClick={() => setNewTask({...newTask, isRecurring: !newTask.isRecurring})}
                    className={`flex-1 p-3 rounded-xl border flex items-center justify-center gap-2 transition-colors font-medium ${
                        newTask.isRecurring 
                        ? 'bg-blue-50 border-blue-200 text-blue-500' 
                        : 'border-gray-200 text-gray-400 hover:bg-gray-50'
                    }`}
                 >
                    <Repeat size={18} />
                    {newTask.isRecurring ? 'Every Day' : 'No Repeat'}
                 </button>
              </div>
              <button 
                onClick={addTask}
                className="bg-pastel-darkPink text-white font-bold rounded-xl hover:bg-pastel-rose transition-colors"
              >
                Add
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Filters & Search */}
      <div className="flex flex-col md:flex-row gap-4 mb-6 bg-white p-4 rounded-2xl shadow-sm border border-pastel-pink">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
          <input 
            type="text" 
            placeholder="Search tasks..." 
            className="w-full pl-10 pr-4 py-2 rounded-xl bg-pastel-cream/50 focus:outline-none focus:ring-2 focus:ring-pastel-pink"
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0">
          {['All', 'High', 'In Progress', 'Completed'].map(f => (
            <button 
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-colors ${
                filter === f ? 'bg-pastel-text text-white' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* Table Header */}
      <div className="bg-white rounded-t-3xl border-b border-gray-100 p-4 grid grid-cols-12 gap-4 text-sm font-bold text-gray-500 hidden md:grid">
        <div className="col-span-1 text-center">Done</div>
        <div className="col-span-4">Task Name</div>
        <div className="col-span-2">Category</div>
        <div className="col-span-2">Priority</div>
        <div className="col-span-2">Status</div>
        <div className="col-span-1">Action</div>
      </div>

      {/* Task List */}
      <div className="space-y-3">
        {filteredTasks.map((task) => (
          <motion.div 
            layout
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9 }}
            key={task.id}
            className="bg-white p-4 rounded-2xl shadow-sm border border-gray-50 hover:border-pastel-pink transition-all grid grid-cols-1 md:grid-cols-12 gap-4 items-center group"
          >
            {/* Checkbox */}
            <div className="col-span-1 flex justify-center">
              <button onClick={() => toggleStatus(task.id)} className="text-gray-300 hover:text-pastel-rose transition-colors">
                {task.status === Status.COMPLETED 
                  ? <CheckCircle2 size={24} className="text-pastel-rose" /> 
                  : <Circle size={24} />
                }
              </button>
            </div>

            {/* Title */}
            <div className="col-span-11 md:col-span-4">
              <div className="flex items-center gap-2">
                  <span className={`font-semibold text-gray-700 ${task.status === Status.COMPLETED ? 'line-through text-gray-400' : ''}`}>
                    {task.title}
                  </span>
                  {task.isRecurring && (
                      <div className="bg-blue-50 p-1 rounded-full" title="Repeats daily">
                          <Repeat size={12} className="text-blue-400" />
                      </div>
                  )}
              </div>
              <div className="flex md:hidden gap-2 mt-2">
                <span className="text-xs px-2 py-1 rounded-md bg-gray-100 text-gray-500">{task.category}</span>
                <span className={`text-xs px-2 py-1 rounded-md ${getPriorityColor(task.priority)}`}>{task.priority}</span>
              </div>
            </div>

            {/* Category (Desktop) */}
            <div className="col-span-2 hidden md:flex items-center gap-2">
              <div className="p-2 bg-pastel-lavender/30 rounded-lg text-purple-600">
                <Tag size={14} />
              </div>
              <span className="text-sm text-gray-600">{task.category}</span>
            </div>

            {/* Priority (Desktop) */}
            <div className="col-span-2 hidden md:flex">
              <span className={`px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1 ${getPriorityColor(task.priority)}`}>
                <Flag size={12} /> {task.priority}
              </span>
            </div>

            {/* Status (Desktop) */}
            <div className="col-span-2 hidden md:flex">
              <span className={`px-3 py-1 rounded-lg text-xs font-semibold border ${getStatusColor(task.status)}`}>
                {task.status}
              </span>
            </div>

             {/* Action */}
             <div className="col-span-1 flex justify-end md:justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <button 
                  onClick={() => deleteTask(task.id)}
                  className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-full transition-colors"
                >
                  <Trash2 size={18} />
                </button>
             </div>
          </motion.div>
        ))}

        {filteredTasks.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-400 text-lg">No tasks found. Time to relax! 🌿</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default TaskBoard;