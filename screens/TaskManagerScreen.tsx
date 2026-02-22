
import React from 'react';
import { Calendar, AlertCircle, CheckCircle2 } from 'lucide-react';

const TaskManagerScreen: React.FC = () => {
  const tasks = [
    { title: 'Update Dashboard UI', priority: 'High', deadline: 'Today', done: false },
    { title: 'Fix Auth bug on iOS', priority: 'High', deadline: 'Tomorrow', done: false },
    { title: 'Prepare Client Report', priority: 'Medium', deadline: 'Aug 20', done: true },
    { title: 'Domain renewal check', priority: 'Low', deadline: 'Aug 25', done: false },
  ];

  return (
    <div className="p-4 space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-secondary">Tasks</h2>
        <div className="text-xs font-bold text-primary bg-primary/10 px-3 py-1 rounded-full uppercase">
          7 Pending
        </div>
      </div>

      <div className="flex gap-4 overflow-x-auto no-scrollbar pb-2">
        <button className="whitespace-nowrap bg-secondary text-white px-6 py-2 rounded-full font-bold text-sm shadow-lg">All Tasks</button>
        <button className="whitespace-nowrap bg-surface text-gray-500 px-6 py-2 rounded-full font-medium text-sm border border-gray-100">Assigned to Me</button>
        <button className="whitespace-nowrap bg-surface text-gray-500 px-6 py-2 rounded-full font-medium text-sm border border-gray-100">Completed</button>
      </div>

      <div className="space-y-4">
        {tasks.map((task, i) => (
          <div key={i} className={`p-4 rounded-m3 border flex items-start gap-4 transition-all shadow-sm ${
            task.done ? 'bg-gray-50 border-gray-100 opacity-60' : 'bg-surface border-gray-100'
          }`}>
            <button className={`mt-1 flex-shrink-0 w-6 h-6 rounded-lg border-2 flex items-center justify-center transition-colors ${
              task.done ? 'bg-green-500 border-green-500' : 'border-gray-200'
            }`}>
              {task.done && <CheckCircle2 size={14} className="text-white" />}
            </button>
            
            <div className="flex-1">
              <h4 className={`font-bold text-secondary mb-1 ${task.done ? 'line-through' : ''}`}>
                {task.title}
              </h4>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-gray-400">
                  <Calendar size={12} /> {task.deadline}
                </div>
                <div className={`flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider ${
                  task.priority === 'High' ? 'text-primary' : 'text-gray-400'
                }`}>
                  <AlertCircle size={12} /> {task.priority} Priority
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TaskManagerScreen;
