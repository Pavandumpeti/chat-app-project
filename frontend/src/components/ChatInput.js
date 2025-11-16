import React, { useState } from 'react';

export default function ChatInput({onSend, disabled}){
  const [value, setValue] = useState('');
  return (
    <div className="flex gap-2">
      <input value={value} onChange={(e)=>setValue(e.target.value)} disabled={disabled} className="flex-1 px-3 py-2 rounded border bg-white dark:bg-gray-800" placeholder={disabled ? 'Create or select a session' : 'Ask a question...'} />
      <button onClick={()=>{ onSend(value); setValue(''); }} disabled={disabled} className="px-4 py-2 bg-blue-600 text-white rounded">Send</button>
    </div>
  );
}
