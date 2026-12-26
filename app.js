function showPage(pageId) {
  document.querySelectorAll("main .panel").forEach(panel => {
    panel.classList.add("hidden");
  });

  const page = document.getElementById(pageId);
  if (page) page.classList.remove("hidden");
}

function selectExam(exam) {
  const message = document.getElementById("examMessage");
  if (message) {
    message.textContent = exam + " પસંદ કરેલી છે.";
  }
}

function checkAnswer(button, correct) {
  const result = document.getElementById("answerResult");

  if (result) {
    result.textContent = correct
      ? "સાચો જવાબ! શાબાશ."
      : "જવાબ ખોટો છે. ફરી પ્રયત્ન કરો.";
  }
}

async function demoChat() {
  const input = document.getElementById("chatQuestion");
  const result = document.getElementById("chatResult");
  const question = input ? input.value.trim() : "";

  if (!result) return;

  if (!question) {
    result.textContent = "કૃપા કરીને પ્રશ્ન લખો.";
    return;
  }

  result.textContent = "AI જવાબ તૈયાર કરી રહ્યું છે...";

  try {
    const response = await fetch(
      "https://gujarat-teacher-ai.edupandya.workers.dev/chat",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ question })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Server error");
    }

    result.textContent = data.reply || "જવાબ મળ્યો નથી.";

  } catch (error) {
    result.textContent = "ભૂલ: " + error.message;
  }
}
