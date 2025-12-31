import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Task, Status, Priority, UserStats } from '../types';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import AnimalCompanion from './AnimalCompanion';
import { TrendingUp, CheckCircle2, Circle, Clock, ChevronLeft, ChevronRight, Zap } from 'lucide-react';

interface DashboardProps {
  tasks: Task[];
  stats?: UserStats; // Made optional for backward compatibility if needed
}

const COLORS = ['#fb7185', '#f472b6', '#e9d5ff', '#fda4af']; // Rose, Pink, Lavender, Light Pink

const MiniCalendar = ({ tasks }: { tasks: Task[] }) => {
  const [currentDate, setCurrentDate] = useState(new Date());

  const daysInMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0).getDate();
  const firstDayOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1).getDay();

  const prevMonth = () => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  const nextMonth = () => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));

  const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const dayNames = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

  // Simplified task check for visual indication
  const hasTask = (day: number) => {
      const dateToCheck = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
      const dateStr = dateToCheck.toISOString().split('T')[0];
      return tasks.some(t => {
          if (t.dueDate === dateStr) return true;
          // Check recurring: if the task is recurring and the date is after start date
          // For simplicity in mini calendar, we just check if it's visible
          if (t.isRecurring && dateStr >= t.dueDate) return true;
          return false;
      });
  };

  const renderDays = () => {
    const days = [];
    for (let i = 0; i < firstDayOfMonth; i++) {
        days.push(<div key={`empty-${i}`} />);
    }
    for (let day = 1; day <= daysInMonth; day++) {
        const date = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
        const isToday = new Date().toDateString() === date.toDateString();
        const hasTaskDot = hasTask(day);
        
        days.push(
            <div key={day} className={`aspect-square flex flex-col items-center justify-center rounded-xl text-xs cursor-default transition-colors
                ${isToday ? 'bg-pastel-rose text-white font-bold shadow-sm' : 'text-gray-600 hover:bg-pastel-cream'}
            `}>
                <span>{day}</span>
                {hasTaskDot && !isToday && <div className="w-1 h-1 bg-pastel-darkPink rounded-full mt-0.5"></div>}
            </div>
        );
    }
    return days;
  }

  return (
    <div className="bg-white p-6 rounded-3xl shadow-sm border border-pastel-pink h-full">
       <div className="flex justify-between items-center mb-4">
          <h3 className="font-bold text-gray-700 text-sm">{monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}</h3>
          <div className="flex gap-1">
             <button onClick={prevMonth} className="p-1 hover:bg-gray-100 rounded-lg text-gray-400 transition-colors"><ChevronLeft size={16}/></button>
             <button onClick={nextMonth} className="p-1 hover:bg-gray-100 rounded-lg text-gray-400 transition-colors"><ChevronRight size={16}/></button>
          </div>
       </div>
       <div className="grid grid-cols-7 mb-2">
          {dayNames.map(d => <div key={d} className="text-center text-[10px] text-gray-400 font-bold uppercase">{d}</div>)}
       </div>
       <div className="grid grid-cols-7 gap-1">
          {renderDays()}
       </div>
    </div>
  )
}

