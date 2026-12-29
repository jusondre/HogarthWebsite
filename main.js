const all=s=>[...document.querySelectorAll(s)],state={tab:null,pop:null};
const pages=all('.sub a:not(.all)').map(a=>a.textContent).concat('Manage Characters');
const box=document.getElementById('search'),input=box.querySelector('input'),list=box.querySelector('ul');
function draw(){
  for(const key of ['tab','pop'])all(`[data-${key}]`).forEach(b=>{const on=b.dataset[key]===state[key];b.setAttribute('aria-expanded',on);const panel=document.getElementById(b.dataset[key]);if(panel)panel.hidden=!on});
}
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-tab],[data-pop]');
  if(b){const key=b.dataset.tab?'tab':'pop';state[key]=state[key]===b.dataset[key]?null:b.dataset[key];draw();if(state.pop==='search')input.focus();return}
  if(e.target.closest('.x'))state.pop=null;
  else if(e.target.closest('.sub,.search,.signin'))return;
  else state.tab=state.pop=null;
  draw();
});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){state.tab=state.pop=null;draw()}});
input.addEventListener('input',()=>{
  const q=input.value.trim().toLowerCase(),found=pages.filter(p=>p.toLowerCase().includes(q)).slice(0,5);
  list.replaceChildren(...(q?(found.length?found:['No pages found']):[]).map(t=>{const li=document.createElement('li');li.textContent=t;return li}));
});
