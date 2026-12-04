const pages=[...document.querySelectorAll('.page')], heading=document.getElementById('heading');
function show(name){pages.forEach(p=>p.classList.toggle('hidden',p.id!==name));document.querySelectorAll('.nav').forEach(n=>n.classList.toggle('active',n.dataset.page===name));heading.textContent=({dashboard:'Dashboard',scripts:'Seus scripts',keys:'Keys',users:'Usuários',bot:'Bot Discord',activity:'Atividades'})[name];document.getElementById('sidebar').classList.remove('open')}
document.querySelectorAll('.nav').forEach(n=>n.onclick=()=>show(n.dataset.page));
document.querySelectorAll('[data-go]').forEach(n=>n.onclick=()=>show(n.dataset.go));
document.getElementById('menu').onclick=()=>document.getElementById('sidebar').classList.toggle('open');
let scripts=[],keys=[],activities=[];
function log(s){activities.unshift(s);document.getElementById('activityList').innerHTML=activities.map(x=>`<div class="item">${x}</div>`).join('')}
function refreshScripts(){document.getElementById('scriptCount').textContent=scripts.length;document.getElementById('scriptsList').innerHTML=scripts.length?scripts.map((s,i)=>`<div class="item"><span>${s}</span><button onclick="removeScript(${i})">Excluir</button></div>`).join(''):'<div class="empty">Nenhum script cadastrado ainda.</div>'}
window.removeScript=i=>{scripts.splice(i,1);refreshScripts();log('Script removido')};
document.getElementById('addScript').onclick=()=>{let s=prompt('Nome do script:');if(s&&s.trim()){scripts.push(s.trim());refreshScripts();log('Script cadastrado: '+s.trim())}};
function refreshKeys(){document.getElementById('keyCount').textContent=keys.length;document.getElementById('keysList').innerHTML=keys.length?keys.map((k,i)=>`<div class="item"><code>${k}</code><button onclick="copyKey('${k}')">Copiar</button><button onclick="deleteKey(${i})">Excluir</button></div>`).join(''):'<div class="empty">Nenhuma Key gerada.</div>'}
window.copyKey=k=>navigator.clipboard?.writeText(k).then(()=>alert('Key copiada!')).catch(()=>alert(k));
window.deleteKey=i=>{keys.splice(i,1);refreshKeys();log('Key demo excluída')};
document.getElementById('makeKey').onclick=()=>{let k='NOXION-'+Array.from(crypto.getRandomValues(new Uint8Array(8))).map(x=>x.toString(16).padStart(2,'0')).join('').toUpperCase();keys.push(k);refreshKeys();log('Key demo criada')};
