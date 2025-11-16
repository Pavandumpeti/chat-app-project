import React, { useState } from 'react';

export default function AnswerFeedback(){
  const [state, setState] = useState(null); 
  return (
    <div className="mt-2 flex items-center gap-2 text-sm">
      <button onClick={()=> setState(state==='like'?null:'like')} className={'px-2 py-1 rounded border ' + (state==='like'?'bg-green-600 text-white':'')}>👍</button>
      <button onClick={()=> setState(state==='dislike'?null:'dislike')} className={'px-2 py-1 rounded border ' + (state==='dislike'?'bg-red-600 text-white':'')}>👎</button>
    </div>
  );
}
