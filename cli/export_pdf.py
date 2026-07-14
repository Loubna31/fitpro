"""
FitPro — Export PDF
Usage : python export_pdf.py  (interactif)
        ou importé depuis generate.py
Nécessite : pip install fpdf2
"""

import os
import sys
from datetime import date


def generate(name, age, gender, weight, height, goal, stats,
             prog, week_idx, meals, output_path=None):
    from fpdf import FPDF, XPos, YPos

    # ── Couleurs ──────────────────────────────────────────
    DARK     = (15,  52, 96)     # bleu foncé
    ACCENT   = (59, 130, 246) if goal == 'gain' else (239, 68, 68)
    WHITE    = (255, 255, 255)
    LIGHT_BG = (241, 245, 249)
    TEXT     = (30,  41,  59)
    SUBTEXT  = (100, 116, 139)
    PINK     = (236, 72, 153)
    GREEN    = (22, 163, 74)

    goal_label = 'Prise de masse' if goal == 'gain' else 'Perte de poids'
    gender_str = 'Homme' if gender == 'm' else 'Femme'
    adj_str    = f'+{stats["adj"]}' if stats['adj'] > 0 else str(stats['adj'])

    # Supprime les emojis (non supportés par Helvetica)
    import re
    def strip_emoji(text):
        return re.sub(r'[^\x00-\x7FÀ-ɏЀ-ӿ]', '', text).strip()

    # ── PDF ───────────────────────────────────────────────
    pdf = FPDF()
    pdf.set_auto_page_break(auto=True, margin=15)

    # Police Unicode (DejaVu incluse dans fpdf2)
    from fpdf.fonts import FontFace
    pdf.add_font('DejaVu',  '',  r'C:\Windows\Fonts\arial.ttf',     uni=True)
    pdf.add_font('DejaVu',  'B', r'C:\Windows\Fonts\arialbd.ttf',   uni=True)
    pdf.add_font('DejaVu',  'I', r'C:\Windows\Fonts\ariali.ttf',    uni=True)
    FONT = 'DejaVu'

    pdf.add_page()

    # En-tête
    pdf.set_fill_color(*DARK)
    pdf.rect(0, 0, 210, 50, 'F')

    pdf.set_text_color(*WHITE)
    pdf.set_font(FONT, 'B', 22)
    pdf.set_xy(15, 12)
    pdf.cell(0, 10, 'FitPro', new_x=XPos.LMARGIN, new_y=YPos.NEXT)

    pdf.set_font(FONT, '', 12)
    pdf.set_xy(15, 24)
    pdf.cell(0, 8, f'Programme personnalise de {name}  |  {goal_label}')

    pdf.set_font(FONT, '', 10)
    pdf.set_xy(15, 34)
    pdf.cell(0, 6, f'{age} ans  |  {weight} kg  |  {height} cm  |  {gender_str}  |  {date.today().strftime("%d/%m/%Y")}')

    pdf.set_xy(0, 52)

    # ── Stats ─────────────────────────────────────────────
    pdf.set_fill_color(*LIGHT_BG)
    pdf.rect(10, 55, 190, 32, 'F')

    def stat_box(x, y, val, label, color=TEXT):
        pdf.set_xy(x, y)
        pdf.set_text_color(*color)
        pdf.set_font(FONT, 'B', 16)
        pdf.cell(40, 8, str(val), align='C')
        pdf.set_xy(x, y+9)
        pdf.set_text_color(*SUBTEXT)
        pdf.set_font(FONT, '', 8)
        pdf.cell(40, 5, label, align='C')

    stat_box(10,  57, stats['bmi'],        f'IMC ({stats["bmi_label"]})')
    stat_box(50,  57, stats['tdee'],       'TDEE kcal/j')
    stat_box(90,  57, stats['target_cal'], 'Cible kcal/j', ACCENT)
    stat_box(130, 57, f'{stats["protein"]}g', 'Proteines')
    stat_box(160, 57, f'{stats["carbs"]}g',   'Glucides')

    pdf.set_xy(0, 92)

    # ── Programme semaine ─────────────────────────────────
    weeks = prog.get('weeks', [])
    week  = weeks[week_idx] if week_idx < len(weeks) else {}
    week_label = week.get('label', f'Semaine {week_idx+1}')
    days  = week.get('days', [])

    pdf.set_fill_color(*ACCENT)
    pdf.set_text_color(*WHITE)
    pdf.set_font(FONT, 'B', 13)
    pdf.set_xy(10, 94)
    pdf.cell(190, 9, f'  Programme {strip_emoji(week_label)}', fill=True,
             new_x=XPos.LMARGIN, new_y=YPos.NEXT)
    pdf.ln(3)

    GLUTES = [
        ('Hip thrust barre',        '3x12',   '75s'),
        ('Abductions machine',      '3x20',   '45s'),
        ('Pont fessier unilateral', '3x15/j', '30s'),
    ]

    for day_label, day_name, exercises in days:
        is_rest = not exercises
        pdf.set_fill_color(*LIGHT_BG)
        pdf.set_text_color(*DARK)
        pdf.set_font(FONT, 'B', 11)
        pdf.cell(190, 7, f'  {day_label}  {strip_emoji(day_name)}', fill=True,
                 new_x=XPos.LMARGIN, new_y=YPos.NEXT)

        if is_rest:
            pdf.set_text_color(*SUBTEXT)
            pdf.set_font(FONT, 'I', 9)
            pdf.cell(190, 5, '     Repos - yoga doux, marche ou etirements',
                     new_x=XPos.LMARGIN, new_y=YPos.NEXT)
            pdf.ln(2)
            continue

        pdf.set_font(FONT, '', 9)
        for i, (ex_name, sets, rest_time) in enumerate(exercises):
            bg = (248, 250, 252) if i % 2 == 0 else WHITE
            pdf.set_fill_color(*bg)
            pdf.set_text_color(*TEXT)
            pdf.cell(120, 5, f'     {ex_name}', fill=True)
            pdf.set_text_color(*ACCENT)
            pdf.cell(35, 5, sets, align='C', fill=True)
            pdf.set_text_color(*SUBTEXT)
            pdf.cell(35, 5, f'repos {rest_time}', align='C', fill=True,
                     new_x=XPos.LMARGIN, new_y=YPos.NEXT)

        # Bonus fessiers femme le lundi
        if gender == 'f' and day_label == 'Lun':
            pdf.set_fill_color(*PINK)
            pdf.set_text_color(*WHITE)
            pdf.set_font(FONT, 'B', 8)
            pdf.cell(190, 5, '     Exercices Fessiers - ajoutes automatiquement',
                     fill=True, new_x=XPos.LMARGIN, new_y=YPos.NEXT)
            pdf.set_font(FONT, '', 9)
            for i, (ex_name, sets, rest_time) in enumerate(GLUTES):
                pdf.set_fill_color(253, 242, 248)
                pdf.set_text_color(*TEXT)
                pdf.cell(120, 5, f'     {ex_name}')
                pdf.set_text_color(*PINK)
                pdf.cell(35, 5, sets, align='C')
                pdf.set_text_color(*SUBTEXT)
                pdf.cell(35, 5, f'repos {rest_time}', align='C',
                         new_x=XPos.LMARGIN, new_y=YPos.NEXT)
        pdf.ln(2)

    # ── Nutrition ─────────────────────────────────────────
    pdf.add_page()
    pdf.set_fill_color(*DARK)
    pdf.set_text_color(*WHITE)
    pdf.set_font(FONT, 'B', 13)
    pdf.set_xy(10, 15)
    pdf.cell(190, 9, '  Plan alimentaire', fill=True,
             new_x=XPos.LMARGIN, new_y=YPos.NEXT)
    pdf.ln(4)

    for meal_name, kcal, foods in meals.get('meals', []):
        pdf.set_fill_color(*ACCENT)
        pdf.set_text_color(*WHITE)
        pdf.set_font(FONT, 'B', 10)
        pdf.cell(140, 7, f'  {meal_name}', fill=True)
        pdf.cell(50, 7, f'{kcal} kcal', fill=True, align='R',
                 new_x=XPos.LMARGIN, new_y=YPos.NEXT)

        pdf.set_font(FONT, '', 9)
        for j, food in enumerate(foods):
            bg = (240, 249, 255) if goal == 'gain' else (254, 242, 242)
            pdf.set_fill_color(*bg)
            pdf.set_text_color(*TEXT)
            pdf.cell(190, 5, f'     • {food}', fill=True,
                     new_x=XPos.LMARGIN, new_y=YPos.NEXT)
        pdf.ln(3)

    total = meals.get('total', 0)
    pdf.set_fill_color(*GREEN)
    pdf.set_text_color(*WHITE)
    pdf.set_font(FONT, 'B', 11)
    pdf.cell(190, 8, f'  Total journalier estimé : {total} kcal', fill=True,
             new_x=XPos.LMARGIN, new_y=YPos.NEXT)

    # ── Conseils ──────────────────────────────────────────
    pdf.ln(8)
    pdf.set_fill_color(*DARK)
    pdf.set_text_color(*WHITE)
    pdf.set_font(FONT, 'B', 13)
    pdf.cell(190, 9, '  Conseils cles', fill=True,
             new_x=XPos.LMARGIN, new_y=YPos.NEXT)
    pdf.ln(3)

    tips = [
        ('Sommeil',         '7-9h par nuit. La croissance musculaire se fait pendant la recuperation.'),
        ('Progression',     'Augmente les charges de 2.5kg des que tu completes toutes les series.'),
        ('Hydratation',     'Boire 2.5-3L d\'eau par jour minimum.'),
        ('Echauffement',    '10 min cardio leger + mobilite articulaire avant chaque seance.'),
        ('Suivi',           'Note tes charges et repetitions a chaque seance.'),
    ]
    if gender == 'f':
        tips.append(('Fessiers',  'Contracte fort les fessiers en haut de chaque mouvement. Tiens 1-2s.'))

    pdf.set_font(FONT, '', 9)
    for i, (title, body) in enumerate(tips):
        bg = (240, 253, 244) if i % 2 == 0 else WHITE
        pdf.set_fill_color(*bg)
        pdf.set_text_color(*GREEN)
        pdf.set_font(FONT, 'B', 9)
        pdf.cell(35, 6, f'  {title}', fill=True)
        pdf.set_text_color(*TEXT)
        pdf.set_font(FONT, '', 9)
        pdf.multi_cell(155, 6, body, fill=True,
                       new_x=XPos.LMARGIN, new_y=YPos.NEXT)

    # ── Pied de page ──────────────────────────────────────
    pdf.set_y(-20)
    pdf.set_text_color(*SUBTEXT)
    pdf.set_font(FONT, 'I', 8)
    pdf.cell(0, 5, f'FitPro  |  Programme de {name}  |  genere le {date.today().strftime("%d/%m/%Y")}',
             align='C')

    # ── Sauvegarde ────────────────────────────────────────
    if output_path is None:
        output_path = os.path.join(
            os.path.dirname(os.path.abspath(__file__)),
            f'fitpro_{name.lower()}_{goal}.pdf'
        )
    pdf.output(output_path)
    return output_path


# ── Mode standalone ───────────────────────────────────────

if __name__ == '__main__':
    sys.path.insert(0, os.path.dirname(__file__))
    try:
        import generate as g
    except ImportError:
        print('Lance ce script depuis le dossier cli/')
        sys.exit(1)

    print('🏋️  FitPro — Export PDF')
    print('─' * 40)
    name   = input('Prénom : ').strip() or 'Utilisateur'
    age    = int(input('Âge : ') or 25)
    gender = input('Genre [m/f] : ').strip() or 'm'
    weight = float(input('Poids kg : ') or 70)
    height = float(input('Taille cm : ') or 170)
    goal   = input('Objectif [gain/loss] : ').strip() or 'gain'

    stats    = g.calc_stats(age, gender, weight, height, 1.55, goal)
    prog     = g.PROG[goal]
    meals    = g.MEALS[goal]
    out_path = generate(name=name, age=age, gender=gender, weight=weight,
                        height=height, goal=goal, stats=stats,
                        prog=prog, week_idx=0, meals=meals)
    print(f'✔ PDF créé : {out_path}')
