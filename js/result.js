// ==================== RESULT ====================
let currentWeekIdx = 0;

function buildResult(d){
  currentWeekIdx = 0;
  const isFemale = d.gender === 'f';
  const accent = d.goal==='gain' ? '#3b82f6' : '#ef4444';
  const goalLabel = d.goal==='gain' ? 'Prise de masse' : 'Perte de poids';
  const goalEmoji = d.goal==='gain' ? '💪' : '🔥';
  const adjLabel = d.adj>0?`+${d.adj} kcal`:`${d.adj} kcal`;
  const mealData = MEALS[d.goal];

  let avatarHtml = currentUser&&currentUser.photo
    ? `<img class="result-avatar" src="${currentUser.photo}">`
    : `<div class="user-avatar-init" style="width:44px;height:44px;font-size:16px;border:2px solid rgba(255,255,255,0.3)">${(currentUser?currentUser.name:'U').charAt(0).toUpperCase()}</div>`;

  document.getElementById('result-header').innerHTML = `
    <div class="result-top-inner">
      ${avatarHtml}
      <div>
        <p style="font-size:12px;opacity:0.65;color:#fff">Bonjour ${currentUser?currentUser.name.split(' ')[0]:''}!</p>
        <p style="font-size:16px;font-weight:700;color:#fff">${goalEmoji} ${goalLabel}</p>
        <p style="font-size:12px;color:rgba(255,255,255,0.55)">${d.weight}kg • ${d.height}cm • ${d.age} ans</p>
      </div>
      <span style="margin-left:auto;background:${accent};color:#fff;font-size:11px;padding:4px 10px;border-radius:12px;font-weight:700;flex-shrink:0">${adjLabel}</span>
    </div>`;

  let html = `
  <div class="stats-row">
    <div class="stat-card"><div class="stat-val">${d.bmi}</div><div class="stat-lbl">IMC — ${d.bmiLabel}</div></div>
    <div class="stat-card"><div class="stat-val">${d.tdee}</div><div class="stat-lbl">TDEE kcal/j</div></div>
    <div class="stat-card"><div class="stat-val" style="color:${accent}">${d.targetCal}</div><div class="stat-lbl">Cible kcal/j</div></div>
  </div>
  <div class="macro-bar">
    <div class="macro-item p"><div class="macro-val">${d.protein}g</div><div class="macro-lbl">Protéines</div></div>
    <div class="macro-item c"><div class="macro-val">${d.carbs}g</div><div class="macro-lbl">Glucides</div></div>
    <div class="macro-item f"><div class="macro-val">${d.fat}g</div><div class="macro-lbl">Lipides</div></div>
  </div>
  <div class="tab-bar">
    <button class="tab-btn active" id="tab-workout" onclick="switchTab('workout')"><i class="ti ti-barbell"></i> Entraînement</button>
    <button class="tab-btn" id="tab-nutrition" onclick="switchTab('nutrition')"><i class="ti ti-salad"></i> Nutrition</button>
    <button class="tab-btn" id="tab-tips" onclick="switchTab('tips')"><i class="ti ti-bulb"></i> Conseils</button>
  </div>`;

  const weeks = PROG[d.goal];
  html += `<div id="workout-tab">`;
  html += `<div style="display:flex;gap:6px;overflow-x:auto;padding-bottom:6px;margin-bottom:12px;scrollbar-width:none">`;
  weeks.forEach((w,wi)=>{
    const active = wi===0;
    html += `<div id="wtab-${wi}" onclick="switchWeek(${wi},'${d.goal}')" style="flex-shrink:0;padding:6px 14px;border-radius:20px;border:1.5px solid ${active?accent:'#e2e8f0'};font-size:12px;cursor:pointer;background:${active?accent:'#fff'};color:${active?'#fff':'#64748b'};font-weight:${active?'700':'500'};white-space:nowrap">${w.label}</div>`;
  });
  html += `</div>`;
  html += `<div id="day-tabs-row" style="display:flex;gap:6px;overflow-x:auto;padding-bottom:6px;margin-bottom:12px;scrollbar-width:none">`;
  weeks[0].days.forEach((day,i)=>{
    html += `<div class="day-tab${i===0?' active':''}${day.rest?' rest':''}" id="dtab-${i}" onclick="switchDay(${i},0,'${d.goal}')">${day.emoji} ${day.label}</div>`;
  });
  html += `</div>`;
  html += `<div id="day-content">${buildDay(0,0,d.goal)}</div></div>`;

  html += `<div id="nutrition-tab" style="display:none">`;
  mealData.meals.forEach(meal=>{
    html += `<div class="meal-card">
      <div class="meal-head"><i class="ti ${meal.icon}"></i><span>${meal.name}</span><span class="meal-kcal">${meal.kcal} kcal</span></div>`;
    meal.foods.forEach(f=>{ html+=`<div class="food-row"><span class="food-name">${f.n}</span><span class="food-macro">${f.m}</span></div>`; });
    html += `</div>`;
  });
  const totalK = mealData.meals.reduce((a,m)=>a+m.kcal,0);
  html += `<div class="tip-card"><i class="ti ti-droplet"></i><div><h4>Hydratation</h4><p>Boire 2.5-3L d'eau/jour. Total estimé : <strong>${totalK} kcal/j</strong>. Adapte les portions à ta faim réelle.</p></div></div>`;
  html += `</div>`;

  html += `<div id="tips-tab" style="display:none">`;
  const baseTips = d.goal==='gain' ? [
    {i:'ti-moon',t:'Sommeil',b:'7-9h par nuit. La croissance musculaire se fait pendant la récupération.'},
    {i:'ti-trending-up',t:'Progression de charge',b:'Augmente les charges de 2.5kg dès que tu complètes toutes les séries.'},
    {i:'ti-heart',t:'Échauffement',b:'10 min cardio léger + mobilité articulaire avant chaque séance.'},
    {i:'ti-droplet',t:'Hydratation',b:'500ml minimum par heure d\'effort. La déshydratation réduit la performance de 20%.'},
    {i:'ti-chart-line',t:'Suivi des progrès',b:'Note tes charges et répétitions à chaque séance. La progression se voit en chiffres.'},
  ] : [
    {i:'ti-run',t:'Cardio additionnel',b:'20-30 min de cardio zone 2 (marche rapide, vélo) en plus des séances 3x/sem.'},
    {i:'ti-moon',t:'Sommeil',b:'Le manque de sommeil augmente la faim et favorise le stockage des graisses.'},
    {i:'ti-scale',t:'Pesée hebdomadaire',b:'Se peser le matin à jeun, 1x/semaine. La tendance sur 2-3 semaines compte.'},
    {i:'ti-meat',t:'Protéines en priorité',b:'Protéines à chaque repas pour préserver le muscle pendant le déficit.'},
    {i:'ti-clock',t:'Patience',b:'0.5-1kg/sem est idéal. Plus rapide = perte musculaire. La durabilité prime.'},
  ];
  const glutesTips = isFemale ? [
    {i:'ti-heart',t:'Squeeze en haut 🍑',b:'Contracte fort les fessiers en haut de chaque mouvement. Tiens 1-2 secondes — c\'est ça qui fait la différence.'},
    {i:'ti-refresh',t:'Mind-muscle connection',b:'Visualise le fessier qui travaille avant chaque série. Cette connexion augmente l\'activation musculaire de 30%.'},
    {i:'ti-ruler-2',t:'Mesures, pas la balance',b:'Prends ton tour de hanches et de cuisses chaque mois. Le corps change avant que la balance bouge.'},
  ] : [];
  baseTips.forEach(tip=>{
    html+=`<div class="tip-card"><i class="ti ${tip.i}"></i><div><h4>${tip.t}</h4><p>${tip.b}</p></div></div>`;
  });
  glutesTips.forEach(tip=>{
    html+=`<div class="tip-card pink"><i class="ti ${tip.i}"></i><div><h4>${tip.t}</h4><p>${tip.b}</p></div></div>`;
  });
  html += `</div>`;

  document.getElementById('result-content').innerHTML = html;

  const firstActive = document.querySelector('.day-tab.active');
  if(firstActive){ firstActive.style.background=accent; firstActive.style.borderColor=accent; firstActive.style.color='#fff'; }
}

