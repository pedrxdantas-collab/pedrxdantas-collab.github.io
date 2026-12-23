{const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const calmo=matchMedia('(prefers-reduced-motion:reduce)').matches,cel=matchMedia('(max-width:760px)'),mouse=matchMedia('(hover:hover)').matches;
// prévias: tocam mudas só enquanto aparecem
const ve=new IntersectionObserver(L=>L.forEach(({target:v,isIntersecting:s})=>{if(calmo||D.open)return;if(s){v.src||(v.src=v.dataset.src);v.play().catch(()=>{})}else v.pause()}),{threshold:.4});
const olha=r=>$$('video[data-src]',r).forEach(v=>ve.observe(v));
// áreas
const TODAS=[['Destaques',DESTAQUES.map(d=>AREAS.flatMap(a=>a[1]).find(p=>p[0]===d)).filter(Boolean)],...AREAS];let area=0,qtd=0;
const peca=([v,t,c],i)=>`<button class="peca" data-i="${i}"><i><video data-src="m/${v}-p.mp4" poster="m/${v}.jpg" muted loop playsinline preload="none"></video></i><b>${t}</b><small>${c}</small></button>`;
$('.areas').innerHTML=TODAS.map(([n,L],i)=>`<button aria-pressed="${!i}">${n}<small>${i?L.length:''}</small></button>`).join('');
const passo=()=>cel.matches?6:innerWidth<=1080?8:10;
function mostra(n){const L=TODAS[area][1],G=$('.grade9');if(n===undefined){qtd=0;G.innerHTML=''}const a=qtd;qtd=Math.min(L.length,qtd+passo());G.insertAdjacentHTML('beforeend',L.slice(a,qtd).map((p,i)=>peca(p,a+i)).join(''));$$('.peca',G).slice(a).forEach(x=>olha(x));const r=L.length-qtd;$('.mais').hidden=!r;$('.mais').textContent=`Ver mais ${Math.min(r,passo())} de ${TODAS[area][0]}`;if(n)$$('.peca',G)[a]?.focus({preventScroll:true})}
$('.areas').onclick=e=>{const b=e.target.closest('button');if(!b)return;area=$$('.areas button').indexOf(b);$$('.areas button').forEach(x=>x.setAttribute('aria-pressed',x===b));b.scrollIntoView({inline:'center',block:'nearest',behavior:calmo?'auto':'smooth'});mostra();const t=$('.painel').getBoundingClientRect().top;if(t<0)scrollBy({top:t-(cel.matches?0:64),behavior:'instant'})};
$('.mais').onclick=()=>mostra(1);
$('.grade9').onclick=e=>{const b=e.target.closest('.peca');b&&toca(TODAS[area][1],+b.dataset.i,TODAS[area][0])};
$('.tres').innerHTML=EVENTO.map(([v,t,c,p],i)=>`<button class="tl v" data-v="${v}" data-n="${t}" data-c="${c}"><video data-src="m/${i?v+'-p':v}.mp4" poster="m/${p||v}.jpg" muted loop playsinline preload="none"></video><b>${t}</b><small>${c}</small></button>`).join('');
$('.marcas .lista').innerHTML=`<p>${MARCAS.map(n=>`<span>${n}</span>`).join('')}</p>`;
// visualizador: um só vídeo, que muda de lugar conforme a pessoa passa
const D=$('.player'),P=$('.palco'),V=document.createElement('video');V.controls=true;V.playsInline=true;V.onloadedmetadata=()=>V.videoWidth&&V.parentNode?.style.setProperty('--r',V.videoWidth/V.videoHeight);let lista=[],at=-1,nome='',foco;
function toca(L,i,n){lista=L;nome=n||'';at=-1;alvo=null;foco=document.activeElement;$$('main video,#projeto video').forEach(v=>v.pause());
 P.innerHTML=L.map(([v,t,c])=>`<section><div class="q"><img src="m/${v}.jpg" alt=""></div><p><b>${t}</b>${c?`<span>${c}</span>`:''}</p></section>`).join('');
 $$('.q img',P).forEach(m=>{const r=()=>m.naturalWidth&&m.parentNode.style.setProperty('--r',m.naturalWidth/m.naturalHeight);m.onload=r;r()});D.classList.toggle('um',L.length<2);D.showModal();document.documentElement.style.overflow='hidden';alt=P.clientHeight;P.children[i].scrollIntoView({behavior:'instant'});ativa(i)}
function ativa(i){if(i===at||!lista[i])return;at=i;const [v,t,c]=lista[i];V.onerror=()=>{V.onerror=null;if(self.NUVEM?.[v]){V.src=`m/${v}-p.mp4`;V.play().catch(()=>{})}};V.src=self.NUVEM?.[v]||`m/${v}.mp4`;V.poster=`m/${v}.jpg`;V.setAttribute('aria-label',t);$('.q',P.children[i]).append(V);V.play().catch(()=>{});$('.tit').textContent=t;$('.cli').textContent=c||'';$('.cont').textContent=lista.length>1?`${nome?nome+', ':''}${i+1} de ${lista.length}`:'';$('.ant').disabled=!i;$('.prox').disabled=i===lista.length-1}
let ps,alvo=null,alt=0;P.addEventListener('scroll',()=>{clearTimeout(ps);ps=setTimeout(()=>{if(!D.open||P.clientHeight!==alt)return;alvo=null;ativa(Math.round(P.scrollTop/P.clientHeight))},90)},{passive:true});
// girou o aparelho ou mudou a janela: continua no mesmo vídeo
new ResizeObserver(()=>{if(D.open&&at>=0&&P.clientHeight!==alt){clearTimeout(ps);alvo=null;P.scrollTo({top:P.children[at].offsetTop-P.children[0].offsetTop,behavior:'instant'})}alt=P.clientHeight}).observe(P);
const vai=d=>{const n=Math.max(0,Math.min(lista.length-1,(alvo??at)+d));alvo=n;P.children[n]?.scrollIntoView({behavior:calmo?'instant':'smooth'})};$('.ant').onclick=()=>vai(-1);$('.prox').onclick=()=>vai(1);
D.addEventListener('keydown',e=>{if(e.key==='ArrowDown'||e.key==='PageDown'){e.preventDefault();vai(1)}if(e.key==='ArrowUp'||e.key==='PageUp'){e.preventDefault();vai(-1)}});
$('.x',D).onclick=()=>D.close();D.onclick=e=>{if(e.target===D||e.target.tagName==='SECTION')D.close()};
D.onclose=()=>{if(D.open)return;V.pause();V.removeAttribute('src');V.load();P.innerHTML='';document.documentElement.style.overflow='';foco?.focus({preventScroll:true});$$('main video,#projeto video').forEach(v=>{ve.unobserve(v);if(v.isConnected&&v.dataset.src)ve.observe(v)})};
document.addEventListener('click',e=>{const b=e.target.closest('[data-v]');if(!b)return;const g=b.closest('[data-g]'),L=(g?$$('[data-v]',g):[b]);toca(L.map(x=>[x.dataset.v,x.dataset.n,x.dataset.c]),L.indexOf(b))});
// títulos que crescem ao entrar na tela
function abre(){const h=innerHeight;$$('.z').forEach(t=>{const r=t.getBoundingClientRect();if(!r.height||r.bottom<-300||r.top>h+300)return;const d=Math.max(0,Math.min(1,(r.top+r.height/2-h*.5)/(h*.55)));t.style.setProperty('--z',calmo?1:(1-d*d).toFixed(3))})}
let q;addEventListener('scroll',()=>{q??=requestAnimationFrame(()=>{q=null;abre()})},{passive:true});addEventListener('resize',abre);
// telas de projeto
const pag=$('#pagina'),pj=$('#projeto');let y0=0,titulo=document.title;
function rota(){const id=location.hash.slice(1),p=PROJETOS[id];
 if(p){if(!pag.hidden)y0=scrollY;pag.hidden=true;pj.hidden=false;pj.className=id;document.body.classList.add('emprojeto');const n=PROJETOS[p.prox];
  pj.innerHTML=`<a class="volta" href="#projetos">Voltar aos projetos</a>${p.html}${n?`<a class="seguinte ${p.prox}" href="#${p.prox}"><span>Próximo projeto</span><img src="m/logo-${p.prox}.webp" alt="${n.nome}"></a>`:`<a class="seguinte acabou" href="#projetos"><b>Voltar aos projetos</b></a>`}`;$(".acabou",pj)?.addEventListener("click",()=>y0=0);olha(pj);pj.querySelectorAll('.gr').forEach(g=>{let n=0,u;[...g.children,0].forEach(e=>{if(!e||/c[346]/.test(e.className)){n%2&&u.classList.add('so');n=0}else{n++;u=e}})});const r=$('.revista',pj);r&&revista(r);document.title=`${p.nome}, Pedro Dantas`;scrollTo({top:0,behavior:'instant'})}
 else if(pag.hidden){pj.hidden=true;pj.innerHTML='';pag.hidden=false;document.body.classList.remove('emprojeto');document.title=titulo;if((id==='projetos'&&y0)||!id)scrollTo({top:y0,behavior:'instant'});else document.getElementById(id)?.scrollIntoView({behavior:'instant'})}
 abre()}
addEventListener('hashchange',rota);
// fanzine: folhas de verdade, frente e verso, presas na lombada
function revista(R){const um=cel.matches,N=12,F=um?N:N/2;let k=0;const img=n=>`<img src="m/z${n}.webp" width="1200" height="1697" alt="Página ${n} da fanzine Encore" loading="lazy">`;
 R.innerHTML=`<div class="livro ${um?'um':''}">${Array.from({length:F},(_,i)=>`<div class="folha">${um?`<div>${img(i+1)}</div>`:`<div>${img(2*i+1)}</div><div class="v">${img(2*i+2)}</div>`}</div>`).join('')}<button class="pg e" aria-label="Página anterior"></button><button class="pg d" aria-label="Próxima página"></button></div><div class="ctl"><button class="pa">Anterior</button><span aria-live="polite"></span><button class="pn">Próxima</button><button class="am">Ampliar</button></div>`;
 const L=$('.livro',R),FL=$$('.folha',R),max=um?F-1:F;const vis=()=>um?[k+1]:k===0?[1]:k===F?[N]:[2*k,2*k+1];
 function pinta(){FL.forEach((f,i)=>{const vir=i<k;f.classList.toggle('virada',vir);f.style.zIndex=vir?i+1:F-i+F;f.inert=true});L.dataset.e=k===0?'capa':k===F?'fim':'meio';const v=vis();$('span',R).textContent=`${v.join(' e ')} de ${N}`;$('.pa',R).disabled=!k;$('.pn',R).disabled=k===max;$('.e',L).hidden=!k;$('.d',L).hidden=k===max}
 const move=d=>{const n=Math.max(0,Math.min(max,k+d));if(n===k)return;const f=FL[d>0?k:k-1];k=n;pinta();f.style.zIndex=99;setTimeout(pinta,620)};
 $('.pa',R).onclick=$('.e',L).onclick=()=>move(-1);$('.pn',R).onclick=$('.d',L).onclick=()=>move(1);R.tabIndex=0;R.onkeydown=e=>{if(e.key==='ArrowRight')move(1);if(e.key==='ArrowLeft')move(-1)};
 let x;L.addEventListener('touchstart',e=>x=e.touches[0].clientX,{passive:true});L.addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-x;if(Math.abs(d)>45)move(d<0?1:-1)},{passive:true});
 $('.am',R).onclick=()=>{const Z=$('.lupa');$('div',Z).innerHTML=vis().map(img).join('');Z.showModal()};pinta()}
$('.lupa .x').onclick=()=>$('.lupa').close();
mostra();olha(document);rota();{const d=document.getElementById(location.hash.slice(1));if(d&&!pag.hidden){history.scrollRestoration='manual';let mexeu;['wheel','touchstart','keydown','pointerdown'].forEach(e=>addEventListener(e,()=>mexeu=1,{once:true,passive:true}));const ir=()=>mexeu||pag.hidden||d.scrollIntoView({behavior:'instant'});setTimeout(ir,60);document.fonts?.ready.then(ir);addEventListener('load',()=>{ir();setTimeout(ir,300);history.scrollRestoration='auto'})}}abre()}
