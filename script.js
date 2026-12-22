
// Change WESTWOOD to your actual secret code
const SECRET_CODE = "WESTWOOD";

const inputs = Array.from(
    document.querySelectorAll(".code-letter")
);

const verifyButton = document.getElementById("verifyButton");
const result = document.getElementById("result");

// Automatically move to the next box
inputs.forEach((input, index) => {

    input.addEventListener("input", () => {

        input.value = input.value
            .replace(/[^a-zA-Z]/g, "")
            .toUpperCase()
            .slice(0, 1);

        if (input.value && index < 7) {
            inputs[index + 1].focus();
        }

        result.className = "result";
        result.textContent = "SYSTEM STATUS: CODE IN PROGRESS";

    });

    // Backspace moves to the previous box
    input.addEventListener("keydown", (event) => {

        if (
            event.key === "Backspace" &&
            !input.value &&
            index > 0
        ) {
            inputs[index - 1].focus();
        }

        if (event.key === "Enter") {
            verifyCode();
        }

    });

    // Allow pasting all 8 letters
    input.addEventListener("paste", (event) => {

        event.preventDefault();

        const pasted = event.clipboardData
            .getData("text")
            .replace(/[^a-zA-Z]/g, "")
            .toUpperCase()
            .slice(0, 8);

        inputs.forEach((box, i) => {
            box.value = pasted[i] || "";
        });

        inputs[Math.min(pasted.length, 7)].focus();

        result.className = "result";
        result.textContent = "SYSTEM STATUS: CODE IN PROGRESS";

    });

});

// Verify the code
function verifyCode() {

    const enteredCode = inputs
        .map(input => input.value)
        .join("");

    if (enteredCode.length !== 8) {

        result.className = "result error";
        result.textContent = "PLEASE ENTER ALL 8 LETTERS.";

        return;
    }

    // Exact sequence comparison
    if (enteredCode === SECRET_CODE) {

        result.className = "result success";

        result.innerHTML =
            "<strong>ACCESS GRANTED!</strong><br>" +
            "<strong>CONGRATULATIONS!</strong><br>" +
            "YOU HAVE SUCCESSFULLY ESCAPED FROM " +
            "WESTWOOD HIGH SCHOOL!<br><br>" +

            "<strong>YOUR ESCAPE IS COMPLETE!</strong><br><br>" +

            "<strong>ENJOYED THE CHALLENGE?</strong><br>" +
            "If you enjoyed this book and would like to see " +
            "more adventures like this, please leave us your feedback!<br><br>" +

            "<strong>THANK YOU FOR PLAYING!</strong><br>" +
            "ATLAS PRESS";

    } else {

        result.className = "result error";

        result.innerHTML =
            "<strong>ACCESS DENIED!</strong><br>" +
            "The code is incorrect. Check your letters and their order.";

    }

}

verifyButton.addEventListener("click", verifyCode);
