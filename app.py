"""Desktop launcher for PUBG SECRET ROOM (Windows)."""
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import json
import os
import socket
import sqlite3
import sys
import threading
import webbrowser

import webview

HOST = "127.0.0.1"


def resource_dir() -> Path:
    # PyInstaller extracts bundled website files into _MEIPASS.
    if getattr(sys, "frozen", False) and hasattr(sys, "_MEIPASS"):
        return Path(sys._MEIPASS)
    return Path(__file__).resolve().parent


BASE_DIR = resource_dir()


def writable_data_dir() -> Path:
    # Keep the database outside the temporary PyInstaller folder.
    root = Path(os.environ.get("LOCALAPPDATA", Path.home())) / "PUBG_SECRET_ROOM"
    root.mkdir(parents=True, exist_ok=True)
    return root


DB_PATH = writable_data_dir() / "content.db"


def init_database() -> None:
    with sqlite3.connect(DB_PATH) as connection:
        connection.execute(
            """CREATE TABLE IF NOT EXISTS contacts (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                title TEXT NOT NULL,
                link_text TEXT NOT NULL,
                href TEXT NOT NULL
            )"""
        )
        count = connection.execute("SELECT COUNT(*) FROM contacts").fetchone()[0]
        if count == 0:
            connection.executemany(
                "INSERT INTO contacts (title, link_text, href) VALUES (?, ?, ?)",
                [
                    ("📱 Telegram-канал", "@RoomPubg26", "https://t.me/RoomPubg26"),
                    ("📧 Связь с разработчиком", "ryabda1904@gmail.com", "mailto:ryabda1904@gmail.com"),
                ],
            )


class SiteHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(BASE_DIR), **kwargs)

    def do_GET(self):
        if self.path == "/api/contacts":
            with sqlite3.connect(DB_PATH) as connection:
                connection.row_factory = sqlite3.Row
                rows = connection.execute(
                    "SELECT title, link_text AS linkText, href FROM contacts ORDER BY id"
                ).fetchall()
            payload = json.dumps([dict(row) for row in rows], ensure_ascii=False).encode("utf-8")
            self.send_response(200)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.send_header("Content-Length", str(len(payload)))
            self.end_headers()
            self.wfile.write(payload)
            return
        super().do_GET()

    def log_message(self, format, *args):
        # Avoid showing server logs in a console window.
        pass


def free_port() -> int:
    with socket.socket() as sock:
        sock.bind((HOST, 0))
        return sock.getsockname()[1]


def main() -> None:
    init_database()
    port = free_port()
    server = ThreadingHTTPServer((HOST, port), SiteHandler)
    server_thread = threading.Thread(target=server.serve_forever, daemon=True)
    server_thread.start()
    url = f"http://{HOST}:{port}/index.html"

    try:
        # Native application window; it does not open a separate browser tab.
        webview.create_window(
            "PUBG SECRET ROOM",
            url,
            width=1200,
            height=800,
            min_size=(800, 600),
            background_color="#101010",
        )
        webview.start()
    finally:
        server.shutdown()
        server.server_close()


if __name__ == "__main__":
    main()
