/* Hyper Kitten behavior: theme switch, dropdown and small-screen menu.
 * Load in <head> without defer, so the theme is set before the page appears. */
(()=>{
  const root=document.documentElement,key='hyperkitten-theme',system=matchMedia('(prefers-color-scheme: dark)')
  let choice
  try{choice=localStorage.getItem(key)}catch{}
  const switches=()=>document.querySelectorAll('.hk-switch')
  function apply(){
    const dark=choice==='dark'||(choice!=='light'&&system.matches)
    root.dataset.theme=dark?'dark':'light'
    switches().forEach(s=>s.setAttribute('aria-checked',String(dark)))
  }
  apply()
  system.addEventListener('change',apply)
  document.addEventListener('DOMContentLoaded',()=>{
    apply()
    switches().forEach(s=>s.addEventListener('click',()=>{
      choice=root.dataset.theme==='dark'?'light':'dark'
      apply()
      try{localStorage.setItem(key,choice)}catch{}
    }))
    document.querySelectorAll('.hk-menu').forEach(menu=>{
      const button=menu.querySelector('button'),list=menu.querySelector('.hk-menu__list')
      const show=open=>{list.hidden=!open;button.setAttribute('aria-expanded',String(open))}
      button.addEventListener('click',()=>show(list.hidden))
      button.addEventListener('keydown',e=>{if(e.key==='ArrowDown'){e.preventDefault();show(true);list.querySelector('a').focus()}})
      menu.addEventListener('keydown',e=>{if(e.key==='Escape'&&!list.hidden){e.stopPropagation();show(false);button.focus()}})
      menu.addEventListener('focusout',e=>{if(e.relatedTarget&&!menu.contains(e.relatedTarget))show(false)})
      document.addEventListener('click',e=>{if(!menu.contains(e.target))show(false)})
    })
    document.querySelectorAll('.hk-menu-toggle').forEach(button=>{
      const nav=document.getElementById(button.getAttribute('aria-controls'))
      const show=open=>{nav.classList.toggle('is-open',open);button.setAttribute('aria-expanded',String(open));button.textContent=open?'Close −':'Menu +'}
      button.addEventListener('click',()=>show(!nav.classList.contains('is-open')))
      nav.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('is-open')){show(false);button.focus()}})
    })
  })
})()