function buildDay(dayIdx, weekIdx, goal){
  const day = PROG[goal][weekIdx].days[dayIdx];
  const accent = goal==='gain' ? '#3b82f6' : '#ef4444';
  const isLegDay = dayIdx === 0;
  const isFemale = currentGender === 'f';
  const glutesBonus = (isFemale && isLegDay) ? GLUTES_BONUS[weekIdx] || [] : [];

  if(day.rest){
    return `<div class="rest-day-view">
      <i class="ti ti-moon"></i>
      <h3>${day.name}</h3>
      <p>${day.emoji} Profite du repos. Yoga doux, marche ou étirements bienvenus.</p>
    </div>`;
  }

  const totalEx = day.ex.length + glutesBonus.length;
  const dayName = (isFemale && isLegDay) ? day.name + ' & Fessiers 🍑' : day.name;

  let h = `<div class="day-header">
    <div class="day-header-emoji">${day.emoji}</div>
    <div class="day-header-info">
      <h3>${dayName}</h3>
      <p>${totalEx} exercices • ~60-80 min</p>
    </div>
  </div>`;

  const renderEx = (ex, badge) => {
    const photoUrl = PHOTOS[ex.p] || PHOTOS.gym;
    return `<div class="ex-card">
      <img class="ex-photo" src="${photoUrl}" alt="${ex.name}" onerror="this.style.display='none';this.nextElementSibling.style.display='flex'">
      <div class="ex-photo-placeholder" style="display:none">🏋️</div>
      <div class="ex-body">
        <div class="ex-info">
          <div class="ex-name">${ex.name}${badge||''}</div>
          <div class="ex-tip">${ex.tip}</div>
        </div>
        <div class="ex-sets-col">
          <div class="ex-sets-big" style="color:${badge?'#ec4899':accent}">${ex.sets}×</div>
          <div class="ex-reps">${ex.reps} reps</div>
          <div class="ex-rest">repos ${ex.rest}</div>
        </div>
      </div>
    </div>`;
  };

  day.ex.forEach(ex => { h += renderEx(ex, ''); });

  if(glutesBonus.length){
    h += `<div style="display:flex;align-items:center;gap:8px;margin:12px 0 8px;padding:8px 12px;background:#fdf2f8;border-radius:10px;border:1px solid #f9a8d4">
      <span style="font-size:16px">🍑</span>
      <span style="font-size:12px;font-weight:700;color:#9d174d">Exercices Fessiers — ajoutés automatiquement</span>
    </div>`;
    glutesBonus.forEach(ex => { h += renderEx(ex, ' 🍑'); });
  }

  return h;
}

