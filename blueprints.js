// These illustrated walkthroughs are self-contained. They never query production systems.
const systems=[
 {name:'Agent Hub & Second Brain',key:'hub',study:'hub',title:'One place for decisions',timing:'Daily at 8:30 am ET · Monthly review',
  facts:[['Routing','One message per decision'],['Knowledge base','Notion → GitHub → Mac'],['Team review','Monthly']],
  nodes:[
   ['Capture','Notion + Mail + X','Ideas and reminders','I funnel reminders into Notion and check for an existing entry before adding another. Saved posts get a summary and a tag so I can decide which ideas to keep.'],
   ['Backup','GitHub + Mac','Weekday sync','I mirror the notes to GitHub and sync a local Markdown copy to my Mac on weekdays. That gives me a portable record I can use across tools.'],
   ['Triage','Organizer hub','Group related work','I group reports by the decision they need. A bug report, a proposed fix and a release question can all belong to the same conversation.'],
   ['Amy approves','My decision','Keep, change or retire','I review anything that would be sent or deleted. Each month I decide whether to keep, narrow, combine or retire a role.'],
   ['Output','Daily briefing','One inbox','At 8:30 am I can review outstanding decisions in one place. Each reminder retains its source so I can check the original request.']
  ]},
 {name:'B2B Lead Engine',key:'leads',study:'leads',title:'From public filings to follow-up',timing:'Weekday mornings · Evening backups',
  facts:[['Master list','About 1,100 companies'],['Outreach logged','320+ emailed'],['Size filter','30+ staff or $5M+ revenue']],
  nodes:[
   ['Research','Public filings','Business changes','I screen public notices for closures, bankruptcy filings and changes in ownership. The size threshold keeps the search focused on companies that fit the brief.'],
   ['Deduplication','Master list','Match records','I compare each candidate with the shared GitHub list. I check ambiguous matches before merging and use an evening backup to flag an unexpected drop in records.'],
   ['Enrichment','Contacts & fit','Find decision-makers','Research identifies relevant decision-makers, attorneys and trustees. I check that a contact actually represents the business before preparing an introduction.'],
   ['Amy approves','Outreach review','Fit, tone and timing','I set the qualification rules and review the proposed message. For freelance briefs, I also set a minimum rate and decide whether to bid.'],
   ['Output','Follow-ups','Outreach history','The weekday dashboard brings together leads, previous emails and upcoming follow-ups. I can see who has already heard from us.']
  ]},
 {name:'QA & Release Loop',key:'qa',study:'pip',title:'Would you ship this fix?',timing:'Stackadoo · Web and Android',
  facts:[['Initial test','17 findings, 5 pull requests'],['Live retest','80 of 80 correct answers accepted'],['Test device','Galaxy S24 Ultra']],
  nodes:[
   ['Read-only QA','Two perspectives','Child and teacher','I asked a test agent to explore as a seven-year-old, then check the grading as a teacher. It found a correct answer, 8 × 8 = 64, marked wrong.'],
   ['Development','Targeted fixes','Prioritize grading','I put incorrect grading ahead of cosmetic issues. I separated the fixes into reviewable changes and sent them back for another test.'],
   ['Amy approves','Release review','Retest before launch','The first fix still rejected 15 ÷ 3 = 5. I held the release for another correction and kept simulated runs separate from feedback from real children.'],
   ['Verified output','80 of 80 accepted','Live game retest','The live game accepted all 80 correct answers in the final check. That result covers the test set, so I still check the experience on a real phone.']
  ]},
 {name:'Video & Channel Ops',key:'video',study:'comedy',title:'From a script to two screen sizes',timing:'Weekly episodes · Daily channel work',
  facts:[['Clone Amy','11 episodes and an 8:04 film'],['Wizlings','17 finished episodes'],['Delivery','16:9 and 9:16']],
  nodes:[
   ['Story','Opening shot','Character sheets','I choose the moment that draws someone into the story. Then I set face and wardrobe references so the characters stay recognizable across cuts.'],
   ['Production','Video & voice','Alternate takes','I compare each performance against the preceding shot. For Clone Amy, I look at who is speaking and whether the reaction arrives in time for the joke.'],
   ['Editing','Two formats','Color, sound, captions','I check the landscape and vertical edits separately. A reaction can disappear in a narrow crop, and captions can cover the very expression I want viewers to see.'],
   ['Amy approves','Private review','Audience and tone','I hold drafts in a private folder until I approve them. I review pacing, check each children’s story for age suitability and keep the channels separate.'],
   ['Output','Channel releases','Posts and schedules','I match the approved edit with its captions and release schedule. Emergent Content carries the comedy, and Ami Studios TV carries the animation.']
  ]},
 {name:'Ops, Finance & Voice AI',key:'ops',study:'accounts',title:'What I let an assistant handle',timing:'Weekday checks · Monthly accounts',
  facts:[['Inbox cleanup','1,070 old alert threads cleared'],['Bookkeeping','3 sets of records'],['Payment access','None']],
  nodes:[
   ['Mail','Weekday scan','Receipts and flags','I separate receipts, promotions and messages that need a response. A cleanup pass identified old alert threads for review before deletion.'],
   ['Finance','Books & rentals','Monthly statements','I keep business and personal records separate. The workflow labels transactions for review and tracks rental statements and due dates.'],
   ['Voice AI','Receptionists','Calls and chat','I built voice and chat demonstrations for eight small-business sectors. They collect the caller’s request and route the inquiry for follow-up.'],
   ['Amy sets limits','Approval rules','No automatic payments','I require a preview before inbox deletions. The bookkeeping assistant can label and summarize records, but it has no permission to move money.'],
   ['Output','Review queue','Follow-up and filing','I have separate places to check flagged messages, review records with the accountant and follow up with callers. Each task has a clear next action.']
  ]}
]
function blueprint(){
 return '<section class="blueprint" aria-label="Interactive workflow blueprints"><div class="bp-tabs" role="tablist" aria-label="Choose a workflow system">'+systems.map((s,i)=>'<button id="bt'+i+'" role="tab" aria-controls="bp-panel"><small>0'+(i+1)+'</small> '+s.name+'</button>').join('')+'</div><div role="tabpanel" id="bp-panel"></div></section>'
}
function mountBlueprint(initial=0){
 const box=$('.blueprint'),panel=$('#bp-panel'),tabs=all('.bp-tabs button')
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 let which=initial,chosen=0,paused=false
 function show(i,pick){
  which=i
  const sys=systems[i],nodes=sys.nodes,n=nodes.length
  chosen=pick??(box.clientWidth<780?0:n-2)
  const branch=i===0||i===4
  const width=branch?202:n===5?174:202
  const pos=nodes.map((_,j)=>branch&&j<2?[8,15+j*113,93]:[8+(branch?j-1:j)*(964-width)/(n-1-(branch?1:0)),68,100])
  const paths=pos.slice(0,-1).map(([x,y,h],j)=>{
   const [b,c,k]=pos[branch&&j<2?2:j+1],a=x+width,d=y+h/2,e=c+k/2,m=(a+b)/2
   const path='M'+a+' '+d+' C'+m+' '+d+' '+m+' '+e+' '+b+' '+e
   const color=b===pos[n-1][0]?'#37c492':b===pos[n-2][0]?'#f2b84b':'#ff8158'
   return '<g style="color:'+color+'"><path d="'+path+'" stroke="currentColor" fill="none" stroke-width="1.8" class="bp-wire"/>'+(!reduced.matches?'<circle r="3.2" fill="currentColor" class="signal"><animateMotion dur="2.5s" begin="-'+j*.62+'s" repeatCount="indefinite" path="'+path+'"/></circle>':'')+'</g>'
  }).join('')
  const blocks=nodes.map(([role,name,note],j)=>{
   const [x,y,h]=pos[j],mid=width/2
   return '<g class="bp-node '+(j===n-2?'human':j===n-1?'result':'')+'" role="button" tabindex="0" aria-label="'+role+' · '+name+'" transform="translate('+x+' '+y+')"><rect width="'+width+'" height="'+h+'" rx="13"/><text x="'+mid+'" y="24" class="bp-role">'+role.toUpperCase()+'</text><text x="'+mid+'" y="51" class="bp-name">'+name+'</text><text x="'+mid+'" y="75">'+note+'</text></g>'
  }).join('')
  tabs.forEach((t,j)=>{t.tabIndex=i===j?0:-1;t.setAttribute('aria-selected',i===j)})
  const strip=tabs[i].parentNode
  strip.scrollLeft=tabs[i].offsetLeft-(strip.clientWidth-tabs[i].offsetWidth)/2
  panel.setAttribute('aria-labelledby',tabs[i].id)
  panel.innerHTML='<div class="bp-heading"><div><h3>'+sys.title+'</h3><p>'+sys.timing+'</p></div><div class="bp-tools"><span>Select a stage to explore</span><button class="bp-pause" '+(reduced.matches?'hidden':'')+'></button></div></div><div class="bp-window"><svg viewBox="0 0 980 236" role="group" aria-label="Select any stage to inspect it">'+paths+blocks+'</svg></div><div class="bp-info"><div><div class="bp-detail" aria-live="polite"></div><div class="bp-actions"><button class="bp-next">Next stage</button><button class="bp-case">Read case study</button></div></div><dl>'+sys.facts.map(([l,val])=>'<div><dt>'+l+'</dt><dd>'+val+'</dd></div>').join('')+'</dl></div>'
  const buttons=all('.bp-node'),win=$('.bp-window'),svg=win.querySelector('svg')
  function inspect(j){
   chosen=j
   const [role,title,,desc]=nodes[j]
   buttons.forEach((b,k)=>b.setAttribute('aria-pressed',j===k))
   const color=j===n-1?'#62dfb6':j===n-2?'#f2b84b':'#ff956f'
   $('.bp-detail').innerHTML='<div><b style="color:'+color+'">'+role+'</b> &nbsp; · &nbsp; Stage '+(j+1)+' of '+n+'</div><h4>'+title+'</h4><p>'+desc+'</p>'
   $('.bp-next').textContent=j===n-1?'First stage':'Next stage'
   win.scrollLeft=(pos[j][0]+width/2)*svg.clientWidth/980-win.clientWidth/2
  }
  function toggle(){
   const stop=paused||reduced.matches
   if(stop)svg.pauseAnimations();else svg.unpauseAnimations()
   box.classList.toggle('still',stop)
   $('.bp-pause').textContent=stop?'Play motion':'Pause motion'
  }
  $('.bp-pause').onclick=()=>{paused=!paused;toggle()}
  buttons.forEach((b,j)=>{
   b.onclick=()=>inspect(j)
   b.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();inspect(j)}}
  })
  $('.bp-next').onclick=()=>inspect((chosen+1)%n)
  $('.bp-case').onclick=()=>openFlow(sys.study)
  inspect(chosen);toggle()
 }
 tabs.forEach((b,i)=>{
  b.onclick=()=>show(i)
  b.onkeydown=e=>{
   const key=e.key
   if(!['ArrowLeft','ArrowRight','Home','End'].includes(key))return
   e.preventDefault()
   const next=key==='Home'?0:key==='End'?tabs.length-1:(i+(key==='ArrowLeft'?-1:1)+tabs.length)%tabs.length
   tabs[next].focus({preventScroll:true});show(next)
  }
 })
 show(initial)
 const onPref=()=>show(which,chosen)
 const adjust=new ResizeObserver(()=>{
  const el=box.querySelector('.bp-node[aria-pressed=true]'),win=box.querySelector('.bp-window')
  if(!el||!win)return
  const r=el.getBoundingClientRect()
  win.scrollLeft+=r.left+r.width/2-win.getBoundingClientRect().left-win.clientWidth/2
 })
 adjust.observe(box)
 reduced.addEventListener('change',onPref)
 box.cleanup=()=>{adjust.disconnect();reduced.removeEventListener('change',onPref)}
}
