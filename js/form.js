// ==================== FORM ====================
let selectedGoal = '';
let currentGender = '';

const GLUTES_BONUS = [
  [ // S1
    E('Hip thrust barre','Dos sur banc, bassin monte haut, squeeze fort','3','12','75s','hip'),
    E('Abductions machine','Assise, écarter les genoux vers l\'ext.','3','20','45s','machine'),
    E('Pont fessier unilatéral','Au sol, jambe tendue levée, tenir 2s','3','15/jambe','30s','yoga'),
  ],
  [ // S2
    E('Hip thrust haltère','Haltère sur les hanches, amplitude max','3','12','75s','hip'),
    E('Kickback câble bas','Genou fléchi, fessier contracté en haut','3','15/jambe','45s','cable'),
    E('Clamshell élastique','Bande genoux, rotation externe de hanche','3','20/côté','30s','band'),
  ],
  [ // S3
    E('Hip thrust unilatéral','Une jambe tendue, bassin très haut','3','12/jambe','75s','hip'),
    E('Abductions debout câble','Poulie basse, jambe s\'ouvre côté','3','15/jambe','45s','cable'),
    E('Frog pump','Plantes de pied jointes au sol, squeeze','3','20','30s','yoga'),
  ],
  [ // S4
    E('Barbell glute bridge','Barre sur hanches, pieds proches corps','4','12','75s','hip'),
    E('Kickback quadrupédie lestée','Cheville lestée, genou à 90°','3','15/jambe','45s','yoga'),
    E('Side-lying abduction','Allongée côté, jambe du dessus levée','3','20/côté','30s','yoga'),
  ],
];

function selectGoal(g){
  selectedGoal = g;
  ['gain','loss'].forEach(id=>{
    const el = document.getElementById('goal-'+id);
    if(el) el.classList.toggle('selected', id===g);
  });
}

function toggleGlutes(){
  const gender = document.getElementById('gender').value;
  const notice = document.getElementById('female-notice');
  if(notice){ notice.style.display = gender==='f' ? 'flex' : 'none'; }
}

function generate(){
  const age = parseInt(document.getElementById('age').value);
  const gender = document.getElementById('gender').value;
  const weight = parseFloat(document.getElementById('weight').value);
  const height = parseFloat(document.getElementById('height').value);
  const activity = parseFloat(document.getElementById('activity').value);
  const err = document.getElementById('form-err');
  if(!age||!gender||!weight||!height||!selectedGoal){err.style.display='block';return;}
  err.style.display='none';
  const bmr = gender==='m' ? 10*weight+6.25*height-5*age+5 : 10*weight+6.25*height-5*age-161;
  const tdee = Math.round(bmr * activity);
  const adj = selectedGoal==='gain' ? 300 : -400;
  const targetCal = tdee + adj;
  const bmi = Math.round((weight/(height/100)**2)*10)/10;
  const bmiLabel = bmi<18.5?'Insuffisant':bmi<25?'Normal':bmi<30?'Surpoids':'Obésité';
  const protein = Math.round(weight*(selectedGoal==='gain'?2.2:1.8));
  const fat = Math.round(targetCal*0.25/9);
  const carbs = Math.round((targetCal-protein*4-fat*9)/4);
  currentGender = gender;
  buildResult({age,gender,weight,height,bmi,bmiLabel,tdee,targetCal,adj,protein,fat,carbs,goal:selectedGoal});
  showPage('page-result');
}

function goBack(){ showPage('page-form'); }
