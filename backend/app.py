"""
FitPro — Backend Flask
Lance avec :  python app.py
API disponible sur http://localhost:5000
"""

from flask import Flask, request, jsonify, session
from flask_cors import CORS
import hashlib
import database

app = Flask(__name__)
app.secret_key = 'fitpro_secret_2024_change_me'
CORS(app, supports_credentials=True, origins=['*'])

database.init_db()


# ── Utilitaires ────────────────────────────────────────────

def hash_pw(pw):
    return hashlib.sha256(pw.encode()).hexdigest()

def current_user_id():
    return session.get('user_id')

def require_auth(fn):
    from functools import wraps
    @wraps(fn)
    def wrapper(*args, **kwargs):
        if not current_user_id():
            return jsonify({'error': 'Non connecté'}), 401
        return fn(*args, **kwargs)
    return wrapper


# ── Auth ───────────────────────────────────────────────────

@app.route('/api/register', methods=['POST'])
def register():
    data = request.json or {}
    name  = (data.get('name') or '').strip()
    email = (data.get('email') or '').strip().lower()
    pw    = data.get('password') or ''
    photo = data.get('photo')   # base64 ou None

    if not name:
        return jsonify({'error': 'Nom requis'}), 400
    if not email or '@' not in email:
        return jsonify({'error': 'Email invalide'}), 400
    if len(pw) < 6:
        return jsonify({'error': 'Mot de passe trop court (min 6 caractères)'}), 400

    ok, err = database.create_user(name, email, hash_pw(pw), photo)
    if not ok:
        return jsonify({'error': err}), 409

    user = database.get_user_by_email(email)
    session['user_id'] = user['id']
    return jsonify({'ok': True, 'user': _safe_user(user)}), 201


@app.route('/api/login', methods=['POST'])
def login():
    data  = request.json or {}
    email = (data.get('email') or '').strip().lower()
    pw    = data.get('password') or ''

    user = database.get_user_by_email(email)
    if not user or user['pw_hash'] != hash_pw(pw):
        return jsonify({'error': 'Email ou mot de passe incorrect'}), 401

    session['user_id'] = user['id']
    return jsonify({'ok': True, 'user': _safe_user(user)})


@app.route('/api/logout', methods=['POST'])
def logout():
    session.clear()
    return jsonify({'ok': True})


@app.route('/api/me', methods=['GET'])
@require_auth
def me():
    user = database.get_user_by_email(
        database.get_conn().execute(
            'SELECT email FROM users WHERE id=?', (current_user_id(),)
        ).fetchone()['email']
    )
    profile = database.get_profile(current_user_id())
    return jsonify({'user': _safe_user(user), 'profile': profile})


# ── Profil & programme ─────────────────────────────────────

@app.route('/api/profile', methods=['POST'])
@require_auth
def save_profile():
    data = request.json or {}
    required = ['age', 'gender', 'weight', 'height', 'activity', 'goal']
    for field in required:
        if field not in data:
            return jsonify({'error': f'Champ manquant : {field}'}), 400

    database.save_profile(
        user_id  = current_user_id(),
        age      = int(data['age']),
        gender   = data['gender'],
        weight   = float(data['weight']),
        height   = float(data['height']),
        activity = float(data['activity']),
        goal     = data['goal'],
    )
    return jsonify({'ok': True, 'stats': _calc_stats(data)})


@app.route('/api/stats', methods=['POST'])
def stats():
    """Calcule les stats sans être connecté (utile pour le frontend)."""
    data = request.json or {}
    try:
        return jsonify(_calc_stats(data))
    except Exception as e:
        return jsonify({'error': str(e)}), 400


# ── Admin (debug) ──────────────────────────────────────────

@app.route('/api/users', methods=['GET'])
def users():
    """Liste tous les utilisateurs (désactiver en production)."""
    return jsonify(database.list_users())


# ── Helpers ────────────────────────────────────────────────

def _safe_user(user):
    return {
        'id':    user['id'],
        'name':  user['name'],
        'email': user['email'],
        'photo': user['photo'],
    }

def _calc_stats(data):
    age      = int(data['age'])
    gender   = data['gender']
    weight   = float(data['weight'])
    height   = float(data['height'])
    activity = float(data['activity'])
    goal     = data['goal']

    bmr = (10*weight + 6.25*height - 5*age + 5) if gender == 'm' \
          else (10*weight + 6.25*height - 5*age - 161)
    tdee       = round(bmr * activity)
    adj        = 300 if goal == 'gain' else -400
    target_cal = tdee + adj
    bmi        = round(weight / (height / 100) ** 2, 1)
    bmi_label  = ('Insuffisant' if bmi < 18.5 else
                  'Normal'      if bmi < 25   else
                  'Surpoids'    if bmi < 30   else 'Obésité')
    protein    = round(weight * (2.2 if goal == 'gain' else 1.8))
    fat        = round(target_cal * 0.25 / 9)
    carbs      = round((target_cal - protein*4 - fat*9) / 4)

    return {
        'bmi': bmi, 'bmi_label': bmi_label,
        'tdee': tdee, 'target_cal': target_cal, 'adj': adj,
        'protein': protein, 'fat': fat, 'carbs': carbs,
    }


if __name__ == '__main__':
    print('FitPro API demarre sur http://localhost:5000')
    app.run(debug=True, port=5000)
