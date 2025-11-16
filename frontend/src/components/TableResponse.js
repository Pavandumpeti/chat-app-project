import React from 'react';

export default function TableResponse({table}){
  if(!table) return null;
  return (
    <div className="mt-3 overflow-auto rounded border">
      <table className="min-w-full">
        <thead className="bg-gray-50 dark:bg-gray-700">
          <tr>
            {table.columns.map((c,i)=> <th key={i} className="px-4 py-2 text-left text-sm">{c}</th>)}
          </tr>
        </thead>
        <tbody className="bg-white dark:bg-gray-800 divide-y">
          {table.rows.map((r,ri)=> (
            <tr key={ri}>
              {r.map((cell,ci)=> <td key={ci} className="px-4 py-2 text-sm">{cell}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
