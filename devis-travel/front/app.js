const API_BASE_URL = (window.API_BASE_URL) || (location.origin.includes(':8080') ? location.origin.replace(':8080', ':3000') : 'http://localhost:3000');

function extractIATA(text){
  const m = String(text||'').toUpperCase().match(/([A-Z]{3})/);
  return m ? m[1] : String(text||'').trim().toUpperCase();
}

const form = document.getElementById('quoteForm');
const statusEl = document.getElementById('status');

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const origin = extractIATA(document.getElementById('origin').value);
  const destination = extractIATA(document.getElementById('destination').value);
  const departureDate = document.getElementById('departureDate').value;
  const arrivalDate = document.getElementById('arrivalDate').value;
  const classes = Array.from(document.querySelectorAll('input[name="class"]:checked')).map(c=>c.value);

  if(!origin) return alert('Merci de renseigner la destination de départ');
  if(!destination) return alert("Merci de renseigner la destination d'arrivée");
  if(!departureDate) return alert('Merci de renseigner la date de départ');
  if(!arrivalDate) return alert('Merci de renseigner la date d'arrivée');
  if(new Date(arrivalDate) < new Date(departureDate)) return alert("La date d’arrivée doit être postérieure à la date de départ");
  if(classes.length===0) return alert('Sélectionne au moins une classe');

  try {
    const res = await fetch(`${API_BASE_URL}/api/quotes`, { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ origin, destination, departureDate, arrivalDate, classes }) });
    if(!res.ok){ const err = await res.json().catch(()=>({})); throw new Error(err.message||`Erreur serveur (${res.status})`);}    
    const data = await res.json();
    statusEl.textContent = `Devis créé: ${data.id}. Suivi en cours...`;
    pollStatus(data.id);
  } catch(err){
    alert('Erreur: '+err.message);
  }
});

async function pollStatus(id){
  const url = `${API_BASE_URL}/api/quotes/${id}`;
  const timer = setInterval(async ()=>{
    const res = await fetch(url);
    if(!res.ok) return;
    const data = await res.json();
    statusEl.textContent = JSON.stringify({ status: data.status, result: data.result_payload }, null, 2);
    if(['done','failed'].includes(data.status)) clearInterval(timer);
  }, 2000);
}
