(function(){
var D={"cat": [{"area": "Cabelo", "name": "Cabelo: cor", "items": ["Loiro global dourado", "Ruivo", "Colorido fantasia", "Coroa cor fantasia", "Natural", "Coloração", "Iluminada"]}, {"area": "Cabelo", "name": "Cabelo: alisamento e tratamentos", "items": ["Alisamento", "Botox", "Tratamento", "Tratamento para loiras", "Tratamento para cachos", "Escova"]}, {"area": "Cabelo", "name": "Cabelo: corte e penteado", "items": ["Corte", "Corte alternativo", "Rabo de cavalo com trança", "Coque baixo com franja lateral", "Coque alto despojado"]}, {"area": "Sobrancelhas", "name": "Sobrancelhas", "items": ["Design de sobrancelhas", "Limpeza de sobrancelha", "Brow lamination", "Design com henna"]}, {"area": "Cílios", "name": "Cílios", "items": ["Cílios tufos de seda", "Design com henna + cílios tufos estilo gatinho", "Lash lifting"]}, {"area": "Maquiagem", "name": "Maquiagem", "items": ["Make casual", "Make casual com cílios", "Make vip elegante", "Make vip festa"]}], "sec": {"Loiro global dourado": "Cabelo", "Ruivo": "Cabelo", "Colorido fantasia": "Cabelo", "Coroa cor fantasia": "Cabelo", "Natural": "Cabelo", "Coloração": "Cabelo", "Iluminada": "Cabelo", "Alisamento": "Cabelo", "Botox": "Cabelo", "Tratamento": "Cabelo", "Tratamento para loiras": "Cabelo", "Tratamento para cachos": "Cabelo", "Escova": "Cabelo", "Corte": "Cabelo", "Corte alternativo": "Cabelo", "Rabo de cavalo com trança": "Cabelo", "Coque baixo com franja lateral": "Cabelo", "Coque alto despojado": "Cabelo", "Design de sobrancelhas": "Sobrancelhas", "Limpeza de sobrancelha": "Sobrancelhas", "Brow lamination": "Sobrancelhas", "Design com henna": "Sobrancelhas", "Cílios tufos de seda": "Cílios", "Design com henna + cílios tufos estilo gatinho": "Cílios", "Lash lifting": "Cílios", "Make casual": "Maquiagem", "Make casual com cílios": "Maquiagem", "Make vip elegante": "Maquiagem", "Make vip festa": "Maquiagem"}, "gal": {"Cabelos": [["0dd71793", "Cabelo curto com mechas coloridas em arco íris pastel"], ["3cd4bc5f", "Cabelo curto preto com mechas vermelhas"], ["bbfa233b", "Loiro dourado ondulado"], ["988c3b0d", "Cabelo preto liso com muito brilho"], ["33e0ab36", "Cabelo arco íris com laranja forte"], ["688a06d8", "Corte curto preto com mecha verde"], ["13af56ff", "Cabelo longo rosa"], ["c259ca68", "Cabelo arco íris pastel visto de costas"], ["e747e07b", "Cabelo castanho liso e longo"], ["8d221c98", "Dois coquinhos com cabelo colorido"], ["43ae8b30", "Cabelo curto com cores de arco íris"], ["2902b594", "Cabelo rosa liso na frente do espelho"], ["a13998d2", "Cabelo preto liso longo de costas"], ["c572c42e", "Cabelo castanho liso com brilho"], ["c0b0f863", "Cabelo liso escuro com brilho"], ["5d734fb8", "Cabelo castanho ondulado iluminado"], ["ab2eb0e8", "Corte repicado estilo rabo de pato com mechas"], ["d87645c7", "Coloração castanha com ondas"], ["db7083c6", "Cabelo liso com luzes loiras"], ["0fe46233", "Loiro global dourado ondulado"], ["4e741297", "Cabelo preto liso com brilho, tratamento"], ["236fdf0f", "Cabelo com franja verde"], ["7c3bdcc9", "Cachos longos acobreados"], ["f17b5dac", "Corte curto rosa com franja"], ["066ef1af", "Corte curto rosa de costas"], ["96219210", "Cabelo preto com mecha loira na frente"], ["beca8ae1", "Cabelo preto com mecha loira e franja"], ["7d43aceb", "Escova com pontas modeladas, de costas"], ["38d51e80", "Escova castanha com repicado"], ["62a2924b", "Tranças soltas no cabelo ondulado"], ["0f8aa9aa", "Tranças de raiz com cabelo ondulado"], ["a7597bd7", "Tranças de raiz"], ["2915dd7d", "Coque baixo com franja lateral"], ["94010905", "Coque baixo, vista lateral"], ["cae9b7bc", "Coque alto despojado"], ["0e595209", "Coque alto despojado, cachos soltos"], ["9aa75bf5", "Cabelo ruivo cobre com mecha loira na frente, corte curto"], ["4594cd69", "Cabelo preto com mechas vermelhas por baixo"], ["b85bdff6", "Cabelo vinho com pintura xadrez rosa nas costas"], ["46aaa785", "Cabelo azul e rosa com franja e maria-chiquinha"], ["7e8c643b", "Cabelo vinho com pintura xadrez rosa, de lado"]], "Maquiagem": [["3c6ab2a9", "Make casual no espelho do studio"], ["c4e6d1a1", "Make casual com cílios, olhos abertos"], ["66bb8d3e", "Make casual com cílios, olhos fechados"], ["46308b93", "Make vip com vestido azul"], ["e21a6f2c", "Make vip festa, olhos fechados"], ["1f6b95a4", "Make vip festa, batom vermelho"], ["96c194a8", "Make casual com cabelo liso"], ["a975599b", "Make vip com coque baixo"], ["7dc99626", "Make vip com delineado gráfico e olho esfumado"], ["73b2564f", "Make rosada com batom gloss"], ["282c2469", "Make com olho esfumado em tons rosados e batom nude"]], "Sobrancelhas": [["39fbac49", "Design com henna, sobrancelha desenhada"], ["d4eef733", "Design com henna"], ["2f6936bc", "Limpeza de sobrancelha"]], "Cílios": [["lashlift", "Lash lifting, cílios curvados"], ["cilios70", "Cílios tufos de seda, 1 camada, estilo gatinho"], ["9a02ba41", "Design com henna e cílios tufos estilo gatinho"]]}};
var WA="5592981561147";
var CORES=["#ff3b5c","#ff8a00","#ffd400","#2bc48a","#1e90ff","#6a4cfd","#c03cff"];
var $=function(id){return document.getElementById(id)};
var KEY="arco_sel",mem=[];
function load(){try{var v=JSON.parse(localStorage.getItem(KEY)||"[]");return Array.isArray(v)?v:[]}catch(e){return mem.slice()}}
function save(a){mem=a.slice();try{localStorage.setItem(KEY,JSON.stringify(a))}catch(e){}}
var A={servico:load(),quim:[],foto:[],nome:"",quando:"",obs:""};
var step=0;
function secOf(x){return D.sec[x]||""}
function temCabelo(){return A.servico.some(function(x){return secOf(x)==="Cabelo"})}
function steps(){var s=["servico"];if(temCabelo())s.push("quim","foto");s.push("final","resumo");return s}
var Q={
 quim:{q:"Já passou por química?",h:"Marque tudo que se aplica.",o:["Alisamento","Descoloração","Coloração","Cabelo natural"],m:true},
 foto:{q:"Foto do seu cabelo",h:"Em vez de adivinhar textura e comprimento, eu avalio pela foto. Manda uma de frente e uma de costas, com luz do dia.",o:["Vou mandar pelo WhatsApp","Prefiro mostrar no studio"],m:false}
};
function esc(s){return String(s).replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;")}

/* ---------- seleção compartilhada ---------- */
function updBar(){
  var n=A.servico.length,b=$("selbar");
  document.querySelectorAll(".sv[data-x]").forEach(function(el){
    var on=A.servico.indexOf(el.dataset.x)>-1;
    el.classList.toggle("on",on);el.setAttribute("aria-pressed",on?"true":"false");
  });
  if(!b||$("quiz"))return;
  if(n){$("selct").textContent=n+(n===1?" serviço escolhido":" serviços escolhidos");b.hidden=false}else b.hidden=true;
}
function togSel(x){
  var i=A.servico.indexOf(x);
  if(i>-1)A.servico.splice(i,1);else A.servico.push(x);
  save(A.servico);updBar();
}
document.querySelectorAll(".sv[data-x]").forEach(function(el){
  el.onclick=function(){togSel(el.dataset.x)};
  el.onkeydown=function(e){if(e.key==="Enter"||e.key===" "){e.preventDefault();togSel(el.dataset.x)}};
});

/* ---------- formulário (só na home) ---------- */
function canNext(id){
  if(id==="servico")return A.servico.length>0;
  if(id==="final")return A.nome.trim().length>1;
  if(Q[id])return A[id].length>0;
  return true;
}
function resumo(){
  var l=["Oi, Larissa! Montei meu atendimento pelo site:",""];
  l.push("Nome: "+A.nome.trim());
  l.push("Quero: "+A.servico.join(", "));
  if(temCabelo()){l.push("Química anterior: "+A.quim.join(", "));l.push("Foto do cabelo: "+A.foto.join(", "))}
  if(A.quando.trim())l.push("Melhor dia/horário: "+A.quando.trim());
  if(A.obs.trim())l.push("Observação: "+A.obs.trim());
  return l.join("\n");
}
function opt(k,v,m){
  var on=A[k].indexOf(v)>-1;
  return '<button class="opt'+(on?' sel':'')+'" data-k="'+k+'" data-v="'+esc(v)+'" data-m="'+(m?1:0)+'">'+esc(v)+'</button>';
}
function toggle(k,v,m){
  var a=A[k],i=a.indexOf(v);
  if(m){
    if(i>-1)a.splice(i,1);
    else if(k==="quim"){var NO="Cabelo natural";if(v===NO)A.quim=[NO];else{A.quim=a.filter(function(x){return x!==NO});A.quim.push(v)}}
    else a.push(v);
  }else A[k]=[v];
  if(k==="servico")save(A.servico);
  render();
}
function saveF(){var a=$("f-nome");if(a){A.nome=a.value;A.quando=$("f-quando").value;A.obs=$("f-obs").value}}
function render(){
  var q=$("quiz");if(!q)return;
  var S=steps(),id=S[step],n=S.length-1;
  if(step>=S.length)step=S.length-1,id=S[step];
  var h='<div class="prog">';
  for(var i=0;i<7;i++){var on=i<Math.round(step/n*7)||step===n;h+='<i class="'+(on?'on':'')+'" style="--cc:'+CORES[i]+'"></i>'}
  h+='</div><div class="qbody">';
  if(id!=="resumo")h+='<div class="qn mono">'+(step+1)+' / '+n+'</div>';
  if(Q[id]){
    var d=Q[id];
    h+='<div class="q">'+d.q+'</div><p class="hint">'+d.h+'</p><div class="opts">';
    d.o.forEach(function(v){h+=opt(id,v,d.m)});h+='</div>';
  }else if(id==="servico"){
    h+='<div class="q">Quais serviços?</div><p class="hint">Marque quantos quiser, de qualquer área.</p>';
    D.cat.forEach(function(c){h+='<div class="grp mono">'+c.name+'</div><div class="opts">';c.items.forEach(function(v){h+=opt("servico",v,true)});h+='</div>'});
  }else if(id==="final"){
    h+='<div class="q">Quase lá!</div><p class="hint">Só pra eu saber com quem estou falando.</p>'+
    '<input type="text" id="f-nome" placeholder="Seu nome" value="'+esc(A.nome)+'">'+
    '<input type="text" id="f-quando" placeholder="Melhor dia e horário (opcional)" value="'+esc(A.quando)+'">'+
    '<textarea id="f-obs" rows="3" placeholder="Referência, ideia ou algo que eu preciso saber (opcional)">'+esc(A.obs)+'</textarea>';
  }else{
    h+='<div class="q">Seu esquema está pronto ✺</div><p class="hint">Confere aí. Ao tocar no botão, você vai pro meu WhatsApp com a mensagem já pronta.</p>'+
    '<div class="ficha mono">'+esc(resumo())+'</div>'+
    '<a class="btn" style="background:#25d366;color:#1b1030" target="_blank" rel="noopener" href="https://wa.me/'+WA+'?text='+encodeURIComponent(resumo())+'">Ir pro meu WhatsApp →</a>';
  }
  h+='<div class="nav">'+(step>0?'<button class="back" id="bk">← voltar</button>':'<span></span>')+
    (id!=="resumo"?'<button class="btn" id="nx" style="'+(canNext(id)?'':'opacity:.35;pointer-events:none')+'">'+(id==="final"?'Ver resumo':'Próximo')+' →</button>':'<button class="back" id="rs">refazer</button>')+'</div></div>';
  q.innerHTML=h;
  q.querySelectorAll(".opt").forEach(function(b){b.onclick=function(){toggle(b.dataset.k,b.dataset.v,b.dataset.m==="1")}});
  var nx=$("nx");if(nx)nx.onclick=function(){saveF();step++;render()};
  var bk=$("bk");if(bk)bk.onclick=function(){saveF();step--;render()};
  var rs=$("rs");if(rs)rs.onclick=function(){A={servico:[],quim:[],foto:[],nome:"",quando:"",obs:""};save([]);step=0;render()};
  var fn=$("f-nome");if(fn)fn.oninput=function(){A.nome=fn.value;var b=$("nx");b.style.opacity=canNext("final")?1:.35;b.style.pointerEvents=canNext("final")?"auto":"none"};
}

/* ---------- galeria + lightbox ---------- */
var cl=[],gi=0,GN=9,GT=null;
function drawGal(){
  var g=$("gal");if(!g)return;
  var fixed=g.dataset.gal,tabs=$("galtabs");
  if(!GT)GT=fixed||"Cabelos";
  cl=D.gal[GT];
  if(tabs){
    tabs.innerHTML=Object.keys(D.gal).map(function(t){return '<button class="tab'+(t===GT?' on':'')+'" data-t="'+t+'">'+t+'</button>'}).join("");
    tabs.querySelectorAll(".tab").forEach(function(b){b.onclick=function(){GT=b.dataset.t;GN=9;drawGal()}});
  }
  g.innerHTML=cl.slice(0,GN).map(function(x,i){return '<button data-i="'+i+'" aria-label="Abrir foto '+(i+1)+'"><img src="img/t-'+x[0]+'.webp" alt="'+esc(x[1])+' em Coari" loading="lazy" decoding="async"></button>'}).join("");
  var mo=$("galmore");
  mo.innerHTML=cl.length>GN?'<button class="pill" id="gm">Ver mais fotos ('+(cl.length-GN)+')</button>':'';
  if($("gm"))$("gm").onclick=function(){GN+=9;drawGal()};
}
function lbShow(i){gi=i;var im=$("lbi");im.src="img/"+cl[gi][0]+".webp";im.alt=cl[gi][1];$("lb").classList.add("on")}
function lbStep(d){lbShow((gi+d+cl.length)%cl.length)}
function lbHide(){$("lb").classList.remove("on");$("lbi").removeAttribute("src")}
if($("gal")){
  $("gal").onclick=function(e){var b=e.target.closest("button");if(b)lbShow(+b.dataset.i)};
  $("lbx").onclick=lbHide;$("lbp").onclick=function(){lbStep(-1)};$("lbn").onclick=function(){lbStep(1)};
  $("lb").onclick=function(e){if(e.target===$("lb"))lbHide()};
  document.addEventListener("keydown",function(e){if(!$("lb").classList.contains("on"))return;if(e.key==="Escape")lbHide();if(e.key==="ArrowLeft")lbStep(-1);if(e.key==="ArrowRight")lbStep(1)});
  var tx=null;$("lb").addEventListener("touchstart",function(e){tx=e.touches[0].clientX},{passive:true});
  $("lb").addEventListener("touchend",function(e){if(tx===null)return;var dx=e.changedTouches[0].clientX-tx;tx=null;if(Math.abs(dx)>50)lbStep(dx<0?1:-1)},{passive:true});
}

/* ---------- setinhas nas abas ---------- */
function tabArrows(t){
  if(!t)return;
  var w=document.createElement("div");w.className="tw";
  t.parentNode.insertBefore(w,t);w.appendChild(t);
  var l=document.createElement("button"),r=document.createElement("button");
  l.className="ar l";r.className="ar r";l.textContent="‹";r.textContent="›";
  l.setAttribute("aria-label","Ver anteriores");r.setAttribute("aria-label","Ver próximas");
  w.appendChild(l);w.appendChild(r);
  function up(){l.hidden=t.scrollLeft<8;r.hidden=t.scrollLeft+t.clientWidth>=t.scrollWidth-8}
  l.onclick=function(){t.scrollBy({left:-Math.max(160,t.clientWidth*.6),behavior:"smooth"})};
  r.onclick=function(){t.scrollBy({left:Math.max(160,t.clientWidth*.6),behavior:"smooth"})};
  t.addEventListener("scroll",up,{passive:true});window.addEventListener("resize",up);
  setTimeout(up,60);
}

drawGal();render();updBar();
tabArrows($("galtabs"));tabArrows(document.querySelector(".navtabs"));
var on=document.querySelector(".navtabs .tab.on");
if(on){var nt=document.querySelector(".navtabs");nt.scrollLeft=Math.max(0,on.offsetLeft-44)}
})();