const Dashboard: React.FC<DashboardProps> = ({ tasks, stats }) => {
  // Calculate Stats
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(t => t.status === Status.COMPLETED).length;
  const pendingTasks = totalTasks - completedTasks;
  const progressPercentage = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  // Chart Data: Status
  const statusData = [
    { name: 'Completed', value: completedTasks },
    { name: 'Pending', value: pendingTasks },
  ];

  // Chart Data: Priority
  const priorityData = [
    { name: 'Low', count: tasks.filter(t => t.priority === Priority.LOW).length },
    { name: 'Med', count: tasks.filter(t => t.priority === Priority.MEDIUM).length },
    { name: 'High', count: tasks.filter(t => t.priority === Priority.HIGH).length },
  ];

  const StatCard = ({ title, value, icon: Icon, colorClass, subtext }: any) => (
    <motion.div 
      whileHover={{ y: -5 }}
      className={`p-6 rounded-3xl bg-white shadow-sm border border-pastel-pink flex items-center justify-between relative overflow-hidden`}
    >
      <div className="z-10">
        <p className="text-gray-500 text-sm font-semibold mb-1">{title}</p>
        <h3 className="text-3xl font-bold text-gray-800">{value}</h3>
        {subtext && <p className="text-xs text-gray-400 mt-2">{subtext}</p>}
      </div>
      <div className={`p-4 rounded-2xl ${colorClass} bg-opacity-20 z-10`}>
        <Icon size={24} className={colorClass.replace('bg-', 'text-')} />
      </div>
      <div className={`absolute -right-6 -bottom-6 w-24 h-24 rounded-full ${colorClass} opacity-10`} />
    </motion.div>
  );

  return (
    <div className="p-4 md:p-8 max-w-7xl mx-auto space-y-8">
      {/* Header */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h2 className="text-3xl font-bold text-pastel-text">Welcome Back, Bestie! 🌸</h2>
        <p className="text-gray-500 mt-2">Here's your productivity overview for today.</p>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Total Tasks" 
          value={totalTasks} 
          icon={Circle} 
          colorClass="bg-blue-400" 
          subtext="Keep it up!"
        />
        <StatCard 
          title="Completed" 
          value={completedTasks} 
          icon={CheckCircle2} 
          colorClass="bg-green-400" 
          subtext={`${progressPercentage}% Done`}
        />
        <StatCard 
          title="Pending" 
          value={pendingTasks} 
          icon={Clock} 
          colorClass="bg-orange-400" 
          subtext="You can do it!"
        />
        <StatCard 
          title="Focus Time" 
          value={`${stats?.totalFocusMinutes || 0}m`} 
          icon={Zap} 
          colorClass="bg-pastel-rose" 
          subtext={`${stats?.xp || 0} XP Earned`}
        />
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column: Charts */}
        <div className="lg:col-span-2 space-y-8">
          {/* Priority Chart */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 }}
            className="bg-white p-6 rounded-3xl shadow-sm border border-pastel-pink"
          >
            <h3 className="text-xl font-bold text-gray-700 mb-6 flex items-center gap-2">
              <span className="w-2 h-8 bg-pastel-darkPink rounded-full"></span>
              Task Priority
            </h3>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={priorityData} barSize={40}>
                   <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#ffe4e6" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#888'}} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: '#888'}} />
                  <Tooltip 
                    cursor={{fill: '#fff1f2'}}
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
                  />
                  <Bar dataKey="count" fill="#fda4af" radius={[10, 10, 0, 0]}>
                    {priorityData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={index === 2 ? '#fb7185' : '#fbcfe8'} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </motion.div>
          
           {/* Overall Progress (Circular) */}
           <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="bg-white p-6 rounded-3xl shadow-sm border border-pastel-pink flex flex-col md:flex-row items-center justify-between"
          >
             <div className="w-full md:w-1/2">
                <h3 className="text-xl font-bold text-gray-700 mb-2">Overall Progress</h3>
                <p className="text-gray-500 text-sm mb-4">You are doing great! Finish the remaining tasks to reach your daily goal.</p>
                <div className="flex gap-4">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-pastel-rose"></div>
                    <span className="text-xs text-gray-500">Done</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-pastel-lavender"></div>
                    <span className="text-xs text-gray-500">Pending</span>
                  </div>
                </div>
             </div>
             <div className="w-full md:w-1/2 h-48 relative flex items-center justify-center">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={statusData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {statusData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={index === 0 ? '#fb7185' : '#e9d5ff'} />
                      ))}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="text-center">
                    <span className="text-2xl font-bold text-pastel-text">{progressPercentage}%</span>
                  </div>
                </div>
             </div>
          </motion.div>
        </div>

        {/* Right Column: Animal, Calendar & Motivation */}
        <div className="space-y-8">
          <AnimalCompanion />
          
          <motion.div
             initial={{ opacity: 0, scale: 0.95 }}
             animate={{ opacity: 1, scale: 1 }}
             transition={{ delay: 0.25 }}
          >
             <MiniCalendar tasks={tasks} />
          </motion.div>

        </div>

      </div>
    </div>
  );
};

export default Dashboard;