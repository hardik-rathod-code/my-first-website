const helloButton = document.querySelector("#hello-button");
const buttonMessage = document.querySelector("#button-message");

helloButton.addEventListener("click", () => {
  buttonMessage.hidden = false;
  helloButton.textContent = "Hello, you! ✓";
});
