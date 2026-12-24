'use client'
import {useEffect} from 'react'
export default function Interactions(){
 useEffect(()=>{
 const controller=new AbortController()
 const signal=controller.signal
 const root=document.getElementById('top')
 let heroTimer
const photos=document.querySelectorAll('.gallery img');let index=0;
if(!matchMedia('(prefers-reduced-motion: reduce)').matches)heroTimer=setInterval(()=>{
photos[index].classList.remove('on');index=(index+1)%photos.length;photos[index].classList.add('on');
},6000);
const chat=document.querySelector('#chat'),arr=document.querySelector('#arrival'),dep=document.querySelector('#departure');
const iso=d=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
function openChat(e){e.preventDefault();arr.min=iso(new Date());chat.showModal()}
document.querySelectorAll('#dock button,header .contact').forEach(b=>b.onclick=openChat);
chat.querySelector('.close').onclick=()=>chat.close();
arr.oninput=()=>{if(!arr.value)return;let d=new Date(arr.value+'T12:00:00');d.setDate(d.getDate()+1);dep.min=iso(d);if(dep.value<dep.min)dep.value=dep.min};
const it=d=>d.split('-').reverse().join('/');
document.querySelector('#request').onsubmit=e=>{e.preventDefault();let n=document.querySelector('#guests').value;let msg='Ciao Ania, vorrei sapere se avete disponibilità dal '+it(arr.value)+' al '+it(dep.value)+' per '+n+(n==='1'?' persona':' persone')+'. Grazie!';window.open('https://wa.me/393427004354?text='+encodeURIComponent(msg),'_blank','noopener')};

(()=>{function fitWide(){const factor=Math.max(1,window.innerWidth/2160);root.style.zoom=factor===1?'':String(factor)}fitWide();window.addEventListener('resize',fitWide,{signal})})();
const head=document.querySelector('header'),hamb=document.querySelector('#hamb');
function menu(on){head.classList.toggle('open',on);hamb.setAttribute('aria-expanded',String(on))}
hamb.onclick=()=>menu(!head.classList.contains('open'));document.addEventListener('click',e=>{if(!hamb.contains(e.target))menu(false)},{signal});
const dlg=document.querySelector('#roomdetails');document.querySelectorAll('.roomtile').forEach((b,i)=>b.onclick=()=>{document.querySelector('#roomcontent').innerHTML=document.querySelectorAll('#camere article')[i].innerHTML;dlg.setAttribute('aria-label',b.querySelector('span').textContent);openAlbum(i);const content=document.querySelector('#roomcontent');let bar=dlg.querySelector('.roomaction');if(!bar){bar=document.createElement('div');bar.className='roomaction';dlg.append(bar)}bar.replaceChildren(content.querySelector('.btn'));dlg.showModal();content.scrollTop=0;dlg.scrollTop=0});
document.querySelector('#exitroom').onclick=()=>dlg.close();
const gal=document.querySelector('.gallery');let start;
gal.addEventListener('touchstart',e=>start=e.touches.length===1?e.touches[0]:null,{passive:true,signal});
gal.addEventListener('touchend',e=>{if(!start)return;let dx=e.changedTouches[0].clientX-start.clientX,dy=e.changedTouches[0].clientY-start.clientY;start=null;if(Math.abs(dx)<40||Math.abs(dx)<1.5*Math.abs(dy))return;photos[index].classList.remove('on');index=(index+(dx<0?1:-1)+photos.length)%photos.length;photos[index].classList.add('on')},{passive:true,signal});
let albumTimer;
function openAlbum(i){
 clearTimeout(albumTimer);
 const slot=document.querySelector('#roomcontent');
 slot.firstElementChild.replaceWith(document.querySelector('#album'+i).content.cloneNode(true));
 const strip=slot.querySelector('.strip'), dots=slot.querySelectorAll('.dots i');
 const index=()=>Math.round(strip.scrollLeft/strip.clientWidth);
 strip.onscroll=()=>{const active=index();dots.forEach((dot,n)=>dot.classList.toggle('lit',n===active));const img=strip.children[active];if(img&&img.naturalWidth)strip.classList.toggle('portrait',img.naturalHeight>img.naturalWidth)};
 for(const img of strip.children)img.addEventListener('load',()=>{if(strip.clientWidth)strip.onscroll()},{once:true});
 requestAnimationFrame(()=>{if(strip.clientWidth)strip.onscroll()});
 const motion=matchMedia('(prefers-reduced-motion: reduce)');
 const held=new Set();
 function advance(){
  if(!dlg.open||!strip.isConnected||motion.matches)return;
  if(!document.hidden){let next=(index()+1)%dots.length;strip.scrollTo({left:next*strip.clientWidth,behavior:next?'smooth':'instant'})}
  albumTimer=setTimeout(advance,5000);
 }
 function resume(){
  if(!strip.isConnected)return;
  clearTimeout(albumTimer);
  if(!held.size&&!motion.matches)albumTimer=setTimeout(advance,10000);
 }
 function hold(e){held.add(e.type==='touchstart'?'touch':'pointer');clearTimeout(albumTimer)}
 function release(e){held.delete(e.type.startsWith('touch')?'touch':'pointer');resume()}
 strip.addEventListener('touchstart',hold,{passive:true,signal});
 for(const type of ['touchend','touchcancel'])strip.addEventListener(type,release,{passive:true,signal});
 strip.addEventListener('pointerdown',e=>{hold(e);if(strip.setPointerCapture)strip.setPointerCapture(e.pointerId)});
 for(const type of ['pointerup','pointercancel','lostpointercapture'])strip.addEventListener(type,release);
 strip.addEventListener('wheel',resume,{passive:true,signal});
 if(!motion.matches)albumTimer=setTimeout(advance,5000);
}
dlg.addEventListener('close',()=>clearTimeout(albumTimer),{signal});
 return ()=>{controller.abort();clearInterval(heroTimer);clearTimeout(albumTimer)}
 },[])
 return null
}
