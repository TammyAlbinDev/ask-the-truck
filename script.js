
// My proxy-key on Render.
// The address is NOT a secret.
// The key lives on Render, not here.

const proxyUrl = "https://proxy-key-lhu7.onrender.com/chat";

// Get the four HTML elements

const questionBox = document.getElementById("question");
const askButton = document.getElementById("ask-btn");
const statusText = document.getElementById("status");
const answer = document.getElementById("answer");

// Send a question to the proxy

async function askTruck() {

  // Check for an empty question

  if (questionBox.value.trim() === "") {
    statusText.textContent = "Type a question first.";
    return;
  }

  // Clear the old answer and show loading

  answer.textContent = "";
  statusText.textContent = "Thinking...";

  try {
    const response = await fetch(proxyUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        message: questionBox.value
      })
    });

    const data = await response.json();
    console.log(data);

    // Check for a server error

    if (!response.ok) {
      statusText.textContent = data.error;
      return;
    }

    // Success: clear the status and show the answer

    statusText.textContent = "";
    answer.textContent = data.reply;

  } catch (error) {

    // Handle connection errors

    statusText.textContent =
      "Can't reach the proxy. Try again in a minute.";
  }
}

// Run askTruck when the button is clicked

askButton.addEventListener("click", askTruck);
