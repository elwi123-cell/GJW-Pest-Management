
document.querySelectorAll('.navtoggle').forEach(btn=>btn.addEventListener('click',()=>{
 const parent=btn.closest('.navgroup'); const open=!parent.classList.contains('open');
 document.querySelectorAll('.navgroup').forEach(g=>{g.classList.remove('open');g.querySelector('.navtoggle').setAttribute('aria-expanded','false')});
 if(open){parent.classList.add('open');btn.setAttribute('aria-expanded','true')}
}));
document.addEventListener('click',e=>{if(!e.target.closest('.navgroup'))document.querySelectorAll('.navgroup').forEach(g=>{g.classList.remove('open');g.querySelector('.navtoggle').setAttribute('aria-expanded','false')})});
