async function sendMessage() {
    const input = document.querySelector("input");
    const chat = document.querySelector(".chat-box");
    const inputArea = document.querySelector(".input-area");

    const message = input.value.trim();

    if (message === "") return;

    // Tugmani vaqtincha bloklash
    const button = inputArea.querySelector("button");
    button.disabled = true;

    // Foydalanuvchi xabari
    const newMessage = document.createElement("div");
    newMessage.className = "message";
    newMessage.textContent = message;

    chat.insertBefore(newMessage, inputArea);

    input.value = "";

    // Chatni pastga tushirish
    chat.scrollTo({
        top: chat.scrollHeight,
        behavior: "smooth"
    });

    // Bot javobi uchun joy
    const botMessage = document.createElement("div");
    botMessage.className = "message";
    botMessage.textContent = "Turon AI javob tayyorlamoqda...";

    chat.insertBefore(botMessage, inputArea);

    chat.scrollTo({
        top: chat.scrollHeight,
        behavior: "smooth"
    });

    try {
        // Backendga xabar yuborish
        const response = await fetch("http://localhost:3000/api/chat", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                message: message
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Server xatosi!");
        }

        // Bot javobini chiqarish
        botMessage.textContent = data.reply;

    } catch (error) {
        botMessage.textContent =
            "Server bilan bog‘lanishda xatolik yuz berdi!";

        console.error("Turon AI xatosi:", error);

    } finally {
        // Tugmani qayta faollashtirish
        button.disabled = false;
        input.focus();

        // Javobdan keyin ham pastga tushirish
        chat.scrollTo({
            top: chat.scrollHeight,
            behavior: "smooth"
        });
    }
}

// Enter tugmasi orqali yuborish
document.querySelector("input").addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        event.preventDefault();
        sendMessage();
    }
});


