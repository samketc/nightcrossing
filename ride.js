const stops=['Bellweather','Reed Lake','The Pines','Signal Hill','Saltwater','First Light']
const cards=[
  'Grandad left me a matchbox with holes punched in the lid. Every eleven seconds, a white light shines through.',
  'I set the box on the windowsill. A thin white road appeared across the lake, all the way to the reeds.',
  'Between flashes I can hear something turning in the box. Grandad used to oil it on Sundays, after he’d wound the clocks.',
  'The conductor lent me her binoculars. Out on the headland stands a dark tower. I know those crooked green shutters.',
  'Three fishing boats are keeping pace with the train. Each time the box lights up, they edge a little closer to shore.',
  'I slid the matchbox into the empty brass cradle at the top of Grandad’s lighthouse. Eleven seconds later, the boats came home.'
]
const $=selector=>document.querySelector(selector)
const nav=$('nav'), dialog=$('dialog'), play=$('#play')
let current=0, time=0, last=0, running=!matchMedia('(prefers-reduced-motion: reduce)').matches
const buttons=stops.map((name,i)=>{
  const b=document.createElement('button')
  b.textContent=name
  b.onclick=()=>select(i)
  nav.append(b)
  return b
})
function select(i){
  current=i
  time=0
  buttons.forEach((b,k)=>{
    if(i===k)b.setAttribute('aria-current','step')
    else b.removeAttribute('aria-current')
  })
  nav.dataset.name=stops[i]
  $('#count').textContent='Stop 0'+(i+1)+' / 06'
  paint(i,time)
}
function show(i){
  if(i!==current)select(i)
  buttons[i].classList.add('seen')
  $('#number').textContent='Postcard 0'+(i+1)+' / 06'
  $('#station').textContent=stops[i]
  $('p').textContent=cards[i]
  $('#prev').disabled=i===0
  $('#next').textContent=i===5?'Finish ride':'Next card →'
  if(!dialog.open)dialog.showModal()
  else $('#station').focus()
}
$('#read').onclick=()=>show(current)
$('#prev').onclick=()=>show(current-1)
$('#next').onclick=()=>{
  if(current<5)show(current+1)
  else {select(5);dialog.close()}
}
function label(){play.textContent=running?'Ⅱ Pause':'▶ Play'}
play.onclick=()=>{running=!running;label()}
function frame(now){
  if(now-last>=32){
    if(running&&!dialog.open){
      time+=Math.min((now-last)/1000,.1)
      if(time>=22&&current<5)select(current+1)
      paint(current,time)
    }
    last=now
  }
  requestAnimationFrame(frame)
}
onresize=()=>{resize();paint(current,time)}
resize();select(0);label();requestAnimationFrame(frame)
