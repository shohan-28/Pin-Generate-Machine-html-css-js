document.addEventListener("DOMContentLoaded", () => {
     const input = document.querySelector(".input-section input");
    let generateInput = document.getElementById("generate-input");
    let generateButton = document.getElementById("generate-btn");
    let submitBtn = document.getElementById("submit-btn");
    let notifyError = document.getElementById("error-msg");
    let notifySuccess = document.getElementById("success-msg");
    const buttons = document.querySelectorAll(".numbers .button");
    const triesLeftText = document.querySelector(".action-left");


    function GeneratePin() {
        let pin = Math.floor(1000 + Math.random() * 9000);
        generateInput.value = pin;
        input.value = "";
        notifyError.style.display = "none";
        notifySuccess.style.display = "none";
        tries = 3;
        triesLeftText.textContent = `${tries} try left`;
        submitBtn.disabled = false;
    }

    generateButton.addEventListener("click", GeneratePin);


    buttons.forEach(btn => {
        btn.addEventListener("click", () => {
            if (btn.textContent === "C") {
                input.value = "";
            }
            else if (btn.textContent === "<") {
                input.value = input.value.slice(0, -1);
            }
            else {
                if (input.value.length < 4 ) {
                    input.value = input.value + btn.textContent;
                }
               
            }
        })
    })

    submitBtn.addEventListener("click", () => {
        notifyError.style.display = "none";
        notifySuccess.style.display = "none";

        if (input.value === generateInput.value && input.value != "") {
            notifySuccess.style.display = "block";
        }
        else {
            notifyError.style.display = "block";
            tries--;
            if (tries <= 0) {
                submitBtn.disabled = true;
                triesLeftText.textContent = `No tries left`;
            } else {
                triesLeftText.textContent = `${tries} try left`;
            }
        }
    })

    notifyError.style.display = "none";
    notifySuccess.style.display = "none";
    triesLeftText.textContent = `${tries} try left`;

});
