
from flask import Flask, render_template

app = Flask(__name__)

@app.route("/")
def home():
    return render_template("home.html")

@app.route("/theme-test")
def theme_test():
    return render_template("theme_test.html")

if __name__ == "__main__":
    app.run(debug=True)
