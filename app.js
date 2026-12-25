
async function demoChat() {
  const q = document.getElementById('chatQuestion').value.trim();
  const result = document.getElementById('chatResult');

  if (!q) {
    result.textContent = 'કૃપા કરીને પ્રશ્ન લખો.';
    return;
  }

  result.textContent = 'AI જવાબ તૈયાર કરી રહ્યું છે...';

  try {
    const response = await fetch(
      'https://gujarat-teacher-ai.edupandya.workers.dev/chat',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ message: q })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || 'AI Server error');
    }

    result.textContent = data.reply || 'જવાબ મળ્યો નથી.';
  } catch (error) {
    result.textContent = 'AI જોડાણમાં સમસ્યા: ' + error.message;
  }
}
