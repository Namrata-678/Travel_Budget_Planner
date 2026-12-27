from flask import Flask

app = Flask(__name__)


@app.route("/")
def home():
    return "Travel Budget Planner Backend is running!"


if __name__ == "__main__":
    app.run(debug=True)