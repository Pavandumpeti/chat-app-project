const { nanoid } = require('nanoid');

const sessions = [
  {
    id: nanoid(8),
    title: 'Shopping list analysis',
    createdAt: new Date().toISOString(),
    lastUpdated: new Date().toISOString(),
    messages: [
      { role: 'system', text: 'Welcome to the mock session.' },
      { role: 'user', text: 'Show me items and prices.' },
      {
        role: 'assistant',
        text: 'Here is a table of items.',
        table: {
          columns: ['Item', 'Price', 'Qty'],
          rows: [
            ['Apple', '2.50', '4'],
            ['Bread', '1.75', '2']
          ]
        }
      }
    ]
  },
  {
    id: nanoid(8),
    title: 'Sales summary',
    createdAt: new Date().toISOString(),
    lastUpdated: new Date().toISOString(),
    messages: [
      { role: 'system', text: 'Sales session' },
      { role: 'user', text: 'Summarize monthly sales.' },
      {
        role: 'assistant',
        text: 'Monthly sales summary table.',
        table: {
          columns: ['Month', 'Revenue', 'Growth%'],
          rows: [
            ['Jan', '2000', '5%'],
            ['Feb', '2300', '15%']
          ]
        }
      }
    ]
  }
];

module.exports = { sessions };
