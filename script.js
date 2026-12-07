
const form = document.getElementById("contactForm");
const result = document.getElementById("result");

form.addEventListener("submit", async function (event) {
    event.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const message = document.getElementById("message").value;

    try {
        const response = await fetch("http://localhost:3000/contact", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ name, email, message })
        });

        const data = await response.text();

        if (response.ok) {
            result.textContent = data;
            form.reset();
        } else {
            result.textContent = "Error: " + data;
        }

    } catch (error) {
        result.textContent = "Server connection failed!";
        console.error(error);
    }
});
