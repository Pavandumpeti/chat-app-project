import React from 'react';

export default function Sidebar({sessions, onNewChat, onSelect, currentId}){
  return (
    <aside className="w-72 bg-white dark:bg-gray-800 border-r p-4 overflow-auto">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-medium">Sessions</h2>
        <button onClick={onNewChat} className="text-sm underline">New Chat</button>
      </div>
      <div className="space-y-2">
        {sessions.map(s => (
          <div key={s.id} onClick={()=>onSelect(s.id)} className={'p-2 rounded cursor-pointer ' + (s.id===currentId ? 'bg-blue-100 dark:bg-blue-700' : 'hover:bg-gray-100 dark:hover:bg-gray-700')}>
            <div className="font-medium">{s.title}</div>
            <div className="text-xs text-gray-500">{new Date(s.lastUpdated || Date.now()).toLocaleString()}</div>
          </div>
        ))}
      </div>
    </aside>
  );
}
