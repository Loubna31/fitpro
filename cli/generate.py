"""
FitPro CLI — Générateur de programme en ligne de commande
Usage : python generate.py
"""

import sys
import os

# Force UTF-8 sur Windows
if sys.platform == 'win32':
    sys.stdout.reconfigure(encoding='utf-8', errors='replace')
    sys.stderr.reconfigure(encoding='utf-8', errors='replace')

# Colorama pour Windows
try:
    from colorama import init, Fore, Style
    init()
    C = {
        'title':  Fore.CYAN + Style.BRIGHT,
        'ok':     Fore.GREEN + Style.BRIGHT,
        'warn':   Fore.YELLOW,
        'err':    Fore.RED,
        'blue':   Fore.BLUE + Style.BRIGHT,
        'pink':   Fore.MAGENTA + Style.BRIGHT,
        'bold':   Style.BRIGHT,
        'reset':  Style.RESET_ALL,
    }
except ImportError:
    C = {k: '' for k in ['title','ok','warn','err','blue','pink','bold','reset']}


# ── Données du programme (Semaine 1 de chaque objectif) ────

PROG = {
    'gain': {
        'label': 'Prise de masse 💪',
        'weeks': [
            {
                'label': 'S1 — Force de base',
                'days': [
                    ('Lun', 'Jambes 🦵', [
                        ('Squat barre',            '4×8-10',  '90s'),
                        ('Presse à cuisses',        '3×10-12', '75s'),
                        ('Fentes marchées halt.',   '3×12/j',  '60s'),
                        ('Leg curl couché',         '3×12-15', '60s'),
                        ('Extensions quad.',        '3×15',    '60s'),
                        ('Mollets debout',          '4×20',    '45s'),
                    ]),
                    ('Mar', 'Dos & Biceps 💪', [
                        ('Tractions pronation',     '4×6-10',  '90s'),
                        ('Rowing barre',            '3×8-10',  '90s'),
                        ('Tirage horizontal câble', '3×10-12', '75s'),
                        ('Tirage poulie haute',     '3×12',    '60s'),
                        ('Curl haltères alternés',  '3×12/b',  '60s'),
                        ('Curl marteau',            '3×12',    '60s'),
                    ]),
                    ('Mer', 'REPOS ACTIF 🧘', []),
                    ('Jeu', 'Épaules & Triceps 🎯', [
                        ('Développé militaire',     '4×8-10',  '90s'),
                        ('Élévations latérales',    '3×15',    '60s'),
                        ('Élévations frontales',    '3×12',    '60s'),
                        ('Oiseau deltoïdes',        '3×15',    '60s'),
                        ('Dips triceps',            '3×10-15', '75s'),
                        ('Extension triceps câble', '3×15',    '60s'),
                    ]),
                    ('Ven', 'Pectoraux 🫁', [
                        ('Développé couché barre',  '4×6-10',  '90s'),
                        ('Développé incliné halt.', '3×10-12', '75s'),
                        ('Écarté câble croisé',     '3×12-15', '60s'),
                        ('Pompes déclinées',        '3×max',   '60s'),
                        ('Pec deck machine',        '3×15',    '60s'),
                    ]),
                    ('Sam', 'Full Body & Cardio 🏃', [
                        ('Burpees',                 '3×12',    '60s'),
                        ('Kettlebell swing',        '4×15',    '60s'),
                        ('Mountain climbers',       '3×20/j',  '45s'),
                        ('Box jumps',               '3×8',     '75s'),
                        ('Gainage planche',         '3×45s',   '30s'),
                    ]),
                    ('Dim', 'REPOS COMPLET 😴', []),
                ]
            },
            {'label': 'S2 — Hypertrophie'},
            {'label': 'S3 — Intensité'},
            {'label': 'S4 — Pic'},
        ]
    },
    'loss': {
        'label': 'Perte de poids 🔥',
        'weeks': [
            {
                'label': 'S1 — Cardio base',
                'days': [
                    ('Lun', 'Jambes 🦵', [
                        ('Squat barre tempo',       '4×12',    '60s'),
                        ('Fentes arrière halt.',    '3×12/j',  '60s'),
                        ('Leg press pied haut',     '3×15',    '60s'),
                        ('Leg curl assis',          '3×15',    '60s'),
                        ('Mollets machine',         '3×20',    '45s'),
                    ]),
                    ('Mar', 'Dos & Cardio 💪', [
                        ('Tractions supination',    '3×max',   '90s'),
                        ('Rowing haltère uni.',     '3×12/b',  '60s'),
                        ('Tirage poulie haute',     '3×15',    '60s'),
                        ('Gainage roue abdo',       '3×10',    '60s'),
                        ('HIIT vélo 20 min',        '1×20min', '—'),
                    ]),
                    ('Mer', 'REPOS ACTIF 🧘', []),
                    ('Jeu', 'Épaules & Core 🎯', [
                        ('Développé militaire',     '3×12',    '60s'),
                        ('Élévations latérales',    '3×20',    '45s'),
                        ('Face pull câble',         '3×15',    '60s'),
                        ('Russian twist',           '3×20',    '45s'),
                        ('Crunch bicycle',          '3×20',    '45s'),
                    ]),
                    ('Ven', 'HIIT Full Body 🔥', [
                        ('Circuit squat+pompe+burpee', '4×10 chacun', '90s'),
                        ('Fentes sautées',          '3×20',    '60s'),
                        ('Kettlebell swing',        '3×20',    '60s'),
                        ('Corde à sauter',          '3×2min',  '60s'),
                        ('Gainage planche',         '3×60s',   '30s'),
                    ]),
                    ('Sam', 'Cardio doux 🚶', [
                        ('Marche rapide / jogging', '1×35min', '—'),
                        ('Étirements dynamiques',   '1×15min', '—'),
                    ]),
                    ('Dim', 'REPOS COMPLET 😴', []),
                ]
            },
            {'label': 'S2 — Brûle graisses'},
            {'label': 'S3 — Intensification'},
            {'label': 'S4 — Pic brûlage'},
        ]
    }
}

