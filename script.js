
let health = 25;
let currentMeme = null;

const emojis = {
    trees: "🌳",
    energy: "☀️",
    transport: "🚲",
    recycling: "♻️"
};

async function generateMeme() {
    const category = document.getElementById("category").value;

    try {
        const response = await fetch(
            `/api/meme?category=${category}`
        );

        if (!response.ok) {
            throw new Error("Ошибка генерации");
        }

        const meme = await response.json();

        currentMeme = meme;

        document.getElementById("meme-emoji").textContent =
            emojis[meme.category];

        document.getElementById("meme-top").textContent =
            meme.top;

        document.getElementById("meme-bottom").textContent =
            meme.bottom;

        document.getElementById("meme-tip").textContent =
            "💡 " + meme.tip;

        const card = document.getElementById("meme-card");

        card.classList.remove("pop");
        void card.offsetWidth;
        card.classList.add("pop");

    } catch (error) {
        alert("Не удалось создать мем. Попробуй ещё раз!");
    }
}


function helpPlanet() {
    health = Math.min(100, health + 15);

    document.getElementById("health").style.width =
        health + "%";

    let text;

    if (health >= 100) {
        text = "🌍 Отлично! Ты настоящий защитник планеты!";
    } else if (health >= 70) {
        text = "💚 Планета становится здоровее!";
    } else if (health >= 40) {
        text = "🌱 Есть улучшения! Продолжай!";
    } else {
        text = "🌍 Первый шаг сделан! Не останавливайся!";
    }

    document.getElementById("health-text").textContent = text;
}


function downloadMeme() {
    if (!currentMeme) {
        alert("Сначала создай мем!");
        return;
    }

    const canvas = document.createElement("canvas");
    canvas.width = 900;
    canvas.height = 650;

    const ctx = canvas.getContext("2d");

    const gradient = ctx.createLinearGradient(
        0, 0, 900, 650
    );

    gradient.addColorStop(0, "#165c4b");
    gradient.addColorStop(1, "#0b2939");

    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 900, 650);

    ctx.textAlign = "center";

    ctx.font = "90px Arial";
    ctx.fillStyle = "white";

    ctx.fillText(
        emojis[currentMeme.category],
        450, 150
    );

    ctx.font = "bold 38px Arial";
    ctx.fillStyle = "#ffffff";

    ctx.fillText(
        currentMeme.top,
        450, 260,
        820
    );

    ctx.font = "30px Arial";
    ctx.fillStyle = "#caffb8";

    ctx.fillText(
        currentMeme.bottom,
        450, 340,
        820
    );

    ctx.font = "22px Arial";
    ctx.fillStyle = "#8dff9c";

    ctx.fillText(
        currentMeme.tip,
        450, 510,
        820
    );

    ctx.font = "bold 28px Arial";
    ctx.fillStyle = "white";

    ctx.fillText("🌍 ECO MEME", 450, 590);

    const link = document.createElement("a");

    link.download = "eco-meme.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
}
