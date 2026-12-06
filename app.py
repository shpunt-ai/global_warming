
from flask import Flask, render_template, jsonify, request
import random

app = Flask(__name__)

MEMES = {
    "trees": [
        {
            "top": "Когда посадил дерево",
            "bottom": "И стал причиной кислородного апдейта планеты 🌳",
            "tip": "Посади дерево или поддержи восстановление лесов!"
        },
        {
            "top": "Лес: существует",
            "bottom": "Ты: вот тебе ещё 100 деревьев!",
            "tip": "Сохраняй леса и не допускай вырубки."
        }
    ],
    "energy": [
        {
            "top": "Солнце светит бесплатно",
            "bottom": "А ты всё ещё платишь за уголь? ☀️",
            "tip": "Поддерживай использование солнечной и ветровой энергии."
        },
        {
            "top": "Включил солнечную панель",
            "bottom": "Угольная электростанция расстроилась",
            "tip": "Выбирай возобновляемые источники энергии."
        }
    ],
    "transport": [
        {
            "top": "Пересел на велосипед",
            "bottom": "Планета отправила тебе сердечко 🚲",
            "tip": "Чаще ходи пешком, используй велосипед или общественный транспорт."
        },
        {
            "top": "Пробки на дорогах",
            "bottom": "Я просто еду на велосипеде",
            "tip": "Сокращай поездки на автомобиле, когда это возможно."
        }
    ],
    "recycling": [
        {
            "top": "Отсортировал мусор",
            "bottom": "Экологический герой разблокирован ♻️",
            "tip": "Сортируй отходы и используй вещи повторно."
        },
        {
            "top": "Пластиковая бутылка",
            "bottom": "Не сегодня, свалка!",
            "tip": "Сокращай одноразовый пластик."
        }
    ]
}


@app.route("/")
def home():
    return render_template("index.html")


@app.route("/api/meme")
def generate_meme():
    category = request.args.get("category", "all")

    if category == "all":
        selected_category = random.choice(list(MEMES.keys()))
    elif category in MEMES:
        selected_category = category
    else:
        return jsonify({"error": "Неизвестная категория"}), 400

    meme = random.choice(MEMES[selected_category])

    return jsonify({
        "category": selected_category,
        "top": meme["top"],
        "bottom": meme["bottom"],
        "tip": meme["tip"]
    })


if __name__ == "__main__":
    app.run(debug=True)
