// regex pattern
const pattern = {
    username: /^[a-z\d]{5,12}$/,
    email: /^([a-z\d\.-]+)@([a-z\d-]+)\.([a-z]{2,6})(\.[a-z]{2,6})?$/,
    password: /^[\w@-]{8,20}$/,
    telephone: /^\d{12}$/,
}


// selectors
const body = document.querySelector("body")
const inputs = document.querySelectorAll("input")
const btn = document.querySelector("button")
const smalls = document.querySelectorAll("small")
const alert = document.querySelector(".alert")


// adding event to inputs
inputs.forEach(input => {
    input.addEventListener("keyup", (e) => {
        e.preventDefault()

        // checking wether all input fields are filled
        const isFilled = Array.from(inputs).every(input => input.value)

        // validating every field
        validate(e.target, pattern[e.target.name])

        if (isFilled) {
            alert.innerText = ""
            alert.classList.remove("error")
            alert.classList.remove("success")
            btn.removeAttribute("disabled")
        }
    })
});

// adding event to button
btn.addEventListener("click", (e) => {
    e.preventDefault()
    // checking wether all input fields are filled
    const isFilled = Array.from(inputs).every(input => input.value)

    inputs.forEach(input => {
        if (!isFilled) {
            alert.innerText = "Fields must be filled out"
            alert.classList.add("error")
            btn.setAttribute("disabled", true)
        } else {
            body.style.cursor = "wait"
            btn.setAttribute("disabled", true)
            setTimeout(() => {
                body.style.cursor = "inherit"
                alert.innerText = "Submitted successfully"
                alert.classList.add("success")
                input.value = ""
                setTimeout(() => {
                    alert.classList.remove("success")
                    alert.innerText = ""
                    btn.removeAttribute("disabled")
                }, 2000);
            }, 3000);
        }
    })
})

// validating function
function validate(target, regex) {
    if (regex.test(target.value)) {
        target.nextElementSibling.classList.remove("invalid")
    } else {
        target.nextElementSibling.classList.add("invalid")
    }
}