// ==================== AUTH ====================
// Si le serveur Flask tourne sur localhost:5000, utilise l'API.
// Sinon, fallback en mémoire (file:// ou Flask non démarré).

const API = 'http://localhost:5000/api';
let USE_API = false;   // sera détecté au démarrage

let currentUser = null;
let photoDataUrl = null;
const USERS_DB = {};   // fallback mémoire

// Teste si l'API Flask est disponible
async function detectApi() {
  try {
    const r = await fetch(API + '/users', { signal: AbortSignal.timeout(1200) });
    USE_API = r.ok;
  } catch {
    USE_API = false;
  }
}

// ── Persistance locale (fallback) ──────────────────────────
function saveUsers(){
  try{ localStorage.setItem('fitpro_users', JSON.stringify(USERS_DB)); }catch(e){}
}
function loadUsers(){
  try{
    const saved = localStorage.getItem('fitpro_users');
    if(saved){ Object.assign(USERS_DB, JSON.parse(saved)); }
  }catch(e){}
}
loadUsers();

// ── UI helpers ─────────────────────────────────────────────
function authTab(t){
  document.getElementById('tab-login').classList.toggle('active', t==='login');
  document.getElementById('tab-register').classList.toggle('active', t==='register');
  document.getElementById('form-login').style.display = t==='login' ? 'block' : 'none';
  document.getElementById('form-register').style.display = t==='register' ? 'block' : 'none';
  document.getElementById('reg-err').style.display='none';
  document.getElementById('log-err').style.display='none';
}

function togglePw(id, btn){
  const inp = document.getElementById(id);
  const showing = inp.type==='text';
  inp.type = showing ? 'password' : 'text';
  btn.querySelector('i').className = showing ? 'ti ti-eye' : 'ti ti-eye-off';
}

function previewPhoto(input){
  if(!input.files || !input.files[0]) return;
  const reader = new FileReader();
  reader.onload = function(e){
    photoDataUrl = e.target.result;
    const circle = document.getElementById('photo-circle');
    circle.innerHTML = `<img src="${photoDataUrl}" style="width:100%;height:100%;object-fit:cover;border-radius:50%">`;
  };
  reader.readAsDataURL(input.files[0]);
}

function showErr(id, msg){ const el=document.getElementById(id); el.textContent=msg; el.style.display='block'; }
function hideErr(id){ document.getElementById(id).style.display='none'; }

// ── Inscription ────────────────────────────────────────────
async function register(){
  const name  = document.getElementById('reg-name').value.trim();
  const email = document.getElementById('reg-email').value.trim();
  const pw    = document.getElementById('reg-pw').value;
  const pw2   = document.getElementById('reg-pw2').value;
  hideErr('reg-err');

  if(!name)                        return showErr('reg-err','Veuillez entrer votre nom.');
  if(!email || !email.includes('@'))return showErr('reg-err','Email invalide.');
  if(!pw || pw.length < 6)         return showErr('reg-err','Mot de passe trop court (min 6 caractères).');
  if(pw !== pw2)                   return showErr('reg-err','Les mots de passe ne correspondent pas.');

  if(USE_API){
    try {
      const res = await fetch(API+'/register', {
        method:'POST', credentials:'include',
        headers:{'Content-Type':'application/json'},
        body: JSON.stringify({name, email, password:pw, photo:photoDataUrl||null})
      });
      const data = await res.json();
      if(!res.ok) return showErr('reg-err', data.error || 'Erreur serveur');
      currentUser = data.user;
      loadUserForm();
    } catch(e) {
      showErr('reg-err','Serveur inaccessible — mode hors-ligne activé.');
      USE_API = false;
      register();
    }
    return;
  }

  // Fallback mémoire
  if(USERS_DB[email]) return showErr('reg-err','Email déjà utilisé. Connectez-vous.');
  USERS_DB[email] = {name, email, pw, photo: photoDataUrl||null};
  saveUsers();
  currentUser = USERS_DB[email];
  loadUserForm();
}

// ── Connexion ──────────────────────────────────────────────
async function login(){
  const email = document.getElementById('log-email').value.trim();
  const pw    = document.getElementById('log-pw').value;
  hideErr('log-err');

  if(USE_API){
    try {
      const res = await fetch(API+'/login', {
        method:'POST', credentials:'include',
        headers:{'Content-Type':'application/json'},
        body: JSON.stringify({email, password:pw})
      });
      const data = await res.json();
      if(!res.ok) return showErr('log-err', data.error || 'Erreur serveur');
      currentUser = data.user;
      loadUserForm();
    } catch(e) {
      showErr('log-err','Serveur inaccessible — mode hors-ligne activé.');
      USE_API = false;
      login();
    }
    return;
  }

  // Fallback mémoire
  if(!USERS_DB[email] || USERS_DB[email].pw !== pw)
    return showErr('log-err','Email ou mot de passe incorrect.');
  currentUser = USERS_DB[email];
  loadUserForm();
}

// ── Démo / Déconnexion ─────────────────────────────────────
function demoLogin(){
  currentUser = {name:'Utilisateur Démo', email:'demo@fitpro.fr', photo:null};
  loadUserForm();
}

async function logout(){
  if(USE_API){
    try{ await fetch(API+'/logout', {method:'POST', credentials:'include'}); }catch(e){}
  }
  currentUser = null;
  photoDataUrl = null;
  showPage('page-auth');
}

// ── Navigation ─────────────────────────────────────────────
function loadUserForm(){
  const top = document.getElementById('top-username');
  const aw  = document.getElementById('top-avatar-wrap');
  top.textContent = currentUser.name.split(' ')[0];
  if(currentUser.photo){
    aw.innerHTML = `<img class="user-avatar" src="${currentUser.photo}">`;
  } else {
    const init = currentUser.name.charAt(0).toUpperCase();
    aw.innerHTML = `<div class="user-avatar-init">${init}</div>`;
  }
  showPage('page-form');
}

function showPage(id){
  document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  window.scrollTo(0,0);
}

// Détecte l'API au chargement (silencieux)
detectApi();
