const menu = document.querySelector('#menu'), nav = document.querySelector('#nav');
function expand(open) {
  nav.classList.toggle('open',open);
  menu.setAttribute('aria-expanded',String(open));
  menu.setAttribute('aria-label',open?'Close menu':'Open menu');
}
menu.onclick=()=>expand(!nav.classList.contains('open'));
document.addEventListener('click',e=>{if(!menu.contains(e.target))expand(false)});
document.addEventListener('keydown', e=>{
  if(e.key==='Escape' && nav.classList.contains('open')){expand(false);menu.focus()}
});
document.addEventListener('focusin',e=>{if(!e.target.closest('header'))expand(false)});
const links = [...nav.querySelectorAll('a')];
function active(){
 const curr = (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight-3) ? links[links.length-1] : links.filter(a=>document.querySelector(a.hash).getBoundingClientRect().top<=120).pop();
 for (const link of links) if(link===curr)link.setAttribute('aria-current','location');else link.removeAttribute('aria-current');
}
window.addEventListener('scroll',active,{passive:true});
window.addEventListener('resize',active);active();
let timer;
const toast=document.querySelector('.toast');
for(const btn of document.querySelectorAll('[data-copy]'))btn.onclick=async()=>{
 const address=document.querySelector('.contact a');
 try{
  await navigator.clipboard.writeText(address.textContent);
  toast.textContent='Email copied';
 }catch{
  let range=document.createRange();
  range.selectNodeContents(address);
  const selection=window.getSelection();
  selection.removeAllRanges();selection.addRange(range);
  if(document.execCommand('copy')) {toast.textContent='Email copied';selection.removeAllRanges()}
  else {address.scrollIntoView({block:'center'});toast.textContent='Select and copy the email address'}
 }
 clearTimeout(timer);timer=setTimeout(()=>toast.textContent='',3000);
};
