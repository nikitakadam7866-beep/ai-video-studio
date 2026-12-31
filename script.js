
const generateBtn = document.getElementById("generateBtn");
const promptBox = document.getElementById("prompt");
const statusText = document.getElementById("status");

generateBtn.addEventListener("click", function () {

    const prompt = promptBox.value.trim();

    if (prompt === "") {
        statusText.textContent = "Please enter a video description first.";
        return;
    }

    statusText.textContent =
        "Your prompt is ready. AI video generation engine is not connected yet.";
});
