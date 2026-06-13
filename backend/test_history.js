const history = [{"role": "assistant", "content": "Hi!"}];

let formattedHistory = [];
let lastRole = null;

for (const msg of (history || [])) {
  const currentRole = msg.role === 'assistant' ? 'model' : 'user';
  
  if (formattedHistory.length === 0 && currentRole !== 'user') continue;
  if (currentRole === lastRole) continue;

  formattedHistory.push({
    role: currentRole,
    parts: [{ text: msg.content }]
  });
  lastRole = currentRole;
}

if (formattedHistory.length > 0 && formattedHistory[formattedHistory.length - 1].role === 'user') {
  formattedHistory.pop();
}

console.log(JSON.stringify(formattedHistory, null, 2));
