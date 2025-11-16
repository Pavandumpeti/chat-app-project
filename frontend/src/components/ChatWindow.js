import React, { useEffect, useState } from 'react';
import TableResponse from './TableResponse';
import ChatInput from './ChatInput';
import AnswerFeedback from './AnswerFeedback';

const API_BASE = process.env.REACT_APP_API_BASE || 'http://localhost:4000/api';

export default function ChatWindow({sessionId}){
  const [session, setSession] = useState(null);

  useEffect(()=>{
    if(!sessionId) return;
    fetch(`${API_BASE}/session/${sessionId}`).then(r=>r.json()).then(data=> setSession(data.session)).catch(console.error);
  }, [sessionId]);

  async function sendQuestion(q){
    if(!q) return;
    const res = await fetch(`${API_BASE}/chat/${sessionId}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ question: q })
    });
    const data = await res.json();
    // refresh session
    fetch(`${API_BASE}/session/${sessionId}`).then(r=>r.json()).then(d=> setSession(d.session)).catch(console.error);
  }

  return (
    <main className="flex-1 p-6 flex flex-col">
      <div className="flex-1 overflow-auto mb-4">
        {!session && <div className="text-gray-500">Select or create a session to start chatting.</div>}
        {session && session.messages.map((m, i) => (
          <div key={i} className="mb-6">
            <div className="text-xs text-gray-400">{m.role}</div>
            <div className="mt-1">{m.text}</div>
            {m.table && <TableResponse table={m.table} />}
            {m.role === 'assistant' && <AnswerFeedback />}
          </div>
        ))}
      </div>
      <ChatInput onSend={sendQuestion} disabled={!sessionId} />
    </main>
  );
}