function switchDay(dayIdx, weekIdx, goal){
  const accent = goal==='gain' ? '#3b82f6' : '#ef4444';
  document.querySelectorAll('.day-tab').forEach((t,idx)=>{
    const active = idx===dayIdx;
    t.classList.toggle('active', active);
    t.style.background = active ? accent : '';
    t.style.borderColor = active ? accent : '';
    t.style.color = active ? '#fff' : '';
    t.setAttribute('onclick', `switchDay(${idx},${weekIdx},'${goal}')`);
  });
  document.getElementById('day-content').innerHTML = buildDay(dayIdx, weekIdx, goal);
}

function switchWeek(weekIdx, goal){
  currentWeekIdx = weekIdx;
  const accent = goal==='gain' ? '#3b82f6' : '#ef4444';
  const weeks = PROG[goal];
  weeks.forEach((_,wi)=>{
    const el = document.getElementById('wtab-'+wi);
    if(!el) return;
    const active = wi===weekIdx;
    el.style.background = active ? accent : '#fff';
    el.style.borderColor = active ? accent : '#e2e8f0';
    el.style.color = active ? '#fff' : '#64748b';
    el.style.fontWeight = active ? '700' : '500';
  });
  const dayTabsRow = document.getElementById('day-tabs-row');
  dayTabsRow.innerHTML = '';
  weeks[weekIdx].days.forEach((day,i)=>{
    const el = document.createElement('div');
    el.className = 'day-tab' + (i===0?' active':'') + (day.rest?' rest':'');
    el.id = 'dtab-'+i;
    el.textContent = day.emoji+' '+day.label;
    el.setAttribute('onclick', `switchDay(${i},${weekIdx},'${goal}')`);
    if(i===0){ el.style.background=accent; el.style.borderColor=accent; el.style.color='#fff'; }
    dayTabsRow.appendChild(el);
  });
  document.getElementById('day-content').innerHTML = buildDay(0, weekIdx, goal);
}

function switchTab(t){
  ['workout','nutrition','tips'].forEach(tab=>{
    document.getElementById(tab+'-tab').style.display = tab===t ? 'block' : 'none';
    document.getElementById('tab-'+tab).classList.toggle('active', tab===t);
  });
}