GLUTES_BONUS = [
    ('Hip thrust barre',        '3×12',    '75s'),
    ('Abductions machine',      '3×20',    '45s'),
    ('Pont fessier unilatéral', '3×15/j',  '30s'),
]

MEALS = {
    'gain': {
        'total': 2650,
        'meals': [
            ('Petit-déjeuner',         650, ['Flocons avoine 100g', 'Banane', 'Œufs ×3', 'Lait 250ml']),
            ('Collation matin',        300, ['Yaourt grec 200g', 'Noix cajou 30g', 'Fruit']),
            ('Déjeuner',               700, ['Poulet grillé 200g', 'Riz basmati 150g', 'Légumes sautés']),
            ('Collation post-training',400, ['Whey 30g', 'Patate douce 200g', 'Beurre cacahuète']),
            ('Dîner',                  600, ['Saumon 200g', 'Quinoa 100g', 'Brocoli vapeur', 'Avocat']),
        ]
    },
    'loss': {
        'total': 1680,
        'meals': [
            ('Petit-déjeuner',         400, ['Œufs brouillés ×3', 'Épinards', 'Pain complet ×1', 'Thé vert']),
            ('Collation',              180, ['Yaourt grec 0% 150g', 'Framboises']),
            ('Déjeuner',               500, ['Blanc poulet 180g', 'Légumes grillés 300g', 'Lentilles 100g']),
            ('Collation post-training',220, ['Whey isolat 30g', 'Pomme']),
            ('Dîner',                  380, ['Cabillaud 200g', 'Haricots verts 200g', 'Tomates + cottage']),
        ]
    }
}


# ── Fonctions ──────────────────────────────────────────────

def ask(prompt, validator=None, choices=None):
    while True:
        val = input(f'{C["bold"]}{prompt}{C["reset"]} ').strip()
        if choices and val not in choices:
            print(f'{C["err"]}  → Choix valides : {", ".join(choices)}{C["reset"]}')
            continue
        if validator:
            try:
                return validator(val)
            except Exception:
                print(f'{C["err"]}  → Valeur invalide{C["reset"]}')
        else:
            if val:
                return val
            print(f'{C["err"]}  → Ce champ est obligatoire{C["reset"]}')


