function sendMessage() {
    let input = document.querySelector("input");
    let message = input.value.trim();

    if (message === "") return;

    let chat = document.querySelector(".chat-box");

    let newMessage = document.createElement("div");
    newMessage.className = "message";
    newMessage.textContent = message;

    chat.insertBefore(newMessage, document.querySelector(".input-area"));

    input.value = "";

    setTimeout(() => {
        let botMessage = document.createElement("div");
        botMessage.className = "message";

        let text = message.toLowerCase();
        let answer = "";

        if (text.includes("salom")) {
            answer = "Va alaykum assalom! Sizga qanday yordam beray?";
        }
        else if (text.includes("isming")) {
            answer = "Mening ismim Turon AI!";
        }
        else if (text.includes("sen kimsan")) {
            answer = "Men Turon AI — sizning sun'iy intellekt yordamchingizman!";
        }
        else if (text.includes("seni kim yaratdi")) {
            answer = "Meni Muhammadqodir yaratmoqda!";
        }
        else if (text.includes("o'zbekiston poytaxti")) {
            answer = "O'zbekiston poytaxti — Toshkent!";
        }
        else if (text.includes("o'zbekiston qayerda")) {
            answer = "O'zbekiston Markaziy Osiyoda joylashgan!";
        }
        else if (text.includes("yaxshimisan")) {
            answer = "Rahmat, yaxshiman! Siz-chi?";
        }
        else if (text.includes("nima qila olasan")) {
            answer = "Men savollaringizga javob berishga yordam beraman!";
        }
        else if (text.includes("rahmat")) {
            answer = "Arzimaydi! Yana yordam kerakmi?";
        }
        else {
            answer = "Bu savolga hozircha javob topa olmadim.";
        }

        botMessage.textContent = answer;

        chat.insertBefore(botMessage, document.querySelector(".input-area"));

    }, 700);
}



