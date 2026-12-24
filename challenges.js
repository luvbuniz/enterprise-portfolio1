// Simulations use local examples only. Historical outcomes are called out separately.
const challenges=[
 ['Catch a grading bug before release','Stackadoo','pip',grading],
 ['Reconcile two agents’ lead lists','Sales research','leads',matching],
 ['Cut between two versions of Amy','Clone Amy','comedy',continuity],
 ['Test a robot on two courses','Robot Mission Lab','robot',robotics]
]
const lab=document.querySelector('.demo')
const menuItems=document.querySelector('.choices')
menuItems.innerHTML=challenges.map(([label],i)=>'<button aria-controls="challenge"><span><small>0'+(i+1)+'</small>'+label+'</span>'+icon('plus')+'</button>').join('')
const imgPanel=(img,label)=>'<div class="labPhoto"><img src="media/'+img+'.jpg" alt=""><span>'+label+'</span></div>'
function exercise(title,brief,content,labels,explain,heading){
 lab.innerHTML=(heading||'')+'<div class="demoText"><div class="kicker">'+lab.dataset.name+' &nbsp; / &nbsp; Simulation</div><h3>'+title+'</h3><p>'+brief+'</p><div class="trialData">'+content+'</div><div class="actionsLab" role="group" aria-label="'+title+'">'+labels.map(x=>'<button aria-pressed="false">'+x+'</button>').join('')+'</div><div class="resultLab" role="status" aria-live="polite"></div><div class="labLinks"><button class="under" data-proof></button><button data-reset>Reset ↺</button></div></div>'
 const result=lab.querySelector('.resultLab')
 const buttons=[...lab.querySelectorAll('.actionsLab button')]
 buttons.forEach((btn,i)=>btn.onclick=()=>{
  buttons.forEach((b,j)=>b.setAttribute('aria-pressed',j===i))
  const [label,body,success]=explain(i)
  result.classList.toggle('pass',!!success)
  result.innerHTML='<b>'+label+'</b><p>'+body+'</p>'
 })
}
function grading(){
 const tests=[['7 + 6','13'],['14 − 9','5'],['8 × 8','64'],['15 ÷ 3','5']]
 const rows=tests.map(([q,a])=>'<div><span>'+q+' = '+a+'</span><b>Untested</b></div>').join('')
 exercise('Would you ship this fix?','My AI playtester entered 64 for 8 × 8. The game said “Oops”. My coding agent patched it. Choose what the QA agent should test next.',
  '<div class="testGrid">'+rows+'</div>',
  ['Retest 8 × 8','Test all operations','Verify second fix'],i=>{
   const cells=[...lab.querySelectorAll('.testGrid b')]
   cells.forEach((cell,j)=>{
    const state=i===0&&j!==2?'Untested':i===1&&j===3?'Rejected':'Accepted'
    cell.textContent=state
    cell.className=state==='Accepted'?'pass':state==='Rejected'?'fail':''
   })
   if(i===0)return ['1 of 4 checked · Keep testing','The original example passes. We still don’t know how the game grades other types of questions. Try all four operations.']
   if(i===1){
    lab.querySelector('[data-fix]').disabled=false
    return ['3 of 4 accepted · Hold the release','15 ÷ 3 really is 5. My QA agent caught a second grading error. I sent it back for another fix before checking the live game.']
   }
   return ['4 of 4 accepted · Sample passed','The same four checks now pass. I went further on the live game and verified that it accepted all 80 correct answers in the final test.',true]
  },imgPanel('city','Release review'))
 const fix=lab.querySelectorAll('.actionsLab button')[2]
 fix.dataset.fix='yes'
 fix.disabled=true
}
function matching(){
 const rows=[
  ['A','North Star','northstar.example'],
  ['B','North Star LLC','northstar.example'],
  ['C','North Star','northstar.co.example']
 ]
 exercise('Which leads belong together?','Two agents found these leads. One company uses two names. An unrelated firm shares its name. Try a rule before outreach.',
 '<div class="matches">'+rows.map(([id,n,d])=>'<div><b>'+id+'</b><span>'+n+'<small>'+d+'</small></span><em>—</em></div>').join('')+'</div>',
 ['Exact record','Company name','Website domain'],i=>{
   const groups=new Map()
   rows.forEach(([id,n,d],j)=>{
    const key=[n+'|'+d,n,d][i]
    if(!groups.has(key))groups.set(key,[])
    groups.get(key).push(id)
    lab.querySelectorAll('.matches em')[j].textContent='Group '+([...groups.keys()].indexOf(key)+1)
   })
   const pairs=[...groups.values()].map(arr=>arr.join(' + ')).join('  /  ')
   return [pairs,[
    'All three records survive. A and B use the same site, so two researchers could contact the same business.',
    'A and C are grouped together because their names match. That hides a separate company while leaving the duplicate in B.',
    'A and B are likely duplicates. C stays separate. I’d check ownership and prior contact in the master list before merging. Related companies sometimes share a domain.'
   ][i],i===2]
 })
}
function continuity(){
 const cuts=[
  ['cafe','White jacket, café','Similar wardrobe, different scene','The white jacket echoes the colour of the first outfit. The change of location is clear, but the cut could suggest we’re following the same woman.'],
  ['sunset','Green dress, sunset','Two characters in one cut','The wardrobe and light change together. I’d use that contrast to separate the two Amys, then check the faces and timing in motion.'],
  ['phone','White top, phone','A longer hold on the speaker','Staying on the phone gives the line room to land. It delays the reveal of who’s listening.']
 ]
 const player='<video class="cutPlayer" aria-label="Two shots from Clone Amy" poster="media/phone.jpg" playsinline muted preload="none"></video>'
 exercise('Who’s on the other end?','Amy sends her double on a date. Choose a cut below and watch it play. Can you tell the two women apart without dialogue?',
 player,['Cut to café','Cut to sunset','Hold the shot'],i=>{
  const [name,alt,tag,body]=cuts[i]
  const v=lab.querySelector('video')
  v.controls=true
  v.src='media/'+['cut1','cut10','hold'][i]+'.mp4'
  v.setAttribute('aria-label','Clone Amy · '+alt)
  v.play().catch(()=>{})
  return [tag,body,i===1]
 })
}
function robotics(){
 const tracks=[3,5]
 const track=n=>'<div class="lane">'+Array.from({length:6},(_,i)=>'<span class="'+(i===n?'wall':i===n-1?'goal':'')+'">'+(i===n?'Wall':i===n-1?'Stop':'')+'</span>').join('')+'<b aria-hidden="true"></b></div>'
 exercise('Can one rule work on both tracks?','The robot must stop one square before the wall. The wall is farther away on the second track. Try a rule on both.',
 '<div class="trackPair">'+tracks.map(track).join('')+'</div>',
 ['Move 2','Move 4','Sense the wall'],i=>{
   const success=tracks.map((n,j)=>{
    const lane=lab.querySelectorAll('.lane')[j]
    const dist=[2,4,n-1][i]
    lane.style.setProperty('--steps',Math.min(n,dist))
    lane.setAttribute('aria-label','Track '+(j+1)+', '+(dist===n-1?'on target':dist>=n?'hit wall':'stopped early'))
    lane.className='lane '+(dist===n-1?'onTarget':'offTarget')
    return dist===n-1
   })
   return [success.filter(Boolean).length+' of 2 deliveries on target',[
    'Two moves work on the short course. On the second course, the robot stops two squares early. What information is the rule missing?',
    'Four moves reach the second target but hit the first wall. Changing a number has moved the failure to a different course.',
    'Before each move, check the next square. If it’s a wall, stop. A second course shows whether a learner understands the sensor or has memorised the distance.'
   ][i],i===2]
  },imgPanel('robot','Sensor logic'))
}
function showTrial(i,move=false){
 const [,name,id,build]=challenges[i]
 const tabs=[...menuItems.querySelectorAll('button')]
 tabs.forEach((b,j)=>b.setAttribute('aria-pressed',j===i))
 lab.dataset.name=name
 build()
 const proof=lab.querySelector('[data-proof]')
 proof.textContent=(id==='robot'?'Explore the course':'See my full case study')+' →'
 proof.onclick=()=>id==='robot'?openProject(id):openFlow(id)
 lab.querySelector('[data-reset]').onclick=()=>{showTrial(i);lab.querySelector('.actionsLab button').focus({preventScroll:true})}
 if(move&&matchMedia('(max-width:780px)').matches){
  lab.focus({preventScroll:true})
  lab.scrollIntoView({block:'start'})
 }
}
menuItems.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>showTrial(i,true))
showTrial(0)
