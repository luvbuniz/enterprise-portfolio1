const $=s=>document.querySelector(s)
const all=s=>[...document.querySelectorAll(s)]
const icon=id=>'<svg class="ico" aria-hidden="true"><use href="#'+id+'"/></svg>'
const link=([text,url],i)=>'<a class="btn '+(i?'plain':'black')+'" target="_blank" rel="noopener" href="'+url+'">'+text+'</a>'
const list=[
 {id:'stackadoo',title:'Stackadoo',type:'Games',pic:'art',tag:'Game trailer · 0:31',summary:'I designed a 3D world where children earn building blocks by solving maths and reading challenges.',
 role:'Product design, learning design & AI-assisted QA',
 detail:'I designed the learning loop and directed the Unity build with AI coding agents. In Math Meadow and Reading Town, a right answer buys something a child can use in the world.',
 decision:'When the game marked correct answers wrong, I made grading a priority. A second test caught a division error that survived the first fix. The final live check graded all 80 correct answers accurately.',
 links:[['Play Stackadoo','https://stackadoo.com/'],['Play Stackapets','https://stackapets.com/']]},
 {id:'clone-amy',title:'Clone Amy',type:'Film',pic:'phone',tag:'AI comedy · 11 episodes',summary:'An AI double takes over a woman’s life. I directed the comedy series and its eight-minute film cut.',
 role:'Story, creative direction & editing',
 detail:'What could possibly go wrong if you sent your AI double on a date? I developed the premise across 11 episodes and directed an eight-minute short film.',
 decision:'Both Amys need to look related, but the audience has to know who’s speaking. I used earlier scenes as face and wardrobe references and reviewed each new take for expression, continuity and comic timing.',
 links:[['Watch trailer','https://www.youtube.com/watch?v=zQFe5K5DVlo'],['Watch film','https://www.youtube.com/watch?v=f2oUEPLnsR0']]},
 {id:'pip',title:'Testing Stackadoo',type:'AI workflows',pic:'network',tag:'AI testing · 17 findings',summary:'I tested the game from a child’s and a teacher’s perspective. Both helped me decide which bugs to fix first.',
 role:'Agent design, evaluation & release review',
 detail:'I wrote separate test instructions for a simulated seven-year-old and a meticulous teacher. The first looks for moments of confusion. The second checks grading, layout and saved settings. I also use real playtests.',
 decision:'One session produced 17 findings. I prioritised fixes and kept release approval with me. The five changes included a visible Leave button and a grading correction.',
 links:[]},
 {id:'pets',title:'Stackapets',type:'Games',pic:'pets',tag:'Live now',summary:'I designed six block pets for a browser game that turns maths practice into play.',
 role:'Game concept & character direction',
 detail:'I wanted children to pick a character they liked before they tackled a maths problem. Stackapets opens with a cast of six block pets.',
 decision:'I used the same stack of soft blocks for each pet, then changed the ears, colours and expressions to give each one a personality. Open the live game and tap to play. On a phone, turn it sideways.',
 links:[['Play Stackapets','https://stackapets.com/']]},
 {id:'wizlings',title:'Wizlings',type:'Film',pic:'dragon',tag:'Animation',summary:'A little dragon wants to shine. I turned a story about being noticed into an animated adventure.',
 role:'Story development & animation direction',
 detail:'For Ami Studios TV, I direct short animated stories from script through voices, visual generation and editing. The series ranges from a dragon’s search for confidence to an underwater rescue.',
 decision:'In The Dragon Who Wanted to Shine, the fireworks are only half the shot. The little dragon’s reaction tells us what it means to him. I keep that face readable in both landscape and vertical cuts.',
 links:[['Watch the dragon episode','https://www.youtube.com/watch?v=vBixRPhn4Ww'],['Watch Mermaid Rescue','https://www.youtube.com/watch?v=H9bJ2szHBAI']]},
 {id:'robot',title:'Robot Mission Lab',type:'Learning',pic:'robot',tag:'Interactive course',summary:'Eight robotics missions for grades 6–8, with a simulator and a guide for teachers.',
 role:'Curriculum & interaction design',
 detail:'I designed 56 interactive slides across eight missions, bringing together narrated lessons, printable class materials, a robot simulator and a teacher guide.',
 decision:'I wanted learners to test their reasoning. They can predict what a robot will do, run the simulation and change the instructions. Five final builds let them try and improve their own designs.',
 links:[['Explore the course','https://robotics-mission-lab-amy.luvbuniz.chatgpt.site/'],['Try the first build','https://luvbuniz.github.io/robotics/']]}
]
list.push(...courses,...films,...shorts)
Object.assign(list[1],{clip:'festival',pic:'festival',tag:'Film trailer · 0:44',links:list[1].links.slice(1)})
Object.assign(list[4],{clip:'shine',pic:'shine',tag:'Animation · 0:18 excerpt'})