def calc_stats(age, gender, weight, height, activity, goal):
    bmr = (10*weight + 6.25*height - 5*age + 5) if gender == 'm' \
          else (10*weight + 6.25*height - 5*age - 161)
    tdee       = round(bmr * activity)
    adj        = 300 if goal == 'gain' else -400
    target_cal = tdee + adj
    bmi        = round(weight / (height/100)**2, 1)
    bmi_label  = ('Insuffisant' if bmi < 18.5 else
                  'Normal'      if bmi < 25   else
                  'Surpoids'    if bmi < 30   else 'Obésité')
    protein    = round(weight * (2.2 if goal == 'gain' else 1.8))
    fat        = round(target_cal * 0.25 / 9)
    carbs      = round((target_cal - protein*4 - fat*9) / 4)
    return dict(bmi=bmi, bmi_label=bmi_label, tdee=tdee,
                target_cal=target_cal, adj=adj,
                protein=protein, fat=fat, carbs=carbs)


def print_separator(char='─', width=56):
    print(C['blue'] + char * width + C['reset'])


def print_stats(stats, goal):
    adj_str = f'+{stats["adj"]}' if stats['adj'] > 0 else str(stats['adj'])
    print_separator()
    print(f'  📊  IMC : {C["bold"]}{stats["bmi"]}{C["reset"]} ({stats["bmi_label"]})')
    print(f'  🔥  TDEE : {C["bold"]}{stats["tdee"]} kcal/j{C["reset"]}')
    print(f'  🎯  Cible : {C["ok"]}{stats["target_cal"]} kcal/j{C["reset"]}  ({adj_str} kcal)')
    print_separator()
    print(f'  🥩  Protéines : {C["bold"]}{stats["protein"]}g{C["reset"]}')
    print(f'  🍚  Glucides  : {C["bold"]}{stats["carbs"]}g{C["reset"]}')
    print(f'  🥑  Lipides   : {C["bold"]}{stats["fat"]}g{C["reset"]}')
    print_separator()


def print_week(prog_data, week_idx, gender):
    weeks = prog_data['weeks']
    if week_idx >= len(weeks) or 'days' not in weeks[week_idx]:
        print(f'{C["warn"]}  (données semaine {week_idx+1} non disponibles dans le CLI){C["reset"]}')
        return

    week = weeks[week_idx]
    print(f'\n  {C["title"]}📅 {week["label"]}{C["reset"]}\n')

    for day_label, day_name, exercises in week['days']:
        is_rest = not exercises
        rest_color = C['warn'] if 'REPOS' in day_name else C['bold']
        print(f'  {C["blue"]}{day_label}{C["reset"]}  {rest_color}{day_name}{C["reset"]}')

        if is_rest:
            print()
            continue

        for name, sets, rest in exercises:
            print(f'       {C["ok"]}•{C["reset"]} {name:<35} {C["bold"]}{sets:<10}{C["reset"]} repos {rest}')

        # Bonus fessiers pour les femmes le lundi
        if gender == 'f' and day_label == 'Lun':
            print(f'       {C["pink"]}── 🍑 Exercices Fessiers (auto) ──────────────────{C["reset"]}')
            for name, sets, rest in GLUTES_BONUS:
                print(f'       {C["pink"]}•{C["reset"]} {name:<35} {C["bold"]}{sets:<10}{C["reset"]} repos {rest}')
        print()


def print_meals(meal_data, goal):
    print(f'\n  {C["title"]}🍽️  Plan alimentaire — {goal}{C["reset"]}\n')
    for meal_name, kcal, foods in meal_data['meals']:
        print(f'  {C["blue"]}▸ {meal_name}{C["reset"]}  ({C["warn"]}{kcal} kcal{C["reset"]})')
        for f in foods:
            print(f'      {C["ok"]}•{C["reset"]} {f}')
        print()
    print(f'  {C["bold"]}Total estimé : {meal_data["total"]} kcal/j{C["reset"]}')
    print_separator()


