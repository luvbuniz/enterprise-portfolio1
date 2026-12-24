/* Amy Sullivan · Studio interactions */
(function(){
  var doc=document.documentElement;
  var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var finePointer=window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var $=function(s,r){return (r||document).querySelector(s)};
  var $$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};

  /* nav: scrolled state, progress bar, mobile menu */
  var nav=$('#nav'), bar=$('.progress span');
  function onScroll(){
    var y=window.scrollY, h=doc.scrollHeight-innerHeight;
    nav.classList.toggle('scrolled',y>20);
    if(bar) bar.style.setProperty('--p',h>0?(y/h).toFixed(4):0);
  }
  addEventListener('scroll',onScroll,{passive:true}); onScroll();
  var tog=$('.nav-toggle'), links=$('#nav-links');
  tog.addEventListener('click',function(){
    var open=tog.getAttribute('aria-expanded')!=='true';
    tog.setAttribute('aria-expanded',open); links.classList.toggle('open',open);
  });
  $$('#nav-links a').forEach(function(a){a.addEventListener('click',function(){tog.setAttribute('aria-expanded','false');links.classList.remove('open')})});

  /* cursor spotlight */
  if(finePointer&&!reduce){
    addEventListener('pointermove',function(e){
      doc.style.setProperty('--mx',e.clientX+'px'); doc.style.setProperty('--my',e.clientY+'px');
    },{passive:true});
  }

  /* reveal on scroll */
  var rev=$$('[data-reveal]');
  if('IntersectionObserver' in window&&!reduce){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px',threshold:.08});
    rev.forEach(function(el,i){el.style.transitionDelay=((i%4)*70)+'ms';io.observe(el)});
  } else rev.forEach(function(el){el.classList.add('in')});

  /* count-up */
  var counts=$$('[data-count]');
  function countUp(el){
    var to=+el.dataset.count, suf=el.dataset.suffix||'', t0=null, dur=1400;
    if(reduce){el.textContent=to+suf;return}
    function f(t){if(!t0)t0=t;var k=Math.min(1,(t-t0)/dur);k=1-Math.pow(1-k,3);el.textContent=Math.round(to*k)+suf;if(k<1)requestAnimationFrame(f)}
    requestAnimationFrame(f);
  }
  if('IntersectionObserver' in window){
    var cio=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){countUp(e.target);cio.unobserve(e.target)}})},{threshold:.6});
    counts.forEach(function(el){el.textContent='0'+(el.dataset.suffix||'');cio.observe(el)});
  }

  /* headline rotator */
  var words=$$('.rot-word'), wi=0;
  if(words.length>1&&!reduce){
    setInterval(function(){
      var cur=words[wi]; wi=(wi+1)%words.length; var nx=words[wi];
      cur.classList.remove('is-on'); cur.classList.add('is-out');
      nx.classList.remove('is-out'); nx.classList.add('is-on');
      setTimeout(function(){cur.classList.remove('is-out')},650);
    },2300);
  }

  /* magnetic buttons + tilt cards */
  if(finePointer&&!reduce){
    $$('.magnetic').forEach(function(b){
      b.addEventListener('pointermove',function(e){var r=b.getBoundingClientRect();b.style.transform='translate('+((e.clientX-r.left-r.width/2)*.18)+'px,'+((e.clientY-r.top-r.height/2)*.28)+'px)'});
      b.addEventListener('pointerleave',function(){b.style.transform=''});
    });
    $$('.tilt').forEach(function(c){
      c.addEventListener('pointermove',function(e){var r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.classList.add('tilting');c.style.transform='perspective(900px) rotateX('+(-y*6)+'deg) rotateY('+(x*8)+'deg) translateY(-3px)'});
      c.addEventListener('pointerleave',function(){c.classList.remove('tilting');c.style.transform=''});
    });
  }

  /* YouTube helpers */
  function ytSrc(id){return 'https://www.youtube-nocookie.com/embed/'+id+'?autoplay=1&rel=0&modestbranding=1&playsinline=1'}
  function iframe(id,title){var f=document.createElement('iframe');f.src=ytSrc(id);f.title=title||'YouTube video';f.allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';f.allowFullscreen=true;f.referrerPolicy='strict-origin-when-cross-origin';return f}

  /* video modal */
  var modal=$('#modal'), frame=$('#modal-frame'), box=$('.modal-box'), lastFocus=null;
  function openModal(id,title,vertical){
    lastFocus=document.activeElement; frame.innerHTML=''; frame.appendChild(iframe(id,title));
    box.classList.toggle('vertical',!!vertical); modal.hidden=false; document.body.style.overflow='hidden'; $('.modal-x').focus();
  }
  function closeModal(){modal.hidden=true;frame.innerHTML='';document.body.style.overflow='';if(lastFocus)lastFocus.focus()}
  $('.modal-x').addEventListener('click',closeModal);
  modal.addEventListener('click',function(e){if(e.target===modal)closeModal()});
  addEventListener('keydown',function(e){if(e.key==='Escape'&&!modal.hidden)closeModal()});
  $$('a.yt[data-id]').forEach(function(a){
    a.setAttribute('role','button');
    var t=a.querySelector('.yt-t'); a.setAttribute('aria-label','Play: '+(t?t.textContent.trim():'video'));
    a.addEventListener('click',function(e){
      if(e.metaKey||e.ctrlKey||e.shiftKey)return;
      e.preventDefault(); openModal(a.dataset.id,a.getAttribute('aria-label'),a.classList.contains('short'));
    });
  });

  /* channel tabs */
  var tabs=$$('.tabs .tab');
  function selectTab(t){
    tabs.forEach(function(x){var on=x===t;x.classList.toggle('is-on',on);x.setAttribute('aria-selected',on);x.tabIndex=on?0:-1;var p=$('#'+x.getAttribute('aria-controls'));p.hidden=!on;p.classList.toggle('is-on',on)});
  }
  tabs.forEach(function(t,i){
    t.addEventListener('click',function(){selectTab(t)});
    t.addEventListener('keydown',function(e){var d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(d){var n=tabs[(i+d+tabs.length)%tabs.length];n.focus();selectTab(n)}});
  });

  /* TV channel switcher */
  var CH=[
    {label:'CH 1 · Ami Studios TV',id:'b8hjEADuOR8',title:'Wizlings Episode 1: Scooter\'s Secret'},
    {label:'CH 2 · Clone Amy',id:'zQFe5K5DVlo',title:'Clone Amy: Official Trailer'},
    {label:'CH 3 · Flavorific',id:'bhblc2-KkQg',title:'Flavorific: Christmas Mug Cake'},
    {label:'CH 4 · Stackadoo',video:'assets/studio/stackadoo-loop.mp4',poster:'assets/studio/stackadoo-poster.webp',title:'Stackadoo trailer'}
  ];
  var stage=$('#tv-stage'), label=$('#tv-label'), cv=$('#tv-static'), chBtns=$$('.tv-ch'), ctx=cv&&cv.getContext('2d'), staticRaf=null;
  function noise(ms){
    if(!ctx||reduce)return;
    cv.width=160;cv.height=100;cv.classList.add('on');
    var img=ctx.createImageData(160,100),end=performance.now()+ms;
    (function draw(){
      var d=img.data;for(var i=0;i<d.length;i+=4){var v=Math.random()*255|0;d[i]=d[i+1]=d[i+2]=v;d[i+3]=255}
      ctx.putImageData(img,0,0);
      if(performance.now()<end)staticRaf=requestAnimationFrame(draw);else cv.classList.remove('on');
    })();
  }
  function showCh(n,play){
    var c=CH[n]; stage.innerHTML=''; label.textContent=c.label;
    if(c.video){
      var v=document.createElement('video');v.src=c.video;v.poster=c.poster;v.muted=true;v.loop=true;v.playsInline=true;v.setAttribute('playsinline','');v.setAttribute('aria-label',c.title);
      stage.appendChild(v); if(!reduce){var pr=v.play();if(pr&&pr.catch)pr.catch(function(){})}
    } else if(play){
      stage.appendChild(iframe(c.id,c.title));
    } else {
      var b=document.createElement('button');b.className='tv-poster';b.setAttribute('aria-label','Play '+c.title);
      b.innerHTML='<img src="https://img.youtube.com/vi/'+c.id+'/hqdefault.jpg" alt=""><span class="yt-play" aria-hidden="true"></span>';
      b.addEventListener('click',function(){showCh(n,true)});
      stage.appendChild(b);
    }
  }
  chBtns.forEach(function(b){
    b.addEventListener('click',function(){
      var n=+b.dataset.ch;
      chBtns.forEach(function(x){var on=x===b;x.classList.toggle('is-on',on);x.setAttribute('aria-pressed',on)});
      noise(380); setTimeout(function(){showCh(n,false)},reduce?0:160);
    });
  });
  if(stage) showCh(0,false);

  /* Stackadoo video: play only while visible */
  var sv=$('.stack-video');
  if(sv&&'IntersectionObserver' in window&&!reduce){
    new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){sv.preload='auto';var p=sv.play();if(p&&p.catch)p.catch(function(){})}else sv.pause()})},{threshold:.35}).observe(sv);
  }

  /* Stackapets egg */
  var egg=$('#egg'), hint=$('#egg-hint'), pet=egg&&egg.querySelector('.pet');
  var COLORS=['#5cc8ff','#ff6fb5','#3ee6b0','#ffd23f','#ff7a3d','#b78cff','#7ee0ff'];
  var EARS=[['M58 74 L46 26 L86 58 Z','M142 74 L154 26 L114 58 Z'],['M60 70 C30 60 34 20 64 40 C74 48 78 58 78 62 Z','M140 70 C170 60 166 20 136 40 C126 48 122 58 122 62 Z'],['M66 62 C52 40 54 10 74 14 C84 18 86 44 84 58 Z','M134 62 C148 40 146 10 126 14 C116 18 114 44 116 58 Z'],['M56 80 C24 96 20 60 44 52 C56 48 66 56 70 64 Z','M144 80 C176 96 180 60 156 52 C144 48 134 56 130 64 Z']];
  var pi=0;
  if(egg){
    egg.addEventListener('click',function(){
      if(!egg.classList.contains('hatched')){egg.classList.add('hatched');hint.textContent='Tap again to remix';return}
      pi++; var c=COLORS[pi%COLORS.length], e=EARS[Math.floor(Math.random()*EARS.length)];
      pet.style.setProperty('--pc',c);
      var ears=pet.querySelectorAll('.ear'); ears[0].setAttribute('d',e[0]); ears[1].setAttribute('d',e[1]);
      pet.classList.remove('bounce'); void pet.offsetWidth; pet.classList.add('bounce');
    });
  }

  /* router: right model for the job */
  var JOBS=[
    [['Story &amp; script','Pick the story, draft the beats, rewrite for a kid\'s ear','Claude · Codex'],['Character sheets &amp; shots','Locked reference designs so every scene matches','Gemini · Veo · Grok Imagine'],['Voices &amp; captions','Character voices, captions checked word by word','ElevenLabs · Cartesia'],['Edit, two shapes','One cut for 16:9 and one for 9:16','CapCut Pro'],['Kid-safe review','Nothing scary or confusing goes out','Amy signs off',1]],
    [['Comedy script','Premise, jokes and a cold open','Grok'],['Generate the shots','Ziggy runs the video generation','Grok Imagine · Seedance'],['Cast the voices','A recurring cast with their own voices','ElevenLabs · Cartesia'],['Grade &amp; cut','Color grade and final assembly','ffmpeg · CapCut Pro'],['Final cut &amp; post','Luma drafts the X post, I approve it','Amy approves',1]],
    [['Brief the work','Riley turns a goal into a task brief','Riley · Grok'],['Build the fix','Fix briefs become pull requests','Cobble · Claude Code'],['Two-lens playtest','A 7-year-old first-timer and a picky teacher','Pip'],['Retest on devices','Exact build, real phones and tablets','Pip · Cody'],['Merge &amp; release','My call, every time','Amy decides',1]],
    [['Research &amp; long-form writing','Units, lessons and readings that build week to week','Claude'],['Brainstorm activities','Games, debates and hands-on ideas','ChatGPT'],['Decks &amp; materials','Lesson decks and handouts','Gemini · Gamma'],['Review &amp; teach','Check every lesson, then deliver it','Amy approves',1]]
  ];
  var lane=$('#lane'), jobBtns=$$('.job');
  function renderJob(n){
    var j=JOBS[n]; lane.style.setProperty('--n',j.length);
    lane.innerHTML=j.map(function(s,i){return '<li class="step'+(s[3]?' human':'')+'" style="--i:'+i+'"><b>'+s[0]+'</b><span>'+s[1]+'</span><em class="who">'+s[2]+'</em></li>'}).join('');
  }
  jobBtns.forEach(function(b){b.addEventListener('click',function(){
    jobBtns.forEach(function(x){var on=x===b;x.classList.toggle('is-on',on);x.setAttribute('aria-selected',on)}); renderJob(+b.dataset.job);
  })});
  if(lane) renderJob(0);

  /* billboard */
  $$('.bb-bg img').forEach(function(im){im.addEventListener('error',function(){var f=im.dataset.fallback;if(f&&im.src!==f)im.src=f})});
  $$('[data-play]').forEach(function(b){b.addEventListener('click',function(){openModal(b.dataset.play,b.dataset.title,false)})});

  /* rows: arrow scrolling */
  $$('.row-wrap').forEach(function(w){
    var tr=w.querySelector('.row-track'),pv=w.querySelector('.row-btn.prev'),nx=w.querySelector('.row-btn.next');
    function upd(){pv.hidden=tr.scrollLeft<8;nx.hidden=tr.scrollLeft+tr.clientWidth>=tr.scrollWidth-8}
    pv.addEventListener('click',function(){tr.scrollBy({left:-tr.clientWidth*.85,behavior:reduce?'auto':'smooth'})});
    nx.addEventListener('click',function(){tr.scrollBy({left:tr.clientWidth*.85,behavior:reduce?'auto':'smooth'})});
    tr.addEventListener('scroll',upd,{passive:true}); addEventListener('resize',upd); upd();
  });

  /* category buttons: show one kind of work at a time */
  var cats=$$('.cat'), catRows=$$('.nf-row[data-cat]');
  function pickCat(c,scroll){
    cats.forEach(function(b){var on=b.dataset.cat===c;b.classList.toggle('is-on',on);b.setAttribute('aria-pressed',on)});
    catRows.forEach(function(r){var show=c==='all'||r.dataset.cat===c;r.hidden=!show;if(show)r.classList.add('in')});
    $$('.row-wrap').forEach(function(w){var tr=w.querySelector('.row-track');tr.dispatchEvent(new Event('scroll'))});
    var on=$('.cat.is-on');if(on&&on.parentNode.scrollTo)on.parentNode.scrollTo({left:on.offsetLeft-60,behavior:reduce?'auto':'smooth'});
    if(scroll){var sec=$('#watch');if(sec)window.scrollTo({top:sec.getBoundingClientRect().top+scrollY-72,behavior:reduce?'auto':'smooth'})}
  }
  cats.forEach(function(b){b.addEventListener('click',function(){pickCat(b.dataset.cat,true)})});
  $$('[data-go]').forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();var m=$('.nav-menu.open, .nav.open');pickCat(a.dataset.go,true)})});
  /* hero reel: crossfade stills from the three shows */
  $$('.reel img').forEach(function(im){im.addEventListener('error',function(){var f=im.dataset.fallback;if(f&&im.src!==f)im.src=f})});
  var slides=$$('.reel-slide'), rl=document.querySelector('#reel-label b'), ri=0;
  if(slides.length>1&&!reduce){
    setInterval(function(){
      if(document.hidden)return;
      slides[ri].classList.remove('is-on'); ri=(ri+1)%slides.length; slides[ri].classList.add('is-on');
      if(rl) rl.textContent=slides[ri].dataset.show;
    },5000);
  }

  /* contact form: compose an email in the visitor's own mail app */
  var cf=document.getElementById('cform');
  if(cf){cf.addEventListener('submit',function(e){
    e.preventDefault();
    var n=cf.elements.name, m=cf.elements.msg, k=cf.elements.kind.value, ok=true;
    [n,m].forEach(function(el){var bad=!el.value.trim();el.classList.toggle('err',bad);if(bad&&ok){el.focus();ok=false}});
    if(!ok)return;
    var body='Hi Amy,\n\n'+m.value.trim()+'\n\n'+n.value.trim();
    location.href='mailto:amy@amysullivan.net?subject='+encodeURIComponent('Project idea: '+k)+'&body='+encodeURIComponent(body);
  })}
})();
