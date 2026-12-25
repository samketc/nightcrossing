const canvas=document.querySelector('canvas'), c=canvas.getContext('2d')
const {sin,cos,sqrt,abs,floor}=Math
const ink='#100f24', gold='#ffd78a'
let w,h,rail
function resize(){
  h=canvas.height=innerWidth<620?370:320
  w=canvas.width=Math.round(h*innerWidth/innerHeight)
  rail=floor(h*(innerHeight<710?.62:.665))
}
function rect(x,y,a,b,color){
  c.fillStyle=color
  c.fillRect(floor(x),floor(y),Math.ceil(a),Math.ceil(b))
}
function disk(x,y,r,color){
  for(let j=-r;j<=r;j++){
    const a=floor(sqrt(r*r-j*j))
    rect(x-a,y+j,2*a+1,1,color)
  }
}
function glow(x,y,r,color){
  const light=c.createRadialGradient(x,y,0,x,y,r)
  light.addColorStop(0,color); light.addColorStop(1,color.slice(0,7)+'00')
  rect(x-r,y-r,2*r,2*r,light)
}
function tree(x,y,size,color){
  rect(x-1,y-size,2,size,color)
  for(let i=1;i<size*.91;i++){
    const a=floor(i*(.13+.06*sin(i*1.1)+.03*sin(i*37)))
    rect(x-a,y-size+i,2*a+1,1,color)
  }
}
function village(x,y,n){
  const tower=(n-5)%23===0, size=tower?39:10+floor(5+5*cos(n*9))
  const roof=y-size,a=tower?6:10
  rect(x-a,roof,a*2,size+5,'#322140')
  for(let i=0;i<(tower?22:9);i++){
    let b=floor((a+2)*(1-i/(tower?22:9)))
    rect(x-b,roof-i,b*2+1,1,'#211936')
  }
  if(tower)disk(x,roof+5,3,gold)
  else rect(x+4,roof-9,3,8,'#251936')
  for(let j=roof+3;j<y-3;j+=6)
    for(let k=x-a+2;k<x+a-2;k+=5)
      if(sin(k-x+j+n)>-.15)rect(k,j,2,3,gold)
}
function lighthouse(x,y,lit){
  rect(x-22,y-8,44,9,'#392641')
  for(let i=0;i<39;i++){
    const a=5+floor(i/11)
    rect(x-a,y-46+i,a*2,1,i>12&&i<22?'#a64449':'#ffd49c')
    rect(x+2,y-46+i,a-2,1,'#683249')
  }
  rect(x-7,y-55,14,10,ink)
  rect(x-5,y-53,10,6,lit?'#fffad1':'#504261')
  rect(x-10,y-46,20,2,ink)
  rect(x-2,y-29,4,5,'#165053')
  for(let i=0;i<7;i++)rect(x-9+i,y-55-i,18-i*2,1,ink)
  rect(x,y-66,1,7,ink)
  if(lit)glow(x,y-50,43,'#fff6bcee')
}
function train(x,y,t){
  for(let i=0;i<35;i++){
    const age=(i*0.43+t*5)%16
    disk(floor(x-10-age*6),floor(y-22-age*2+2*sin(age+i)),floor(2+age*.55),'rgba(255,214,194,'+(.48-age*.029)+')')
  }
  x=floor(x)
  for(let a=x-92;a>-49;a-=49){
    rect(a,y-17,46,15,'#852e3d')
    rect(a-1,y-19,48,3,ink)
    rect(a,y-6,49,5,ink)
    rect(a,y-8,46,1,'#f28a55')
    for(let k=3;k<44;k+=6){
      rect(a+k,y-15,4,6,'#391931')
      rect(a+k,y-14,3,4,k===15?'#e7814e':gold)
    }
    for(let k of [6,39])disk(a+k,y-2,2,ink)
  }
  // The light in the last window behind the cab follows the beacon.
  if(t%11<1.6){
    const intensity=1-t%11/1.6
    c.globalAlpha=intensity
    glow(x-52,y-12,22,'#fff4cfff')
    rect(x-54,y-14,3,4,'#ffffff')
    c.globalAlpha=1
  }
  rect(x-48,y-18,16,14,'#922f39')
  rect(x-50,y-20,20,3,ink)
  rect(x-46,y-16,5,6,gold); rect(x-39,y-16,4,6,gold)
  rect(x-33,y-14,30,11,ink)
  rect(x-14,y-21,6,9,ink);rect(x-16,y-23,10,3,ink)
  rect(x-26,y-17,6,4,ink)
  rect(x-32,y-13,27,1,'#ac5250')
  rect(x-47,y-6,47,3,ink)
  for(let k of [39,28,17,6]){
    disk(x-k,y-4,4,ink);disk(x-k,y-4,3,'#a84643');disk(x-k,y-4,2,ink)
  }
  rect(x-39+sin(t*12)*2,y-4+cos(t*12)*2,23,1,'#ffd191')
  for(let i=0;i<55;i++)rect(x+i,y-11-i*.15,1,3+i*.36,'rgba(255,215,118,'+(.42-i*.0075)+')')
  disk(x-2,y-10,2,'#ffffda');glow(x,y-10,14,'#ffae47cc')
}
function paint(s,t){
  let seed=1707
  const random=()=> (seed=seed*16807%2147483647)/2147483647
  const dawn=s===5, water=rail-31, mx=floor(w*.78),my=floor(h*(w<300?.3:.263))
  const sky=c.createLinearGradient(0,0,0,water+5)
  const palettes=[
    ['#101433','#392f72','#b75d89','#ffab75'],
    ['#07172f','#20446d','#647db3','#f2b3a6'],
    ['#081b32','#15516a','#48a595','#ffc882'],
    ['#130f36','#55377a','#dc6683','#ffb571'],
    ['#111331','#393873','#95659c','#f99485'],
    ['#493568','#bd597c','#ff9067','#ffde94']]
  palettes[s].forEach((v,i)=>sky.addColorStop([0,.46,.81,1][i],v))
  rect(0,0,w,h,sky)
  for(let i=0;i<w*.52;i++){
    const x=random()*w,y=random()*water*.85
    c.globalAlpha=(.55+.42*sin(i+t*1.5))*(dawn?.3:1)
    rect(x,y,1,1,'#fff3dd')
    if(i%24===0){rect(x-1,y,3,1,gold);rect(x,y-2,1,5,gold)}
  }
  c.globalAlpha=1
  glow(mx,my,80,'#ffba8277')
  disk(mx,my,w<300?16:22,'#fff1ba')
  for(let i=0;i<w/7;i++){
    const x=(random()*w+w-t*.7%w)%w,y=water*(.54+.44*random())
    rect(x,y,random()*54+5,1+random()*2,'#ffb09d38')
    rect(x-9,y+3,23,1,'#ffd29844')
  }
  for(let j=0;j<3;j++)for(let x=0;x<w;x++){
    const a=x+t*(1+j*2)+s*237
    const z=water-34+j*13+10*sin(a*.034+j*4)+8*sin(a*.063)+3*cos(a*.14)+random()*2
    rect(x,z,1,water-z+1,['#704674','#493666','#272548'][j])
  }
  rect(0,water,w,rail-water,'#52457b')
  for(let i=0;i<w*2;i++){
    const y=random()*30,x=random()*w
    const shine=abs(x-mx)<random()*(y+14)
    rect(x+sin(t*2+i)*2,water+y,random()*10,1,shine?'#ffde94':'#afa1ce55')
  }
  if(s===0||s===2){
    for(let i=-2;i<w/13+3;i++){
      const k=i+floor(t*7/13),x=i*13-t*7%13
      if(s===0)village(floor(x),water+5+floor(2*sin(k)),k)
      else tree(x,water+10,24+floor(20*(1+sin(k*4))),'#14253c')
    }
    rect(0,water+6,w,6,'#221c3a')
  }
  if(s===3||dawn){
    for(let i=0;i<w*.43;i++){
      const rise=9*sin(i/(w*.43)*Math.PI)
      rect(i,water-rise,1,rise+3,'#29203c')
    }
  }
  if(s===3||dawn)lighthouse(floor(w*.27),water+2,dawn&&t%11<2)
  if(s>=4)for(let i=0;i<3;i++){
    const x=w*(.49+i*.16)+4*sin(t*.6+i),y=water+9+i*5
    rect(x-9,y,18,3,ink);rect(x-6,y+3,12,1,ink)
    rect(x-4,y-4,8,4,ink);rect(x,y-10,1,6,ink);rect(x-2,y-3,4,2,gold)
  }
  rect(0,rail,w,h-rail,ink)
  for(let i=-1;i<w/60+2;i++){
    const x=i*60-t*40%60
    for(let k=-24;k<=24;k++){
      const y=rail+32-sqrt(576-k*k)
      rect(x+k,y,1,rail+57-y,'#362b55')
    }
    rect(x,rail+2,54,1,'#614050')
  }
  train(w*.62+sin(t*.3)*5,rail-1,t)
  for(let x=0;x<w;x++){
    const a=x+t*79
    rect(x,rail+39+6*sin(a*.05)+3*sin(a*.21),1,h,ink)
  }
  for(let i=-1;i<w/101+2;i++){
    const x=i*101-t*72%101
    tree(x,rail+50,43+floor(17*sin(i+floor(t*72/101))),ink)
  }
}