def choose_week():
    print(f'\n  Quelle semaine veux-tu voir ?')
    print(f'    {C["bold"]}1{C["reset"]} — S1 Force/Cardio base')
    print(f'    {C["bold"]}2{C["reset"]} — S2 Hypertrophie/Brûle graisses')
    print(f'    {C["bold"]}3{C["reset"]} — S3 Intensité/Intensification')
    print(f'    {C["bold"]}4{C["reset"]} — S4 Pic')
    w = ask('Semaine [1-4] :', validator=lambda v: int(v) if 1 <= int(v) <= 4 else (_ for _ in ()).throw(ValueError()))
    return w - 1


# ── Main ───────────────────────────────────────────────────

def main():
    os.system('cls' if os.name == 'nt' else 'clear')
    print(C['title'] + '═' * 56)
    print('        🏋️   FitPro — Générateur de programme')
    print('═' * 56 + C['reset'])
    print()

    name   = ask('Ton prénom :')
    age    = ask('Âge :', validator=lambda v: int(v) if 15 <= int(v) <= 80 else (_ for _ in ()).throw(ValueError()))
    gender = ask('Genre [m/f] :', choices=['m', 'f'])
    weight = ask('Poids (kg) :', validator=lambda v: float(v))
    height = ask('Taille (cm) :', validator=lambda v: float(v))

    print(f'\n  Niveau d\'activité :')
    print(f'    {C["bold"]}1{C["reset"]} Sédentaire')
    print(f'    {C["bold"]}2{C["reset"]} Légèrement actif (1-3j/sem)')
    print(f'    {C["bold"]}3{C["reset"]} Modérément actif (3-5j/sem)  ← recommandé')
    print(f'    {C["bold"]}4{C["reset"]} Très actif (6-7j/sem)')
    act_map = {'1': 1.2, '2': 1.375, '3': 1.55, '4': 1.725}
    activity = act_map[ask('Activité [1-4] :', choices=list(act_map))]

    print(f'\n  Objectif :')
    print(f'    {C["bold"]}1{C["reset"]} Prise de masse 💪')
    print(f'    {C["bold"]}2{C["reset"]} Perte de poids 🔥')
    goal = {'1': 'gain', '2': 'loss'}[ask('Objectif [1/2] :', choices=['1', '2'])]

    # Résultats
    stats = calc_stats(age, gender, weight, height, activity, goal)
    prog  = PROG[goal]
    meals = MEALS[goal]

    os.system('cls' if os.name == 'nt' else 'clear')
    print(C['title'] + '═' * 56)
    print(f'  🏋️  Programme de {name}  —  {prog["label"]}')
    print('═' * 56 + C['reset'])
    print()

    print_stats(stats, goal)

    week_idx = choose_week()
    print_week(prog, week_idx, gender)
    print_meals(meals, goal)

    # Proposer export PDF
    print(f'\n  {C["bold"]}Veux-tu exporter ce programme en PDF ?{C["reset"]}')
    choice = ask('[o/n] :', choices=['o', 'n', 'O', 'N'])
    if choice.lower() == 'o':
        export_dir = os.path.dirname(os.path.abspath(__file__))
        pdf_path   = os.path.join(export_dir, f'fitpro_{name.lower()}_{goal}.pdf')
        try:
            sys.path.insert(0, export_dir)
            import export_pdf
            export_pdf.generate(
                name=name, age=age, gender=gender, weight=weight,
                height=height, goal=goal, stats=stats,
                prog=prog, week_idx=week_idx, meals=meals,
                output_path=pdf_path
            )
            print(f'\n  {C["ok"]}✔ PDF créé : {pdf_path}{C["reset"]}')
        except Exception as e:
            print(f'\n  {C["err"]}Erreur PDF : {e}{C["reset"]}')
            print(f'  {C["warn"]}Installe fpdf2 : pip install fpdf2{C["reset"]}')

    print()


if __name__ == '__main__':
    main()
