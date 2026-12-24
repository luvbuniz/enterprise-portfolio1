// Load one scene at a time and stop the background while a project is open.
(()=>{
 const scenes=[
  ['clone-amy','Clone Amy','Writer & director'],
  ['wizlings','Wizlings','Animation director'],
  ['chill','Just Something Chill','Comedy director'],
  ['mermaid','Mermaid Rescue','Animation director']
 ]
 const deck=$('.backdrop'),pause=$('#motion'),credit=$('.credit'),strip=$('.strip')
 const motion=matchMedia('(prefers-reduced-motion: reduce)')
 let audible=false
 let current=0,elapsed=0,last=0,raf,visible=true,playing=!motion.matches
 const frames=scenes.map(([id,title,role],i)=>{
  const v=i?document.createElement('video'):deck.firstElementChild
  v.poster='media/scene'+i+'.jpg'
  v.muted=true;v.playsInline=true
  if(i)deck.append(v)
  const tile=document.createElement('button')
  tile.className='scene'
  tile.setAttribute('aria-label','Show '+title)
  tile.innerHTML='<img alt="" src="'+v.poster+'"><i></i>'
  tile.onclick=()=>select(i)
  strip.insertBefore(tile,pause)
  return {v,tile,id,title,role}
 })
 function select(n){
  current=n;elapsed=0
  const {v,tile,title,role,id}=frames[n]
  frames.forEach((f,i)=>{
   f.tile.setAttribute('aria-pressed',n===i)
   f.v.classList.toggle('live',n===i)
   if(n!==i){f.v.onvolumechange=null;f.v.pause();f.v.muted=true}
  })
  if(v.readyState)v.currentTime=0
  credit.querySelector('b').textContent=title
  credit.querySelector('span').textContent=role
  credit.onclick=()=>openProject(id)
  v.muted=!audible
  soundSwitch(v,$('.sceneBar .audioSwitch'),on=>{
   audible=on
   if(on){playing=true;elapsed=0;v.currentTime=0}
   update()
  })
  tile.style.setProperty('--progress',0)
  update()
 }
 function tick(time){
  const {v,tile}=frames[current]
  elapsed+=Math.min(time-last,120)
  last=time
  tile.style.setProperty('--progress',elapsed/6500)
  if(elapsed>=6500)return select((current+1)%frames.length)
  raf=requestAnimationFrame(tick)
 }
 const bars=pause.innerHTML
 function update(){
  cancelAnimationFrame(raf)
  const {v}=frames[current]
  const run=playing&&visible&&!document.hidden&&!modal.open
  pause.innerHTML=playing?bars:icon('play')
  pause.setAttribute('aria-label',playing?'Pause scenes':'Play scenes')
  deck.classList.toggle('running',run)
  if(!run){v.pause();return}
  if(!v.hasAttribute('src'))v.src='media/scene'+current+'.mp4'
  if(!v.ended)v.play().catch(()=>{if(!v.muted){audible=false;v.muted=true;v.play().catch(()=>{})}})
  last=performance.now()
  raf=requestAnimationFrame(tick)
 }
 pause.onclick=()=>{playing=!playing;update()}
 document.addEventListener('visibilitychange',update)
 motion.onchange=()=>{playing=!motion.matches;update()}
 new MutationObserver(update).observe(modal,{attributes:true,attributeFilter:['open']})
 new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;update()}).observe(deck)
 select(0)
})()
