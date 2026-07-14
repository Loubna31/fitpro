import sqlite3
import os

DB_PATH = os.path.join(os.path.dirname(__file__), 'fitpro.db')

def get_conn():
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn

def init_db():
    conn = get_conn()
    conn.execute('''
        CREATE TABLE IF NOT EXISTS users (
            id       INTEGER PRIMARY KEY AUTOINCREMENT,
            name     TEXT    NOT NULL,
            email    TEXT    NOT NULL UNIQUE,
            pw_hash  TEXT    NOT NULL,
            photo    TEXT,
            created  DATETIME DEFAULT CURRENT_TIMESTAMP
        )
    ''')
    conn.execute('''
        CREATE TABLE IF NOT EXISTS profiles (
            user_id  INTEGER PRIMARY KEY REFERENCES users(id),
            age      INTEGER,
            gender   TEXT,
            weight   REAL,
            height   REAL,
            activity REAL,
            goal     TEXT,
            updated  DATETIME DEFAULT CURRENT_TIMESTAMP
        )
    ''')
    conn.commit()
    conn.close()

def create_user(name, email, pw_hash, photo=None):
    conn = get_conn()
    try:
        conn.execute(
            'INSERT INTO users (name, email, pw_hash, photo) VALUES (?, ?, ?, ?)',
            (name, email, pw_hash, photo)
        )
        conn.commit()
        return True, None
    except sqlite3.IntegrityError:
        return False, 'Email déjà utilisé'
    finally:
        conn.close()

def get_user_by_email(email):
    conn = get_conn()
    row = conn.execute('SELECT * FROM users WHERE email = ?', (email,)).fetchone()
    conn.close()
    return dict(row) if row else None

def save_profile(user_id, age, gender, weight, height, activity, goal):
    conn = get_conn()
    conn.execute('''
        INSERT INTO profiles (user_id, age, gender, weight, height, activity, goal)
        VALUES (?, ?, ?, ?, ?, ?, ?)
        ON CONFLICT(user_id) DO UPDATE SET
            age=excluded.age, gender=excluded.gender, weight=excluded.weight,
            height=excluded.height, activity=excluded.activity, goal=excluded.goal,
            updated=CURRENT_TIMESTAMP
    ''', (user_id, age, gender, weight, height, activity, goal))
    conn.commit()
    conn.close()

def get_profile(user_id):
    conn = get_conn()
    row = conn.execute('SELECT * FROM profiles WHERE user_id = ?', (user_id,)).fetchone()
    conn.close()
    return dict(row) if row else None

def list_users():
    conn = get_conn()
    rows = conn.execute('SELECT id, name, email, created FROM users ORDER BY created DESC').fetchall()
    conn.close()
    return [dict(r) for r in rows]
