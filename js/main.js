// EN/ES language switcher: every translatable element carries data-es (text) or data-es-ph (placeholder).
function setLang(l){
  document.documentElement.lang=l;
  document.querySelectorAll('[data-es]').forEach(e=>{
    if(e.dataset.en===undefined)e.dataset.en=e.innerHTML;
    e.innerHTML=l==='es'?e.dataset.es:e.dataset.en;});
  document.querySelectorAll('[data-es-ph]').forEach(e=>{
    if(e.dataset.enPh===undefined)e.dataset.enPh=e.getAttribute('placeholder');
    e.setAttribute('placeholder',l==='es'?e.dataset.esPh:e.dataset.enPh);});
  document.querySelectorAll('.lang-btn').forEach(b=>b.textContent=l==='es'?'English':'Español');
  try{localStorage.setItem('lang',l)}catch(e){}
  if(window.renderBanks)renderBanks();
}
document.querySelectorAll('.lang-btn').forEach(b=>b.addEventListener('click',()=>setLang(document.documentElement.lang==='es'?'en':'es')));
let saved='en';try{saved=localStorage.getItem('lang')||'en'}catch(e){}

// Find Food: live map + regional food banks
const BANKS=[
{n:'Second Harvest Food Bank of Middle Tennessee',r:['mid','west'],a:'331 Great Circle Rd, Nashville, TN 37228',p:'(615) 329-3491',u:'https://www.secondharvestmidtn.org',en:'Serves 46 counties across Middle and West Tennessee. Emergency food boxes, mobile pantry, and school meals.',es:'Atiende 46 condados en el centro y oeste de Tennessee. Cajas de comida de emergencia, despensa móvil y comidas escolares.'},
{n:'Mid-South Food Bank',r:['west'],a:'Memphis and West Tennessee',u:'https://www.midsouthfoodbank.org',en:'Food assistance and partner pantries in the Memphis area and West Tennessee.',es:'Ayuda alimentaria y despensas asociadas en el área de Memphis y el oeste de Tennessee.'},
{n:'Chattanooga Area Food Bank',r:['se'],a:'Chattanooga and Southeast Tennessee',u:'https://www.chattfoodbank.org',en:'Find food assistance and volunteer opportunities in Southeast Tennessee.',es:'Encuentre ayuda alimentaria y oportunidades de voluntariado en el sureste de Tennessee.'},
{n:'Feeding America – Find your local food bank',r:['east','mid','west','se'],a:'Search by ZIP code anywhere in the U.S.',u:'https://www.feedingamerica.org/find-your-local-foodbank',en:'Locate the food bank that serves your county, including East Tennessee.',es:'Encuentre el banco de alimentos que atiende su condado, incluido el este de Tennessee.'}];
const list=document.getElementById('results');
function renderBanks(){
  if(!list)return;
  const es=document.documentElement.lang==='es',reg=document.getElementById('region').value;
  const r=BANKS.filter(b=>!reg||b.r.includes(reg));
  list.innerHTML=r.map(b=>`<article class="result"><h3 class="h5">${b.n}</h3><p class="mb-2">${es?b.es:b.en}</p><p class="mb-2"><i class="bi bi-geo-alt"></i> ${b.a}${b.p?`<br><i class="bi bi-telephone"></i> <a class="tel" href="tel:${b.p.replace(/\D/g,'')}">${b.p}</a>`:''}</p><a class="btn btn-hl btn-sm" href="${b.u}" target="_blank" rel="noopener">${es?'Visitar sitio':'Visit website'}</a></article>`).join('');
}
function updateMap(){
  const z=document.getElementById('zip').value.replace(/\D/g,'').slice(0,5);
  document.getElementById('map').src='https://maps.google.com/maps?q='+encodeURIComponent(z?'food pantry near '+z+' Tennessee':'food pantry Tennessee')+'&output=embed';
}
if(list){
  document.getElementById('finder').addEventListener('submit',e=>{e.preventDefault();updateMap();renderBanks();});
  document.getElementById('region').addEventListener('change',renderBanks);
  const q=new URLSearchParams(location.search).get('zip');
  if(q){document.getElementById('zip').value=q.replace(/\D/g,'').slice(0,5);updateMap();}
  renderBanks();
}
// Forms: validate, then open an email draft to the team
document.querySelectorAll('form.demo-form').forEach(fm=>fm.addEventListener('submit',e=>{
  e.preventDefault();fm.classList.add('was-validated');
  if(!fm.checkValidity())return;
  const body=[...fm.querySelectorAll('input,textarea,select')].map(i=>{const l=fm.querySelector(`label[for="${i.id}"]`);return (l?l.dataset.en||l.textContent:i.id)+': '+i.value;}).join('\n');
  location.href='mailto:rha2w@mtmail.mtsu.edu?subject='+encodeURIComponent('HarvestLink TN – '+fm.dataset.subject)+'&body='+encodeURIComponent(body);
  fm.querySelector('.ok').classList.remove('d-none');fm.classList.remove('was-validated');fm.reset();}));
if(saved==='es')setLang('es');
