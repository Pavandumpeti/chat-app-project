import { useEffect, useState } from 'react';
import ChatWindow from './components/ChatWindow';
import Sidebar from './components/Sidebar';
import ThemeToggle from './components/ThemeToggle';

const API_BASE = process.env.REACT_APP_API_BASE || 'http://localhost:4000/api';

function App(){
  const [sessions, setSessions] = useState([]);
  const [currentId, setCurrentId] = useState(null);
  const [theme, setTheme] = useState('light');

  useEffect(()=>{
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  useEffect(()=>{
    fetch(`${API_BASE}/sessions`).then(r=>r.json()).then(data=> setSessions(data.sessions || [])).catch(console.error);
  }, []);

  function handleNewChat(){
    fetch(`${API_BASE}/new-chat`).then(r=>r.json()).then(data=>{
      const id = data.sessionId;
      setSessions(prev => [{ id, title: data.session.title, lastUpdated: data.session.lastUpdated }, ...prev]);
      setCurrentId(id);
    }).catch(err => console.error(err));
  }

  function handleSelect(id){
    setCurrentId(id);
  }

  return (
    <div className="flex h-screen">
      <Sidebar sessions={sessions} onNewChat={handleNewChat} onSelect={handleSelect} currentId={currentId} />
      <div className="flex-1 flex flex-col bg-gray-50 dark:bg-gray-900">
        <header className="flex items-center justify-between px-6 py-4 border-b bg-white dark:bg-gray-800">
          <h1 className="text-xl font-semibold">Simplified ChatGPT</h1>
          <ThemeToggle theme={theme} setTheme={setTheme} />
        </header>
        <ChatWindow sessionId={currentId} />
      </div>
    </div>
  );
}

export default App;
