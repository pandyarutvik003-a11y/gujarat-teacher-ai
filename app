async function demoChat(){
  const q = document.getElementById('chatQuestion').value.trim();
  const result = document.getElementById('chatResult');

  if(!q){
    result.textContent = 'કૃપા કરીને પ્રશ્ન લખો.';
    return;
  }

  result.textContent = 'જવાબ આવી રહ્યો છે...';

  try {
    const response = await fetch(
      'https://gujarat-teacher-ai.edupandya.workers.dev/chat',
      {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({question: q})
      }
    );

    const data = await response.json();

    if(!response.ok) throw new Error(data.error || 'Server error');

    result.textContent = data.reply || 'જવાબ મળ્યો નથી.';
  } catch(error) {
    result.textContent = 'ભૂલ: ' + error.message;
  }
}