function network(){
 return '<span class="network"><svg viewBox="0 0 360 240" aria-hidden="true"><defs><pattern id="dots" width="13" height="13" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r=".75" fill="#fff" opacity=".24"/></pattern><radialGradient id="glow"><stop stop-color="#7376ff" stop-opacity=".7"/><stop offset="1" stop-color="#24285c" stop-opacity="0"/></radialGradient></defs><rect width="360" height="240" fill="url(#dots)"/><circle cx="180" cy="120" r="150" fill="url(#glow)"/><g fill="none" stroke="#abaeff"><circle cx="180" cy="120" r="80" opacity=".5"/><circle cx="180" cy="120" r="105" opacity=".3"/>'+Array.from({length:8},(_,i)=>'<g transform="rotate('+i*45+' 180 120)"><path d="M180 120V40" stroke-dasharray="4 5"/><circle cx="180" cy="40" r="8" fill="#272750"/><circle cx="180" cy="40" r="3" fill="'+(i%3?'#dddfff':'#ffb48a')+'"/></g>').join('')+'</g><circle cx="180" cy="120" r="46" fill="#ced0ff" stroke="#fff" stroke-width="2"/><g stroke="#141428" stroke-width="4" fill="none"><rect x="152" y="102" width="56" height="38" rx="14"/><path d="M180 102v-9m-11 23v8m22-8v8" stroke-linecap="round"/></g></svg></span>'
}
const art=pic=>pic==='network'?network():pic==='art'?'<span class="art"></span>':'<img decoding="async" alt="" src="media/'+(pic.includes('.')?pic:pic+'.jpg')+'">'
$('#premieres').innerHTML=shipped()
$('.process .kicker').insertAdjacentHTML('beforeend',shareSection('process','the challenges'))
const cats=['Featured','AI workflows','Film','Games','Learning']
const keys=['work','ai','film','games','learning']
$('.filters').innerHTML=cats.map(c=>'<button>'+c+'</button>').join('')
function switchTo(i){
 filter(i)
 history.replaceState(null,'','#'+keys[i])
 $('#work').scrollIntoView({behavior:'instant'})
}
function card(p){
 const playable=p.clip||p.id==='stackadoo'
 const game=p.id==='pets'||p.id==='stackadoo'
 const project='<button class="card '+(p.learning?'education':'')+'" data-id="'+p.id+'"><span class="visual">'+art(p.pic)+(p.id==='pets'?'<strong class="newBadge">New</strong>':'')+'<span class="meta">'+(playable?icon('play'):'')+p.tag+'</span></span><span class="label">'+p.title+icon('plus')+'</span><span class="summary">'+p.summary+'</span></button>'
 if(!game)return project
 const label=p.id==='pets'?'stackapets.com':'stackadoo.com'
 return '<div class="playable '+p.id+'">'+project+'<div class="playTools"><button class="btn black" data-play="'+p.id+'" aria-label="Play now · '+p.title+'">'+icon('play')+'Play now</button><a href="'+p.links[0][1]+'" target="_blank" rel="noopener">'+label+'</a></div>'+(p.id==='pets'?'<p class="tip">Best in landscape mode on phones</p>':'')+'</div>'
}
function shortGallery(){
 return '<section class="shorts band"><div class="bandhead"><h2>In <em>short.</em></h2><p>Six vertical shorts from Dancing Plushies and Élodie</p></div><div class="posters">'+shorts.map(p=>'<button data-id="'+p.id+'" class="poster"><span>'+art(p.pic)+'<small>'+icon('play')+p.tag+'</small></span>'+p.title+'</button>').join('')+'</div></section>'
}
function band(title,label,hash,content){
 return '<section class="band"><div class="bandhead"><h2>'+title+'</h2><a class="under" href="#'+hash+'">'+label+' →</a></div>'+content+'</section>'
}
function group(ids){
 return '<div class="projects">'+ids.map(id=>card(list.find(p=>p.id===id))).join('')+'</div>'
}
function filter(i){
 $('.blueprint')?.cleanup?.()
 $('.sectiontop .share')?.remove()
 $('.sectiontop h2').insertAdjacentHTML('afterend',shareSection(keys[i],cats[i]))
 all('.filters button').forEach((el,j)=>el.setAttribute('aria-pressed',i===j))
 const container=$('#work>.projects')
 $('.extra')?.remove()
 $('#moreWork')?.remove()
 container.classList.toggle('maps',i===1)
 $('.sectiontop h2').textContent=['Selected work','AI workflows','Film','Games','Learning'][i]
 if(i===1)return showFlows()
 let entries=list.filter(p=>cats[i]===p.type||(i===3&&['phonics','castle','jack','trivia'].includes(p.id)))
 if(!i)entries=['stackadoo','clone-amy','wizlings','pip','pets','robot'].map(id=>list.find(p=>p.id===id))
 if(i===4)entries=[courses[0],list.find(p=>p.id==='robot'),...courses.slice(1),...films.filter(p=>p.id==='lemonade')]
 container.innerHTML=entries.map(card).join('')
 let more=''
 if(!i){
  more+='<a class="invitation" href="#process"><img src="spark.svg" alt="">Try my process <span>Check a game, edit a scene or test a robot</span><b>↓</b></a>'
  more+=band('Inside the <em>workflows.</em>','All '+flows.length+' workflows','ai',blueprint())
  more+=band('Film &amp; <em>animation.</em>','All films','film',group(['chill','mermaid','weeks']))
 }
 if(!i||i===2)more+=shortGallery()
 if(!i)more+=band('Made for <em>learning.</em>','All learning projects','learning',group(['phonics','lemonade','jack','earth','curriculum','castle']))
 $('#work').insertAdjacentHTML('beforeend','<div id="moreWork">'+more+'</div>')
 if(!i)mountBlueprint(2)
 const channels=i===2?'<a class="under" href="https://www.youtube.com/@AmiStudiosTV" target="_blank" rel="noopener">More animation ↗</a><a class="under" href="https://www.youtube.com/@Flavorific" target="_blank" rel="noopener">Flavorific food shorts ↗</a>':''
 $('#work').insertAdjacentHTML('beforeend','<div class="extra">'+channels+'<a class="btn black" href="#process">Try an interactive example ↓</a><a class="under" href="#work">Back to selected work ↑</a></div>')
 all('#work [data-id]').forEach(c=>c.onclick=()=>openProject(c.dataset.id))
 all('.flow [data-case]').forEach(b=>b.onclick=()=>openFlow(b.dataset.case))
}
// Preserve bookmarks and the links in older public case studies.
function resolveLegacyHash(){
 const current={'#specialties':'#work','#casefiles':'#ai','#workflows':'#ai','#try':'#process','#hero-ops':'#ai','#cine-play':'#film'}[location.hash]
 if(current)history.replaceState(null,'',current)
 return current
}
resolveLegacyHash()
function follow(){
 const legacy=resolveLegacyHash()
 if(legacy==='#process')$('#process').scrollIntoView({behavior:'instant'})
 let i=keys.indexOf(location.hash.slice(1))
 if(i>=0||!location.hash||location.hash==='#home')filter(Math.max(0,i))
 if(i>=0)$('#work').scrollIntoView({behavior:'instant'})
}
all('.filters button').forEach((btn,i)=>btn.onclick=()=>switchTo(i))
if(keys.includes(location.hash.slice(1)))follow()
else filter(0)
if(['#process','#about','#contact','#shipped'].includes(location.hash))requestAnimationFrame(()=>$(location.hash).scrollIntoView({behavior:'instant'}))
addEventListener('hashchange',follow)
const modal=$('dialog'),inside=$('#inside')
function present(content){
 release()
 inside.classList.remove('vertical')
 inside.innerHTML=content
 modal.showModal()
 modal.scrollTop=0
 $('.close').focus({preventScroll:true})
}
$('.close').onclick=()=>modal.close()
modal.onclick=e=>{
 const r=modal.getBoundingClientRect()
 if(e.target===modal&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))modal.close()
}
let clipURL
function release(){
 if(clipURL){URL.revokeObjectURL(clipURL);clipURL=null}
 const v=inside.querySelector('video')
 if(v)v.pause()
}
modal.onclose=()=>{if(!modal.open){release();inside.replaceChildren()}}
const video=(file,poster,label)=>'<div class="clipFrame"><video aria-label="'+label+'" data-media="media/'+file+'.mp4" poster="media/'+poster+'.jpg" muted playsinline controls preload="none"></video><button class="audioSwitch"></button></div>'
function chapters(times,trace){
 const v=$('dialog video'),buttons=all('.chapters button')
 let pending=0
 const source=v.dataset.media
 soundSwitch(v,$('dialog .audioSwitch'))
 v.onloadedmetadata=()=>{if(pending)v.currentTime=pending}
 v.onerror=()=>{
   if(!v.isConnected)return
   const a=document.createElement('a')
   a.href=source;a.textContent='Open video in a new tab';a.className='btn plain';a.target='_blank'
   v.parentNode.replaceWith(a)
 }
 v.muted=true
 // Load chapter-based films only on demand. A Blob URL also supports local hosts without byte ranges.
 function play(src){
  if(!v.isConnected)return
  v.src=src
  v.play().catch(()=>{})
 }
 if(times.length>1){
  fetch(source).then(response=>{
   if(!response.ok)throw Error('Unavailable clip')
   return response.blob()
  }).then(blob=>{
   if(v.isConnected)play(clipURL=URL.createObjectURL(blob))
  }).catch(()=>play(source))
 }else play(source)
 function mark(){
 if(!v.isConnected)return
 let i=times.findLastIndex(t=>v.currentTime>=t[0])
 buttons.forEach((b,j)=>b.setAttribute('aria-pressed',j===i))
 if(trace)trace(times[i])
 }
 buttons.forEach((b,i)=>b.onclick=()=>{pending=times[i][0];if(v.readyState){v.currentTime=pending;v.play().catch(()=>{});mark()}})
 v.ontimeupdate=mark
 mark()
}
const tabs=ts=>'<div class="chapters" role="group" aria-label="Jump to scene">'+ts.map(t=>'<button>'+t[1]+'</button>').join('')+'</div>'
const shots=[[0,'Clone Amy','Comedy direction','clone-amy'],[5.21,'Stackadoo','Game design and testing','stackadoo'],[10.71,'Mermaid Rescue','Animation direction','mermaid'],[13.21,'Wizlings','Visual storytelling','wizlings'],[16.96,'Final shot','Clone Amy · Character continuity','clone-amy']]
$('[data-reel]').onclick=()=>{
 present(video('reel','cafe','Showreel of films, Stackadoo gameplay and animations')+'<div class="story">'+tabs(shots)+'<div class="reelInfo"><div><h2 id="dialogTitle"></h2><p></p></div><button class="btn black">View project</button></div></div>')
 chapters(shots,t=>{
 $('#dialogTitle').textContent=t[1]
 $('.reelInfo p').textContent=t[2]
 $('.reelInfo button').onclick=()=>openProject(t[3])
 })
}
function openProject(id){
 if(id==='pip')return openFlow('pip')
 const p=list.find(p=>p.id===id)
 const ts=[[0,'Intro'],[3,'Meadow'],[6.1,'Maths'],[8,'Shops'],[13.6,'Reading Town'],[16.1,'Arcade'],[20.1,'Literacy']]
 const game=id==='stackadoo'
 const preview=p.clip?video(p.clip,p.pic,p.title):game?video('stackadoo','trailer','Stackadoo trailer with sound'):'<div class="casehero '+(p.learning?'sample':'')+'">'+art(p.pic)+'</div>'
 const actions=!p.links.length?'':'<div class="row actions">'+(games[id]?'<button class="btn black" data-play="'+id+'">'+icon('play')+'Play now</button>':'')+p.links.map((item,j)=>link(item,games[id]?1:j)).join('')+'</div>'
 const gallery=p.second?'<div class="chapters gallery"><button aria-pressed="true">Start screen</button><button aria-pressed="false">Gameplay</button></div>':''
 const flow=flows.find(f=>f.project===id)
 present(preview+'<div class="story">'+(game?actions+tabs(ts):gallery)+'<div class="kicker">'+p.role+'</div><h2 id="dialogTitle">'+p.title+'</h2><p>'+p.detail+'</p>'+(game?'':actions)+'<h3>My decisions</h3><p>'+p.decision+'</p>'+(flow?'<button class="under" data-map>See the workflow & case study →</button>':'')+'</div>')
 if(['clone-amy','stackadoo','robot'].includes(id)){
   const [idx,label]={'clone-amy':[2,'Try editing this scene'],'stackadoo':[0,'Try the grading test'],robot:[3,'Try the robot challenge']}[id]
   $('.story').insertAdjacentHTML('beforeend','<button class="under try-it">'+label+' ↓</button>')
   $('.try-it').onclick=()=>{
    modal.close()
    showTrial(idx)
    const target=matchMedia('(max-width:780px)').matches?lab:$('#process')
    target.scrollIntoView({behavior:'instant',block:'center'})
    lab.focus({preventScroll:true})
   }
 }
 if(p.clip){
   chapters([[0,p.title]])
   const set=p.portrait?shorts:list.filter(item=>item.clip&&!item.portrait)
   const next=set[(set.indexOf(p)+1)%set.length]
   if(p.portrait)inside.classList.add('vertical')
   $('.story').insertAdjacentHTML('beforeend','<button class="under following">Next · '+next.title+' →</button>')
   $('.following').onclick=()=>openProject(next.id)
 }
 if(game)chapters(ts)
 if(flow)$('[data-map]').onclick=()=>openFlow(flow.id)
 if(p.second)all('.gallery button').forEach((btn,i)=>btn.onclick=()=>{
   $('.sample img').src='media/'+(i?p.second:p.pic)
   all('.gallery button').forEach((b,j)=>b.setAttribute('aria-pressed',i===j))
 })
}
const menu=$('.toggle')
function toggle(state){
 menu.setAttribute('aria-expanded',state)
 $('#nav').classList.toggle('open',state)
}
menu.onclick=()=>toggle(menu.getAttribute('aria-expanded')!=='true')
document.addEventListener('click',e=>{if(!menu.contains(e.target))toggle(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#nav').classList.contains('open')){toggle(false);menu.focus()}})
$('#copy').onclick=async function(){
 try{await navigator.clipboard.writeText($('.address').textContent);this.textContent='Email copied'}
 catch{const r=document.createRange();r.selectNodeContents($('.address'));window.getSelection().removeAllRanges();window.getSelection().addRange(r);this.textContent='Email selected'}
 setTimeout(()=>this.textContent='Copy email',2500)
}
