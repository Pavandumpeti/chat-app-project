import React from 'react';
export default function ThemeToggle({theme, setTheme}){
  return (
    <button onClick={()=> setTheme(theme==='light'?'dark':'light')} className="px-3 py-1 border rounded">
      {theme==='light' ? 'Dark' : 'Light'}
    </button>
  );
}
