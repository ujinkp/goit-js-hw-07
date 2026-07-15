const textInput = document.querySelector("#name-input");
const spanOutput = document.querySelector("#name-output");

textInput.addEventListener("input", (event) => {
  const trimmedInputValue = event.currentTarget.value.trim();
  spanOutput.textContent =
    trimmedInputValue === "" ? "Anonymous" : trimmedInputValue;
});
