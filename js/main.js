const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
/* 手機選單 */
if($('menu'))$('menu').onclick=()=>{const v=$('nav').classList.toggle('open');$('menu').setAttribute('aria-expanded',v)};
/* Splash（2 秒後淡出） */
const splash=$('splash');
if(splash){const si=splash.querySelector('img');if(si)splash.style.setProperty('--splash-bg',`url('${si.currentSrc||si.src}')`);setTimeout(()=>{splash.classList.add('fade-out');setTimeout(()=>splash.hidden=true,900)},2000)}
/* 首頁滿版輪播（4 秒自動切換、箭頭、觸控滑動） */
const hero=document.querySelector('.hero');
if(hero){const sl=[...hero.querySelectorAll('.slide')];let n=0,timer;
 const show=i=>{sl.forEach(x=>{x.style.display='none';x.classList.remove('active')});sl[i].style.display='block';setTimeout(()=>sl[i].classList.add('active'),10)};
 const go=d=>{n=(n+d+sl.length)%sl.length;show(n)};
 const reset=()=>{clearInterval(timer);timer=setInterval(()=>go(1),4000)};
 $('back').onclick=()=>{go(-1);reset()};$('forward').onclick=()=>{go(1);reset()};
 [$('back'),$('forward')].forEach((b,k)=>b.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();go(k?1:-1);reset()}});
 let sx=0;hero.addEventListener('touchstart',e=>sx=e.changedTouches[0].screenX,{passive:true});
 hero.addEventListener('touchend',e=>{const d=e.changedTouches[0].screenX-sx;if(d<-50){go(1);reset()}else if(d>50){go(-1);reset()}},{passive:true});
 show(0);reset()}
/* 返回頁首 */
const tt=$('totop');if(tt){const f=()=>tt.hidden=scrollY<400;addEventListener('scroll',f,{passive:true});f()}
/* 圖片點選放大 */
document.addEventListener('click',e=>{const im=e.target.closest('img[data-zoom]');if(!im)return;const cap=im.closest('figure')?.querySelector('figcaption')?.textContent||im.alt;const lb=document.createElement('div');lb.id='lightbox';lb.innerHTML=`<div><img src="${esc(im.src)}" alt="${esc(im.alt)}"><p>${esc(cap)}</p></div>`;const close=()=>{lb.remove();document.removeEventListener('keydown',k)};const k=ev=>{if(ev.key==='Escape')close()};lb.onclick=close;document.addEventListener('keydown',k);document.body.appendChild(lb)});
/* 數位典藏 */
if($('cards')&&window.ARCHIVE){
 const cards=$('cards'),modal=$('modal');let filter='all';
 const draw=()=>{const list=ARCHIVE.filter(i=>filter==='all'||i.cat===filter);cards.innerHTML=list.map(i=>`<button class="card" data-id="${i.id}"><div class="ph">${i.img?`<img src="${esc(i.img)}" alt="${esc(i.title)}" referrerpolicy="no-referrer">`:'點選查看資料'}</div><div class="t"><small>${esc(i.id)}｜${esc(i.type)}</small><br><strong>${esc(i.title)}</strong></div></button>`).join('')||'<p class="note">此分類目前尚無已核對資料。</p>'};
 const open=id=>{const i=ARCHIVE.find(x=>x.id===id);const rows0=[['典藏編號',i.id],['資料類別',i.type],['名稱',i.title],['年代',i.era],['材質',i.material],['製作者或相關人物',i.maker],['用途及歷史背景',i.use],['典藏機構',i.inst],['原始圖片來源',i.src],['原始資料網址',i.url?`<a href="${esc(i.url)}" target="_blank" rel="noopener">${esc(i.url)}</a>`:''],['備註',i.note]];const rows=rows0.filter(([k,v])=>v);$('m-body').innerHTML=`<h2 id="m-title">${esc(i.title)}</h2>${i.img?`<img data-zoom referrerpolicy="no-referrer" src="${esc(i.img)}" alt="${esc(i.title)}">`:''}<dl>${rows.map(([k,v])=>`<dt>${k}</dt><dd>${k==='原始資料網址'?v:esc(v)}</dd>`).join('')}</dl>`;modal.hidden=false;$('m-close').focus()};
 cards.onclick=e=>{const b=e.target.closest('.card');if(b)open(b.dataset.id)};
 $('m-close').onclick=()=>modal.hidden=true;modal.onclick=e=>{if(e.target===modal)modal.hidden=true};addEventListener('keydown',e=>{if(e.key==='Escape'&&!modal.hidden)modal.hidden=true});
 $('filters').onclick=e=>{const b=e.target.closest('button');if(!b)return;filter=b.dataset.f;[...$('filters').children].forEach(x=>x.classList.toggle('on',x===b));draw()};draw();
}
/* 漫畫閱讀器（新增集數：在 COMICS 加入一筆即可） */
const COMICS=[{id:'ep01',title:'第一集',dir:'comic/ep01/',pages:['01-1.png','01-2.png','01-3.png','01-4.png','01-5.png','01-6.jpeg']}];
if($('comic')){
 const im=$('comic'),reader=$('reader');let ep=0,n=0;
 $('comic-list').innerHTML=COMICS.map((c,i)=>`<button class="card" data-i="${i}" aria-label="閱讀Q版京劇漫畫${esc(c.title)}"><div class="ph"><img src="${c.dir+c.pages[0]}" alt="Q版京劇漫畫${esc(c.title)}封面"></div><div class="t"><strong>Q版京劇漫畫｜${esc(c.title)}</strong><br><small>共${c.pages.length}頁｜點選閱讀</small></div></button>`).join('');
 $('ep').innerHTML=COMICS.map((c,i)=>`<option value="${i}">${esc(c.title)}</option>`).join('');
 const show=()=>{const c=COMICS[ep];im.hidden=false;$('comic-error').hidden=true;im.src=c.dir+c.pages[n];im.alt=`Q版京劇漫畫${c.title}第${n+1}頁`;$('count').textContent=`${n+1} / ${c.pages.length}`;$('prev').disabled=n===0;$('next').disabled=n===c.pages.length-1;const nx=c.pages[n+1];if(nx)new Image().src=c.dir+nx};
 im.onerror=()=>{im.hidden=true;$('comic-error').hidden=false};
 const move=d=>{n=Math.max(0,Math.min(COMICS[ep].pages.length-1,n+d));show()};
 const openReader=i=>{ep=i;n=0;$('ep').value=i;reader.hidden=false;show();reader.focus();reader.scrollIntoView({behavior:'smooth',block:'start'})};
 $('comic-list').onclick=e=>{const b=e.target.closest('.card');if(b)openReader(+b.dataset.i)};
 $('ep').onchange=e=>{ep=+e.target.value;n=0;show()};
 $('prev').onclick=()=>move(-1);$('next').onclick=()=>move(1);
 $('close-reader').onclick=()=>{if(document.fullscreenElement)document.exitFullscreen();reader.hidden=true};
 $('full').onclick=()=>{if(document.fullscreenElement)document.exitFullscreen();else reader.requestFullscreen?.()};
 addEventListener('keydown',e=>{if(reader.hidden)return;if(e.key==='ArrowRight'){move(1)}else if(e.key==='ArrowLeft'){move(-1)}});
 let x=null;reader.addEventListener('touchstart',e=>x=e.touches[0].clientX,{passive:true});reader.addEventListener('touchend',e=>{if(x===null)return;const d=e.changedTouches[0].clientX-x;x=null;if(Math.abs(d)>45)move(d<0?1:-1)});
 if(location.hash==='#reader-ep01')openReader(0);
}
