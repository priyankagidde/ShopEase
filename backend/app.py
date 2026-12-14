import os
from pathlib import Path

import mysql.connector
from dotenv import load_dotenv
from flask import Flask, jsonify, send_from_directory

# Find the main ShopEase folder
BASE_DIR = Path(__file__).resolve().parent.parent

# Load database settings from .env
load_dotenv(BASE_DIR / ".env")

# Create Flask application
app = Flask(
    __name__,
    static_folder=str(BASE_DIR / "frontend"),
    static_url_path="/static"
)

# Connect to MySQL
def get_db_connection():
    return mysql.connector.connect(
        host=os.getenv("DB_HOST"),
        user=os.getenv("DB_USER"),
        password=os.getenv("DB_PASSWORD"),
        database=os.getenv("DB_NAME"),
        port=int(os.getenv("DB_PORT", "3306"))
    )

# Display the home page

@app.route("/")
def home():
    return send_from_directory(BASE_DIR,"index.html")

@app.route("/style.css")
def css():
    return send_from_directory(BASE_DIR,"style.css")

@app.route("/script.js")
def js():
    return send_from_directory(BASE_DIR,"script.js") 
    

# Get products from MySQL
@app.route("/api/products")
def get_products():
    connection = None
    cursor = None

    try:
        connection = get_db_connection()
        cursor = connection.cursor(dictionary=True)

        cursor.execute("SELECT * FROM products")
        products = cursor.fetchall()

        return jsonify(products)

    except mysql.connector.Error:
        app.logger.exception("Database connection error")
        return jsonify({"error": "Could not retrieve products"}), 500

    finally:
        if cursor:
            cursor.close()
        if connection and connection.is_connected():
            connection.close()


if __name__ == "__main__":
    try:
        connection = get_db_connection()
        print("MySQL Connected Successfully!")
        connection.close()
    except Exception as e:
        print("MySQL Connection Failed:", e)

    app.run(debug=True)
