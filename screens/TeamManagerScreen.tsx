
import React from 'react';
import { UserPlus, Settings, Star, Mail } from 'lucide-react';

const TeamManagerScreen: React.FC = () => {
  const members = [
    { name: 'Sarah Gothwad', role: 'Founder', email: 'sarah@gothwad.tech', img: '1' },
    { name: 'Alex Johnson', role: 'Senior Dev', email: 'alex@gothwad.tech', img: '2' },
    { name: 'Mona Lisa', role: 'Designer', email: 'mona@gothwad.tech', img: '3' },
    { name: 'Kevin Durant', role: 'Tester', email: 'kevin@gothwad.tech', img: '4' },
  ];

  return (
    <div className="p-4 space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-2xl font-bold text-secondary">The Squad</h2>
          <p className="text-sm text-gray-500">8 members active now</p>
        </div>
        <button className="bg-primary text-white p-3 rounded-2xl shadow-lg shadow-primary/20">
          <UserPlus size={20} />
        </button>
      </div>

      <div className="space-y-4">
        {members.map((member, i) => (
          <div key={i} className="bg-surface border border-gray-100 rounded-m3 p-4 flex items-center gap-4 shadow-sm">
            <div className="relative">
              <img src={`https://picsum.photos/seed/${member.img}/100`} className="w-14 h-14 rounded-2xl" alt="" />
              {member.role === 'Founder' && (
                <div className="absolute -top-1 -right-1 bg-yellow-400 p-1 rounded-lg border-2 border-white">
                  <Star size={10} className="text-white fill-white" />
                </div>
              )}
            </div>
            <div className="flex-1">
              <h4 className="font-bold text-secondary">{member.name}</h4>
              <p className="text-xs text-gray-400 font-medium mb-2">{member.role}</p>
              <div className="flex items-center gap-1 text-[10px] text-gray-400">
                <Mail size={12} /> {member.email}
              </div>
            </div>
            <button className="p-2 text-gray-300">
              <Settings size={20} />
            </button>
          </div>
        ))}
      </div>

      <section className="mt-8 bg-gray-100 rounded-m3 p-6 text-center border-2 border-dashed border-gray-200">
        <h3 className="font-bold text-gray-400 mb-2">Create New Department</h3>
        <p className="text-xs text-gray-400 mb-4">Organize your workspace into specialized groups</p>
        <button className="px-6 py-2 bg-white text-secondary font-bold rounded-full shadow-sm text-sm border border-gray-100 active:scale-95 transition-all">
          Create Team
        </button>
      </section>
    </div>
  );
};

export default TeamManagerScreen;
