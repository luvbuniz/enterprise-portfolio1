const androidStore='https://play.google.com/store/apps/details?id=com.stackadoo.twa'
const games={stackadoo:['Stackadoo','https://stackadoo.com/game/?start=1'],pets:['Stackapets','https://stackapets.com/']}
function shipped(){
 function tile(id,pic,name,action,url){
  const attrs=url?'a target="_blank" rel="noopener" href="'+url+'"':'button data-play="'+id+'"'
  return '<'+attrs+' class="release '+id+'">'+art(pic)+(id==='pets'?'<strong>New</strong>':'')+'<span class="release-caption"><b>'+name+'</b><span>'+(!url?icon('play'):'')+action+'</span></span></'+(url?'a':'button')+'>'
 }
 return '<section id="shipped" class="shipped wrap" aria-labelledby="shippedTitle"><h2 id="shippedTitle">Shipped</h2><div class="releases">'+tile('stackadoo','art','Stackadoo','Play now')+tile('pets','pets','Stackapets','Play now')+tile('cartoons','dragon','Wizlings','Watch on YouTube','https://www.youtube.com/watch?v=vBixRPhn4Ww')+tile('android','city','Stackadoo for Android','Get on Google Play',androidStore)+'</div></section>'
}
function launchGame(id){
 const [name,url]=games[id]
 present('<div class="game-screen '+id+'"><div class="gamebar"><h2 id="dialogTitle">'+name+'</h2><a href="'+url+'" target="_blank" rel="noopener">Open in a new tab</a></div><p>Turn your phone sideways to play.</p><iframe title="Play '+name+'" src="'+url+'" allow="fullscreen; autoplay; gamepad" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe></div>')
}
function shareSection(hash,caption='Copy link'){
 return '<button class="share" data-share="'+hash+'" aria-label="Copy link to '+caption+'"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M10 14a5 5 0 0 0 7 0l4-4a5 5 0 0 0-7-7l-2 2M14 10a5 5 0 0 0-7 0l-4 4a5 5 0 0 0 7 7l2-2"/></svg><span>Copy link</span></button>'
}
document.addEventListener('click',async e=>{
 const play=e.target.closest('[data-play]'),share=e.target.closest('[data-share]')
 if(play){launchGame(play.dataset.play);return}
 if(!share)return
 const url=new URL(location.href)
 url.hash=share.dataset.share
 try{
  await navigator.clipboard.writeText(url.href)
  share.querySelector('span').textContent='Copied'
  setTimeout(()=>share.querySelector('span').textContent='Copy link',1800)
 }catch{
  const field=document.createElement('input')
  field.type='text';field.readOnly=true;field.value=url.href
  field.setAttribute('aria-label','Section URL')
  share.after(field);field.select();field.onblur=()=>field.remove()
 }
})
function soundSwitch(video,control,action){
 function sync(){
  const off=video.muted||video.volume===0
  control.innerHTML='<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9h4l5-4v14l-5-4H3Z"/><path d="'+(off?'m16 10 5 5m-5 0 5-5':'M16 8q4 4 0 8m3-11q7 7 0 14')+'"/></svg><span>'+(off?'Unmute':'Mute')+'</span>'
 }
 control.onclick=()=>{
  const turnOn=video.muted||!video.volume
  if(!video.volume)video.volume=1
  video.muted=!turnOn
  if(turnOn&&video.ended)video.currentTime=0
  if(action)action(turnOn)
  else if(turnOn)video.play().catch(()=>{})
  sync()
 }
 video.onvolumechange=sync
 sync()
}
