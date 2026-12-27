const $=id=>document.getElementById(id)
const times=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
const names=['인형','컵','책','과일','기타','모자','바지','쿠션','가방','공','상의','신발','카메라','물감','물병','자동차',"열쇠","선글라스","우산","알람시계","드라이어","양말","목도리","핸드백","치마","글러브","옷걸이","손거울","빗","립스틱","향수","스탠드","노트북","게임패드","헤드폰","휴대폰","수건","선인장","바구니","담요","휴지","종이비행기","연필꽂이","가위","스테이플러","이젤","로봇","오리","로켓","큐브","기차","쌍안경","지구본","라디오","레코드","탬버린","수박","감자칩","쿠키","음료캔","주전자","지도","소라","손전등","물뿌리개","나무상자",...homeNames]
const sheets=[["props",[0,314,627,940,1254],[0,320,607,944,1254]],["extras",[0,314,627,940,1254],[0,325,627,935,1254]],["household",[0,259,503,748,991,1254],[0,289,528,759,999,1254]],["hobbies",[0,267,495,749,994,1254],[0,273,519,771,1007,1254]],["home",[0,275,512,740,976,1254],[0,273,510,745,989,1254]],...[1,2,3,4].map(i=>["soft"+i,[0,313,627,940,1254],[0,313,627,940,1254]])]
function sprite(k,v){
  const id=k<16?k*2+v:k+16
  const sheet=id<16?0:id<32?1:id<57?2:id<82?3:id<107?4:5+(id-107>>4)
  const [file,xs,ys]=sheets[sheet]
  const cell=id-[0,16,32,57,82,107,123,139,155][sheet],cols=xs.length-1,x=cell%cols,y=Math.floor(cell/cols)
  return {id,file,x:xs[x],y:ys[y],w:xs[x+1]-xs[x],h:ys[y+1]-ys[y]}
}
// 새 방의 물건은 칸이 아니라 그림의 실제 테두리로 크기를 잰다.
function box(it){
  const a=sprite(it.k,it.variant)
  if(!it.fit)return a
  const [x,y,w,h]=tight[a.id]
  return {id:a.id,file:a.file,x,y,w,h}
}
function art(k,v,fit){
  const a=box({k,variant:v,fit})
  return `<svg viewBox="${a.x} ${a.y} ${a.w} ${a.h}" preserveAspectRatio="none" overflow="hidden"><image width="1254" height="1254" href="${a.file}.webp" pointer-events="none"/><path d="${silhouettes[a.id]}" fill="transparent"/></svg>`
}
// 배경 시트, 칸, 목표, 목표별 수량, 물건을 받치는 면 중심점 (836 × 470).
const rooms=[
['햇살 침실',1,0,[0,1,19,21,2,7,36,6,8],[4,4,4,5,4,4,5,4,4],[[236,151],[609,152],[360,222],[431,210],[502,219],[346,303],[478,308],[129,323],[197,368],[425,413],[587,390],[694,321],[745,391],[104,400]], [528,263]],
['바다의 방',3,0,[62,17,14,9,5,51,11,56,39,0],[5,4,5,4,4,5,4,5,5,5],[[155,254],[93,304],[153,359],[678,165],[700,214],[771,248],[335,258],[462,262],[554,309],[304,327],[397,384],[521,409],[615,381],[728,438]]],
['레이싱 방',4,0,[15,9,46,50,25,8,33,15,49,11,21],[5,4,5,4,5,4,6,6,5,4,5],[[157,208],[91,271],[662,211],[748,257],[273,276],[386,267],[509,276],[220,335],[335,342],[465,314],[549,377],[103,413],[308,404],[428,413],[714,440]]],
['벚꽃 방',3,1,[1,58,47,23,3,37,60,1,36,22,40,7],[5,4,5,4,5,6,4,6,5,5,4,6],[[177,280],[91,333],[211,342],[632,261],[710,300],[652,357],[767,395],[302,246],[399,237],[498,279],[340,314],[454,355],[320,414],[532,406]], [204,389]],
['화가의 방',4,1,[13,43,42,12,41,2,45,13,44,31,32,10,27],[4,7,6,6,5,4,4,5,6,6,5,4,4],[[315,206],[406,200],[496,211],[697,181],[771,254],[211,287],[272,360],[403,317],[512,368],[635,311],[701,392],[335,413],[108,400],[553,425],[414,380]]],
0,
['공주님의 방',4,2,[27,30,23,24,0,28,29,10,23,26,7,20,6,21,38],[6,5,4,4,7,6,6,5,5,4,7,6,6,5,4],[[128,226],[179,226],[693,169],[759,196],[691,261],[408,275],[480,284],[308,240],[566,248],[307,328],[598,335],[146,382],[286,408],[431,419],[533,395],[715,403]], [478,334]],
['음악의 방',4,3,[4,34,54,53,1,55,32,57,35,34,12,59,10,6,8,2],[7,6,5,5,4,7,7,6,5,7,4,7,7,6,5,5],[[93,241],[389,141],[461,143],[661,216],[757,236],[707,286],[238,247],[343,281],[449,251],[555,300],[183,324],[294,351],[433,379],[550,407],[123,413],[320,416],[646,415]], [707,333]],
['별빛 다락',3,2,[48,52,51,41,46,14,33,31,48,49,2,39,57,63,16,11,35],[4,7,7,6,7,4,7,7,5,6,5,4,4,7,6,6,5],[[196,193],[282,195],[394,195],[517,273],[615,293],[289,293],[390,319],[142,366],[245,357],[353,389],[462,369],[547,411],[627,356],[706,400],[213,423],[407,425],[535,324]]]
]
for(const n in scenes){const r=scenes[n];rooms[n-1]=[r.name,0,0,r.cats,r.need]}
const sizes=[84,55,86,54,137,82,94,99,90,68,91,79,66,75,62,69,51,59,96,64,74,61,74,75,78,66,81,62,61,46,53,85,94,65,77,56,75,64,78,88,60,54,66,53,55,85,72,51,73,56,73,64,78,70,66,71,55,60,60,54,71,71,50,60,77,83]
// 좌표는 원본 배경의 836 × 470 기준. 배치 기준은 그림 아래의 실제 접점이다.
// 첫 방의 좌우 협탁, 침대, 벤치는 남는 폭과 깊이가 달라 자리를 개별 지정한다.
// [가로 위치, 닿는 선, 폭, 회전, 높이 비율]
const bedroomSeats=[
  [732,300,86,7,.84],[730,420,93,8],[653,367,81,5,.85],[338,329,66,0],
  [141,323,71,-8],[337,231,80,-8],[417,443,66,8],[510,296,83,0],
  [407,249,78,0],[505,235,64,0],[75,419,88,0],[694,324,83,0],
  [505,330,62,0,.80],[691,57,45,1,.78],[398,331,62,-3,.71],[333,249,68,0],
  [142,428,85,-7,.83],[173,357,72,3,.82],[231,417,91,8],[606,412,95,-8],
  [194,402,50,7],[107,407,75,-3],[449,330,63,3,.70],[113,324,58,10],
  [397,322,43,-6,.71],[633,384,55,6],[628,58,38,0],[610,178,48,0],
  [569,430,62,9],[731,331,57,1],[769,411,74,5],[339,231,51,-4,.77],
  [167,58,45,0],[464,445,52,0],[234,178,46,0],[231,57,35,0],
  [463,237,78,2],[581,176,34,1]
]
function contactPose(it,seat){
  let [x,base,w,angle,ratio=1]=seat
  const a=box(it),alpha=masks[a.id]
  const theta=angle*Math.PI/180,sn=Math.sin(theta),cs=Math.cos(theta)
  const h=w*ratio
  let bottom=-Infinity,low=[]
  // 회전과 비율을 반영한 윤곽의 최하단을 찾는다.
  for(const [row,runs] of alpha){
    const dy=((row+8-a.y)/a.h-.5)*h
    for(const run of runs)for(const col of run){
      const dx=((col-a.x)/a.w-.5)*w
      const y=dx*sn+dy*cs
      low.push([dx*cs-dy*sn,y])
      bottom=Math.max(bottom,y)
    }
  }
  const band=low.filter(point=>point[1]>bottom-h*.12).map(point=>point[0])
  const l=Math.min(...band),r=Math.max(...band)
  const spread=Math.max(w*(ratio<.86?.77:.43),Math.min(w*.9,r-l+w*.18))
  Object.assign(it,{x,y:base-bottom,size:w,h,angle,base,shadeX:x+(l+r)*(ratio<.86?.15:.34),spread})
}
// 받침면 좌표는 원화 기준 836 × 470. 저장된 물건 번호는 유지한다.
const rests={
  2:{30:[732,238],41:[742,259]},
  3:{44:[729,289]},
  5:{1:[180,355],15:[250,363],38:[146,348],43:[194,391],10:[724,235],31:[741,244],44:[709,219],45:[734,239]},
  4:{0:[300,259],1:[125,351],2:[255,315],3:[200,369],5:[148,327],7:[690,349],8:[734,395],10:[91,373],12:[338,412],13:[217,262],14:[381,307],15:[348,336],19:[164,310],21:[740,442],22:[530,443],25:[267,263],26:[233,373],27:[410,244],33:[518,310],39:[273,301],47:[215,340],51:[207,303],52:[187,326],54:[330,267],57:[154,378]},
  7:{3:[718,405],8:[696,194],60:[737,205],67:[748,208],74:[574,308],18:[546,365],21:[287,333],27:[320,294],34:[332,310],55:[560,298],56:[196,250],29:[440,317]},
  8:{56:[728,227],63:[735,269],23:[229,310],71:[749,269],72:[552,289],89:[201,300]},
  9:{10:[749,113]},
  10:{22:[458,345],20:[541,279],16:[388,274],106:[273,281]}
}
function ground(n,list){
  list.forEach((it,i)=>{
    if(n===1){
      const seat=bedroomSeats[i].slice()
      if(it.k===7){seat[4]=i===5?.88:.68;seat[3]*=.55}
      contactPose(it,seat);return
    }
    let {x,y,size,angle,k,variant}=it
    const flat=[2,6,10,16,17,21,24,26,35,36,41,43,54,61].includes(k)
    const hanging=k===6&&variant===0
    if(hanging){
      const seats={7:[458,359,83,0],8:[710,350,97,0]}
      contactPose(it,seats[n]||[x,y+size*.39,size,0]);return
    }
    const upright=[0,1,8,14,19,30,31,37,42,45,46,52,59,60,64,65].includes(k)
    if(upright)angle*=.3
    let ratio=flat?.84:1
    let base=y+size*(flat?.28:.36)
    const shelf=y<120
    if(shelf){
      const ledges={5:76,6:36,7:55,8:91,9:x<350?58:x<500?151:y<60?40:113}
      base=ledges[n];angle=0
    }else{
      // 좁은 상판에서는 물건의 밑면과 앞뒤 깊이를 함께 제한한다.
      const surfaces={
        2:[[602,828,130,265,171,277,677,788]],
        3:[[39,218,177,285,225,291,88,179]],
        5:[[245,570,150,244,218,237,296,520],[628,825,145,280,205,289,692,786]],
        6:[[120,485,114,184,153,172,158,446]],
        7:[[632,822,126,228,185,217,666,778],[635,752,229,284,253,270,667,694]],
        8:[[340,519,115,187,155,169,366,479],[60,160,190,260,249,269,80,139]],
        9:[[140,455,159,233,209,224,184,409]],
        10:[[77,240,113,180,150,165,110,207],[596,765,113,180,150,165,626,730],[300,551,119,191,171,191,337,501]]
      }
      for(const [left,right,top,end,back,front,x0,x1] of surfaces[n]||[]){
        if(x<left||x>right||y<top||y>end)continue
        size=Math.min(size,(front-back<25?61:72))
        angle*=.28
        if(flat)ratio=.64
        x=Math.max(x0,Math.min(x1,x))
        base=Math.max(back,Math.min(front,y+size*(flat?.22:.35)))
        if(n===2)base=Math.max(base,Math.min(273,x-526))
        if(n===3)base=Math.min(base,Math.max(229,377-x))
        if(n===5&&x>630)base=Math.min(289,206+(x-692)*.79)
        if(n===7&&x>630&&front===217)base=187+(x-666)*.24
        break
      }
    }
    if(n===10&&k===14&&base>205&&base<280)base=Math.max(base,262+(i%3)*9)
    if(n===7&&base>243&&base<=270&&x>655){
      // 화장대 의자 좌판에는 가방과 작은 거울만 둔다.
      if(k===23||k===27){x=k===23?675:704; base=264}
      else{x=629+(i%4)*43; base=371+(i%3)*28}
    }
    if(n===5&&base>263&&base<320&&x<270)base=302
    if(n===8&&x>270&&x<567&&base>200&&base<286)base=283+i%4*6
    const target=rests[n]?.[i]
    if(target)[x,base]=target
    if(n===4&&base>=290&&base<=385&&x<315){
      size=Math.min(size,61)
      x=Math.max(142-(base-280)*.94+size*.43,Math.min(x,307-(base-280)*.39-size*.44))
    }
    if(n===7&&x<245&&base>210&&base<285)x=Math.max(112,Math.min(x,194))
    if(n===8&&x<160&&base<275)x=Math.max(86,Math.min(x,133))
    if(k!==4)angle*=upright?.45:flat?.64:.29
    if(k===7)ratio=.66
    if([22,24,39].includes(k))ratio=.71
    if([36,40,58].includes(k))ratio=.82
    if([12,15,33,44,50,51,53,65].includes(k))ratio=.92
    if(k===4&&Math.abs(angle)>45)angle=angle<90?78:102
    x=Math.min(831-size*.52,Math.max(5+size*.52,x))
    contactPose(it,[x,Math.min(455,base),size,angle,ratio])
  })
}

// 6번과 10번부터의 방(scenes.js)은 1760 × 1080 좌표에 미리 검증한 자리를 그대로 쓴다. 가운데 1280 × 720이 기본 화면이다.
// [분류, 그림, 가로 위치, 닿는 선, 폭, 회전]
function sceneItems(list){
  return stack(list.map(([k,variant,x,base,w,angle])=>{
    const it={k,variant,fit:true}
    const a=box(it)
    contactPose(it,[x,base,w,angle,a.h/a.w])
    return it
  }))
}
function layout(n){
if(scenes[n])return sceneItems(scenes[n].items)
const [title,sheet,cell,cats,need,anchors,edge]=rooms[n-1]
let seed=n*719
const rand=()=>((seed=seed*16807%2147483647)/2147483647)
const list=[]
const centers=anchors.map((a,i)=>i)
for(let i=centers.length-1;i>0;i--){let j=Math.floor(rand()*(i+1));[centers[i],centers[j]]=[centers[j],centers[i]]}
if(n===10)centers.push(...centers.splice(0,15))
let index=0
const used=new Set()
for(let j=0;j<Math.max(...need);j++)for(let c=0;c<cats.length;c++){
if(j>=need[c])continue
let k=cats[c],variant=k<16?(j+c+n)%2:0
let layer=Math.floor(index/anchors.length)
if(index%anchors.length===0)used.clear()
// 같은 분류가 겹치거나 한 줄에 몰리지 않게 다음 받침면을 정한다.
let pile=-1,best=-Infinity
for(let q=0;q<anchors.length;q++){
  const pos=centers[(index+q)%centers.length]
  if(used.has(pos))continue
  const [px,py]=anchors[pos]
  const gap=list.reduce((d,item)=>item.k===k?Math.min(d,Math.hypot(item.x-px,item.y-py)):d,240)
  const floorOnly=[11,18,38,64,65].includes(k)
  const score=Math.min(gap,150)-q*2-(floorOnly&&py<270?115:0)
  if(score>best){best=score;pile=pos}
}
used.add(pile)
let [x,y]=anchors[pile]
let angle=(rand()-.5)*(k===1||k===14||k===0?14:46)
let size=sizes[k]*(.80+y/2200)*(n>7?.93:1)
const shift=[[0,0],[33,15],[-31,13],[8,-23],[-15,23],[45,-15],[-44,-16]][layer]
x+=shift[0]+(rand()-.5)*11;y+=shift[1]+(rand()-.5)*9
if([19,30,31,37,42,45,46,52,59,60,64,65].includes(k))angle*=.22
if(k===6){variant=1;if(!j&&edge){[x,y]=edge;variant=0;angle=0}}
if(k===4){
if(j<2){[x,y]=n===8?[[208,251],[580,264]][j]:[[246,191],[593,195]][j];angle=0}
else{y=Math.max(y,332);angle=72+(j%2)*35}
}
// 책상과 협탁은 앞뒤 폭이 좁으므로 윗면 안에서만 쌓는다.
if(anchors[pile][1]<200){
  const top=anchors[pile][1]
  const narrow=n===1||n===6||n===9||n===10||n===8
  if(narrow){
    y=top+Math.max(-9,Math.min(8,shift[1]*.35))+(60-size)*.3
    x=anchors[pile][0]+shift[0]*(n===1?.43:.8)
  }
}
if(k===4&&j>=2){x=[272,448,578,157,725][j-2];y=[371,315,390,348,383][j-2]}
x=Math.max(size*.48,Math.min(836-size*.48,x))
y=Math.max(size*.5,Math.min(454-size*.49,y))
list.push({x,y,k,size,angle,variant,depth:c+(rand()-.5)*[6,5,8,11,9,8,4,6,11,7][n-1]})
index++
}
// 선반은 좁으므로 한 자리마다 작은 소품 하나만 올린다.
const ledges={
  1:[[169,55],[232,56],[641,55],[704,56]],
  5:[[172,76],[667,75]],
  6:[[524,36]],
  7:[[299,55],[558,55]],
  8:[[210,91],[610,90]],
  9:[[360,151],[775,113],[775,40],[319,58]]
}
const raised=new Set()
for(const [x,bottom] of ledges[n]||[]){
  const options=list.filter(o=>!raised.has(o)&&o.size<89&&![6,11,18,20,22,24,26,41,43].includes(o.k))
  options.sort((a,b)=>crowd(b)-crowd(a))
  function crowd(o){return list.filter(p=>Math.hypot(p.x-o.x,p.y-o.y)<55).length+(o.y>285?1:0)}
  const o=options[0]
  if(!o)break
  raised.add(o)
  o.size=Math.min(bottom*1.07,54,o.size*.85)
  o.x=x;o.y=bottom-o.size*.364;o.angle=0
}
list.sort((a,b)=>b.depth-a.depth)
ground(n,list)
return stack(list)
}
// 같은 실루엣으로 실제 접촉 영역을 비교한다. 경계가 살짝 맞닿아도 집을 수 있다.
const masks=silhouettes.map(path=>{
  const spans=new Map()
  for(const [,x,y,w] of path.matchAll(/M(\d+) (\d+)h(\d+)/g)){
    if(!spans.has(+y))spans.set(+y,[])
    spans.get(+y).push([+x,+x+Number(w)])
  }
  return spans
})
function footprint(it){
  const a=box(it),cell=sprite(it.k,it.variant),alpha=masks[a.id],out=[]
  const step=it.fit?5:3
  const theta=it.angle*Math.PI/180,cs=Math.cos(theta),sn=Math.sin(theta)
  const r=Math.hypot(it.size,it.h)/2
  for(let j=Math.ceil((it.y-r)/step);j<=(it.y+r)/step;j++){
    for(let i=Math.ceil((it.x-r)/step);i<=(it.x+r)/step;i++){
      const dx=(i*step-it.x)/it.size,dy=(j*step-it.y)/it.size
      const u=dx*cs+dy*sn+.5,v=(dy*cs-dx*sn)*it.size/it.h+.5
      if(u<0||v<0||u>=1||v>=1)continue
      const px=a.x+a.w*u
      if(alpha.get(cell.y+8*Math.floor((a.y+a.h*v-cell.y)/8))?.some(([l,h])=>px>=l&&px<h))out.push(i+4096*j)
    }
  }
  return out
}
function stack(list){
  const cells=new Map(),areas=[]
  list.forEach((it,i)=>{
    const points=footprint(it),overlaps=new Map()
    it.above=[]
    areas[i]=points.length
    for(const p of points){
      if(!cells.has(p))cells.set(p,[])
      const under=cells.get(p)
      for(const j of under)overlaps.set(j,(overlaps.get(j)||0)+1)
      under.push(i)
    }
    for(const [j,num] of overlaps){
      if(num>Math.min(areas[i],areas[j])*.13)list[j].above.push(i)
    }
  })
  return list
}

let level=1,state,history,items,busy=false,clock,targets
const modal=document.querySelector('dialog')
function say(str){clearTimeout(clock);$('msg').textContent=str;clock=setTimeout(()=>$('msg').textContent='',3000)}
function open(title,desc,actions){
modal.querySelector('h2').textContent=title;modal.querySelector('p').textContent=desc
let buttons=modal.querySelector('div');buttons.replaceChildren()
for(let [label,fn] of actions){let b=document.createElement('button');b.textContent=label;b.onclick=()=>{modal.close();fn()};buttons.append(b)}
modal.showModal()}
const viewport=$('viewport'),world=$('world')
let zoom=1,drag,skipClick=false
const fingers=new Map()
// 세로로 든 휴대폰에서는 화면을 90도 돌려 그리므로 손가락 좌표도 함께 돌린다.
const turned=matchMedia('(orientation:portrait) and (pointer:coarse)')
function localPoint(x,y){return turned.matches?{x:y,y:-x}:{x,y}}
function localBox(el){
 const r=el.getBoundingClientRect()
 return turned.matches?{left:r.top,top:-r.right,width:r.height,height:r.width}:r
}
function frame(z,x=.5,y=.5,px=viewport.clientWidth/2,py=viewport.clientHeight/2){
const w=viewport.clientWidth,h=viewport.clientHeight
zoom=Math.max(1,Math.min(2.3,z))
const height=h*zoom
const roomWidth=h*16/9/.86
const width=w
const core=Math.min(width,roomWidth)
world.style.setProperty('--core',core/width*100+'%')
world.style.setProperty('--flank',(1-core/width)*50+'%')
viewport.parentElement.style.setProperty('--edge',scenes[level]?'0px':(w-core)/2+'px')
world.style.width=width*zoom+'px'
world.style.height=height+'px'
const offset=Math.max(0,(h-height)/2)
world.style.top=offset+'px'
viewport.style.setProperty('--pan-end',zoom>1?'66px':'0')
placeStage(w)
viewport.scrollLeft=x*width*zoom-px
viewport.scrollTop=y*height+offset-py
$('zoom').classList.toggle('full',zoom>1)
$('zoom').querySelector('span').textContent=zoom>1?'전체':'확대'
}
// 새 방: 기본 화면 1280 × 720이 항상 다 보이고, 남는 방향으로는 배경의 여백이 더 드러난다.
function placeStage(w){
const st=$('stage').style
if(!scenes[level]){st.cssText='';return}
const H=viewport.parentElement.clientHeight
const s=Math.max(Math.min(w/1280,H/720),w/1760,H/1080)
st.cssText=`inset:auto;width:${1760*s*zoom}px;height:${1080*s*zoom}px;left:${(w/2-880*s)*zoom}px;top:${(H/2-540*s-viewport.offsetTop)*zoom}px`
}
function focusItem(i){
const a=items[i]
if(scenes[level]){
 if(zoom>1){const st=$('stage');frame(zoom,(st.offsetLeft+a.x/1760*st.offsetWidth)/world.offsetWidth,(st.offsetTop+a.y/1080*st.offsetHeight)/world.offsetHeight)}
 return
}
if(zoom>1||a.x>745)frame(Math.max(zoom,a.x>745?1.3:1),.5+(a.x/836-.5)*$('stage').offsetWidth/world.offsetWidth,a.y/470)
}
// 원화 끝의 걸레받이와 몰딩 높이. x=0은 기존 방과 이어지는 면이다.
function wallSide(n,side){
 const [paint,low,trim,floor,left,right]=[
 ['ffbf9e','f6d4ad','ffe0b7','d9915d',[298,1.2,212,.84],[256,1.12,149,.71]],
 ['c9daed','c9daed','b88460','d99969',[319,1.2],[251,1.3]],
 ['36588b','36588b','ffe4c5','d38b58',[338,1.1],[264,1.18]],
 ['ffcca4','ffcca4','a85b33','e3c683',[389,1],[256,1.78]],
 ['f9cfad','f9cfad','bc805b','e4a272',[294,.94],[284,1.15]],
 ['bc7949','bc7949','8c4c2b','b97446',[368,1.1],[309,1.13]],
 ['efb9bf','ebb5b3','ffdbbb','d8915f',[287,1.05,198,.75],[277,.86]],
 ['44706a','44706a','e5bf94','d98e5c',[268,1.1],[250,1.12]],
 ['373359','373359','915d57','bd7553',[344,1.08],[313,1.25]],
 ['efc19a','efc19a','94532e','ecab70',[239,.7],[239,.7]]
 ][n-1]
 const [base,slope,rail,tilt]=side?right:left
 const id='wall'+side
 let art=''
 function band(y,m,h,c,line='#643820',width=.85){
   art+='<path d="M-1 '+(y-m)+'l86 '+86*m+'v'+h+'l-86 '+(-86*m)+'Z" fill="#'+c+'" stroke="'+line+'" stroke-width="'+width+'"/>'
 }
 band(base-560,slope,560,paint)
 if(rail){
   band(rail,tilt,250,low)
   if(n===1)for(let x=4;x<84;x+=19){
     const y=rail+x*tilt
     art+='<path d="M'+x+' '+y+'v126" stroke="#ac7351" opacity=".48"/><path d="M'+(x+1)+' '+y+'v126" stroke="#fff0c9" opacity=".8"/>'
   }
   band(rail,tilt,11,trim,'#a56b49')
   band(rail+1,tilt,2,'fff2d9','none')
 }
 if(n===2)for(let x=side?12:9;x<84;x+=36)art+='<path d="M'+x+' 0v376" stroke="#fff4db" opacity=".65" stroke-width="17"/>'
 if(n===3&&side){band(139,.72,31,'fff1d9','none');band(149,.72,13,'c54037','none')}
 if(n===6)for(let x=11;x<84;x+=25)art+='<path d="M'+x+' 0v376" stroke="#77391c" opacity=".45"/>'
 if(n===4&&!side)band(16,.19,24,'a05932')
 if(n===4&&side){band(19,.57,18,'97522e');band(61,.71,16,'a65d36')}
 if(n===8&&side){
   band(-90,.16,188,'bb7847')
   band(84,.16,13,'de9251')
 }
 if(n===10){
   band(-135,.98,300,'ac6237')
   for(let y=23;y<=135;y+=24)band(y,-.09,1,'844422','none')
   band(142,.98,23,'8f4b29')
 }
 band(base,slope,380,floor,'#884e32')
 band(base-17,slope,17,trim,'#764728')
 band(base-16,slope,1.5,'fff0cb','none')
 if([2,3,4,5,6,8].includes(n)){
   art+='<path d="M0 '+base+'L84 '+(base+slope*84)+'V376H0Z" fill="url(#'+id+'shade)"/>'
 }
 return `<svg viewBox="0 0 84 376" preserveAspectRatio="none"><defs>
 <linearGradient id="${id}"><stop stop-color="#491e0e" stop-opacity="0"/><stop offset=".37" stop-color="#ffdcab" stop-opacity=".04"/><stop offset="1" stop-color="#4d1905" stop-opacity=".12"/></linearGradient>
 <linearGradient id="${id}shade"><stop stop-color="#49220b" stop-opacity=".32"/><stop offset=".68" stop-color="#49220b" stop-opacity="0"/></linearGradient>
 <linearGradient id="${id}Light" x2="0" y2="1"><stop stop-color="#562110" stop-opacity=".1"/><stop offset=".46" stop-color="#ffdd98" stop-opacity=".05"/><stop offset="1" stop-color="#703c24" stop-opacity=".13"/></linearGradient>
 </defs>${art}<path fill="url(#${id})" d="M0 0h84v376H0Z"/><path fill="url(#${id}Light)" d="M0 0h84v376H0Z"/>${finishEdge(n,side,id)}</svg>`
}
// 원화의 좌우 경계를 통과하는 창과 가구만 이어서 마감한다.
function finishEdge(n,right,id){
 let out='',defs=''
 const path=(d,c,line='#643920',w=.95)=>out+='<path d="'+d+'" fill="'+(c||'none')+'" stroke="'+line+'" stroke-width="'+w+'"/>'
 const fill=(d,c)=>path(d,c,'none')
 const grad=(key,...colors)=>{
  const name=id+key
  defs+='<linearGradient id="'+name+'">'+colors.map((c,i)=>'<stop offset="'+i/(colors.length-1)+'" stop-color="#'+c+'"/>').join('')+'</linearGradient>'
  return 'url(#'+name+')'
 }
 const wood=grad('wood','c27a43','ffcd84','bc6b36')
 const strip=(y,s,h,c,end=85,line='#67371e')=>path('M-2 '+(y-2*s)+'L'+end+' '+(y+end*s)+'v'+h+'L-2 '+(y+h-2*s),c,line)
 if(!right){
 const pane={
  1:[10,.24,197,.84,39,[71,128,179],'d2e7e3','d9e39c'],
  3:[14,.29,202,.86,33,[81,134,189],'cae6f6','d7e78a'],
  4:[17,.21,303,1,32,[74,110,145,182,219,258,294],'ffdcbb','fff2d8'],
  5:[42,.85,195,.8,24,[98,141,185],'dde6ae','a8c56e'],
  6:[26,.4,228,1,36,[95,144],'f3efd1','97b177'],
  7:[17,.24,195,.7,31,[78,128,185],'e4f6ff','d0e3ba']
 }[n]
 if(pane){
 const [top,a,bottom,b,w,bars,sky,green]=pane
 const edge=top+a*w,foot=bottom+b*w
 const glass=id+'glass'
 defs+='<linearGradient id="'+glass+'" x2="0" y2="1"><stop stop-color="#'+sky+'"/><stop offset=".56" stop-color="#'+green+'"/><stop offset="1" stop-color="#fff2cd"/></linearGradient>'
 path('M-2 '+top+'L'+w+' '+edge+'V'+foot+'L-2 '+bottom,'url(#'+glass+')')
 if(n!==4)fill('M0 '+(top+64)+'l'+w+' -32v22L0 '+(top+117),'#fff8e94a')
 for(const y of bars){
 const slope=a+(b-a)*(y-top)/(bottom-top)
 strip(y,slope,n===4?4:6,wood,w,'#885333')
 }
 path('M'+(w-4)+' '+edge+'l10 '+a*10+'V'+(foot+6)+'l-10 -8Z',wood)
 strip(top,a,n===4?28:16,n===4?'#a7552f':wood,w+7)
 strip(bottom,b,n===4?19:21,n===4?'#a1542e':'#ffe2b2',w+9)
 strip(bottom+(n===4?2:15),b,6,wood,w+9)
 if(n===4){
 strip(45,.22,24,'#facb9f',w-4,'#ac6441')
 path('M7 46L7 309','#ab683d','#914a26',4)
 path('M6 46L6 309',null,'#f2ac6e',1.6)
 strip(19,.21,4,'#b86b3d',w+7)
 }
 if(n===5){
 strip(-28,.84,98,'#ab6033')
 strip(13,.84,7,'#e6ab6e')
 strip(21,.84,22,'#ab693f')
 strip(44,.84,24,'#94502c')
 }
 if(n===6){
 strip(226,1,29,'#e2a260',48)
 strip(254,1,13,'#944f28',48)
 path('M-2 173Q17 156 21 161L7 175Q32 170 24 179L9 186Q19 186 16 191L-2 209',grad('fern','9bb73b','e0dc55'),'#656522')
 }
 if(n===7)path('M-2 -2H41Q21 34 -2 28',grad('silk','be84aa','845486'))
 }
 if(n===2){
 strip(29,.34,10,wood,14)
 path('M-2 35Q17 26 22 43Q30 93 9 176Q14 210 26 237Q18 249 -2 246',grad('fold','f4c697','ffebc6','dfa37c'))
 path('M3 44Q15 61 4 167M6 196L14 241',null,'#bc7e57')
 path('M-2 174Q5 170 11 174L11 186L-2 187',wood)
 path('M-2 337H8V365L-2 367',grad('leg','28355b','415684'),'#172238')
 path('M-2 307Q3 305 4 316L5 331Q5 338 -2 338','#333e66','#172238')
 }
 if(n===8){
 strip(-80,.35,228,'#ac6437')
 strip(15,-.82,21,'#b57442')
 strip(36,-.82,37,'#944c26')
 path('M-2 73L43 132L-2 145','#d6e5bc')
 strip(128,.29,22,wood,48)
 strip(251,1.1,17,'#d69a64')
 }
 if(n===9){
 strip(10,.25,9,wood,25)
 path('M-2 17Q19 11 25 23L10 186L26 287Q20 305 -2 298',grad('night','252945','434475','1c203e'),'#10142a')
 path('M1 177L12 181V194L0 195','#755044')
 }
 }else{
 if(n===2){
 strip(42,.6,11,'#d98c4b',12)
 strip(53,0,8,'#ae693d',12)
 path('M-2 240H23V321Q23 329 16 329H-2',grad('desk','ac6636','cd8048','964c2c'))
 path('M-2 201L22 229H-2',grad('deskTop','eeb176','ec9e60'))
 strip(229,0,10,'#bd713a',23)
 }
 if(n===3){
 path('M-2 213Q28 233 31 298Q34 332 13 335L-2 335',grad('car','e74031','a71b19'),'#451114',1.8)
 path('M-2 230L8 241L19 287L-2 294','#f4dbc0','#871915')
 path('M-2 243L17 264L20 286H-2','#d23930')
 path('M-2 331Q25 332 31 315',null,'#441410',4)
 }
 if(n===4){
 strip(242,1.78,14,'#ae5e31')
 strip(256,1.78,9,'#6f782d')
 path('M-2 301Q18 346 13 355Q11 360 -2 360',grad('quilt','e7ad80','ffdaad','c69069'),'#804323')
 }
 if(n===5){
 strip(-42,.84,112,'#ae663b')
 strip(24,.84,20,'#e3a268')
 strip(46,.84,23,'#98502c')
 path('M-2 253H26L15 344H-2',grad('foot','ebc3a5','fff0d5','d79876'))
 path('M-2 200L31 242H-2','#ffdfbf')
 strip(242,0,11,'#f4cfae',31)
 }
 if(n===8){
 path('M-2 276H42V330H-2',grad('frame','ab5d32','c9763d','894326'))
 strip(278,0,16,'#a4552c',44)
 path('M-2 182Q32 202 40 252L44 272Q45 279 36 279H-2',grad('bed','fd8d39','ffad58','df6426'))
 path('M-2 188Q19 197 28 221M-2 272Q27 271 36 275',null,'#b74615',1.6)
 path('M28 293H44V345L28 346Z',wood)
 }
 if(n===9)strip(50,0,9,wood,9)
 }
 return '<defs>'+defs+'</defs>'+out
}

function roomView(n){
$('name').textContent=rooms[n-1][0]
$('room').style.backgroundImage='url(backgrounds/'+n+'.webp)'
viewport.parentElement.classList.toggle('roomy',!!scenes[n])
document.querySelectorAll('.wing').forEach((el,i)=>el.innerHTML=scenes[n]?'':wallSide(n,i))
frame(1)
}
$('zoom').onclick=()=>{if(!busy)frame(zoom===1?1.55:1)}
function position(){
const [a,b=a]=fingers.values()
return {x:(a.x+b.x)/2,y:(a.y+b.y)/2,d:Math.max(1,Math.hypot(a.x-b.x,a.y-b.y))}
}
function anchor(p){
const r=localBox(world)
return {...p,z:zoom,u:(p.x-r.left)/r.width,v:(p.y-r.top)/r.height}
}
function moveTo(a,p,z){
const r=localBox(viewport)
frame(z,a.u,a.v,p.x-r.left,p.y-r.top)
}
viewport.addEventListener('pointerdown',e=>{
if(busy||e.button!==0)return
skipClick=fingers.size>0
fingers.set(e.pointerId,localPoint(e.clientX,e.clientY))
drag=anchor(position())
})
viewport.addEventListener('pointermove',e=>{
if(!fingers.has(e.pointerId))return
fingers.set(e.pointerId,localPoint(e.clientX,e.clientY))
const p=position()
if(!skipClick&&Math.hypot(p.x-drag.x,p.y-drag.y)<7)return
skipClick=true
viewport.setPointerCapture(e.pointerId)
if(fingers.size===1){
 const r=localBox(viewport)
 viewport.scrollLeft=drag.u*world.clientWidth-p.x+r.left
 viewport.scrollTop=drag.v*world.clientHeight-p.y+r.top
}else moveTo(drag,p,drag.z*p.d/drag.d)
})
for(const event of ['pointerup','pointercancel'])viewport.addEventListener(event,e=>{
fingers.delete(e.pointerId)
if(fingers.size)drag=anchor(position())
})
viewport.addEventListener('click',e=>{
if(skipClick&&e.detail){e.stopPropagation();return}
if(e.pointerType!=='touch'||e.target.closest('.thing')||busy)return
for(const r of [4,9])for(let j=0;j<8;j++){
const b=document.elementFromPoint(e.clientX+r*Math.cos(j*Math.PI/4),e.clientY+r*Math.sin(j*Math.PI/4))?.closest('.thing')
if(b){b.click();return}
}
},true)
viewport.addEventListener('wheel',e=>{
e.preventDefault()
const p=localPoint(e.clientX,e.clientY)
if(!busy)moveTo(anchor(p),p,zoom-e.deltaY*.0015)
},{passive:false})
new ResizeObserver(()=>{fingers.clear();frame(zoom)}).observe(viewport)
const preview=Number(location.hash.slice(1))
const testing=location.pathname.endsWith('tests.html')||!!preview
let saved={last:1,cleared:[]}
try{if(!testing)saved=JSON.parse(localStorage.getItem('sunnyRooms1'))||saved}catch{}
function saveProgress(n,done=false){
saved.last=n
if(done&&!saved.cleared.includes(n))saved.cleared.push(n)
try{if(!testing)localStorage.setItem('sunnyRooms1',JSON.stringify(saved))}catch{}
}
function remember(){
  if(testing)return
  const key=(!scenes[level]?'sunnyRooms-v2-':level>10?'sunnyRooms-v4-':'sunnyRooms-v3-')+level
  try{
    if(state.done.length===items.length||!state.done.length)localStorage.removeItem(key)
    else if(state.stored.length<5)localStorage.setItem(key,JSON.stringify(state.done))
  }catch{}
}
function applyPick(i){
  const k=items[i].k
  history.push(JSON.parse(JSON.stringify(state)))
  state.done.push(i)
  if(state.orders.includes(k))add(k);else state.stored.push(i)
}
// 기존 저장 기록은 재배치 전의 순서이므로 현재 겹침과 무관하게 이미 집었던 물건을 복원한다.
function restore(path){
  if(!Array.isArray(path))return
  for(const i of path){
    if(!Number.isInteger(i)||!items[i]||state.done.includes(i)||state.done.length===items.length-1)break
    if(state.stored.length===4&&!state.orders.includes(items[i].k))break
    applyPick(i)
  }
}
function start(n,resume=true){
level=n;history=[];busy=false
resetRules(n)
items=layout(n);roomView(n);saveProgress(n);if(preview)frame(1)
if(resume&&!testing){
  try{restore(JSON.parse(localStorage.getItem((!scenes[level]?'sunnyRooms-v2-':level>10?'sunnyRooms-v4-':'sunnyRooms-v3-')+level)))}catch{}
}else if(!resume)remember()
draw();if(!preview)say(state.done.length?'이어서 정리해요 · '+state.done.length+'개 완료':n===1?'위쪽 그림과 같은 물건을 눌러 보세요':zoom>1?'드래그해서 양쪽을 살펴보세요 · 전체 보기로 방 한눈에 보기':'다른 종류는 다섯 칸에 잠시 보관해요')
}
function covers(i){return items[i].above.findLast(j=>!state.done.includes(j))??-1}
function draw(){
$('progress').textContent='LEVEL '+level+'　'+state.done.length+' / '+items.length
$('meter').style.setProperty('--done',100*state.done.length/items.length+'%')
$('objects').replaceChildren()
const [px,py]=scenes[level]?[17.6,10.8]:[8.36,4.70]
items.forEach(({x,y,k,size,h,angle,variant,shadeX,base,spread},i)=>{
if(state.done.includes(i))return
let shadow=document.createElement('i')
shadow.id='shade'+i
shadow.style.cssText=`position:absolute;left:${(shadeX-spread*.64)/px}%;top:${(base-size*.086)/py}%;width:${spread*1.28/px}%;height:${size*.142/py}%;background:radial-gradient(ellipse,#44211870 0%,#56291537 43%,transparent 72%);pointer-events:none`
$('objects').append(shadow)
let b=document.createElement('button');b.className='thing';b.id='obj'+i;b.ariaLabel=names[k]
b.style.cssText=`left:${(x-size/2)/px}%;top:${(y-h/2)/py}%;width:${size/px}%;height:${h/py}%;transform:rotate(${angle}deg)`
b.innerHTML=art(k,variant,items[i].fit);b.onclick=()=>pick(i);$('objects').append(b)})
$('orders').innerHTML=state.orders.map((k,s)=>k==null?'<div class="complete">정리 완료 ✓</div>':'<div>'+art(k,0)+'<span class="'+(names[k].length>=5?'long':'')+'">'+names[k]+'<strong>'+state.counts[s]+' / '+state.need[s]+'</strong></span></div>').join('')
$('slots').innerHTML=times(5,i=>'<div>'+(state.stored[i]!=null?art(items[state.stored[i]].k,items[state.stored[i]].variant):'')+'</div>')
const next=state.queue.find(g=>!state.orders.includes(g.k))
$('status').textContent='임시 보관 '+state.stored.length+' / 5'+(next?'　·　다음 '+names[next.k]+' × '+next.need:'')
$('slots').className=state.stored.length>=4?'warn':''
}
function resetRules(n){
  targets=rooms[n-1][3]
  const amounts=rooms[n-1][4]
  state={orders:[null,null],queue:targets.map((k,i)=>({k,need:amounts[i]})),stored:[],done:[],counts:[0,0],need:[0,0]}
  advance(0);advance(1)
}
// 이미 열린 종류는 건너뛰고, 앞 상자가 닫힌 뒤에 다시 배정한다.
function advance(slot){
  const pos=state.queue.findIndex(goal=>goal.k!==state.orders[1-slot])
  const goal=pos<0?null:state.queue.splice(pos,1)[0]
  state.orders[slot]=goal?.k??null
  state.counts[slot]=0
  state.need[slot]=goal?.need??0
}
function add(k){
  let slot=state.orders.indexOf(k)
  while(slot>=0){
    if(++state.counts[slot]===state.need[slot])advance(slot)
    const pos=state.stored.findIndex(i=>state.orders.includes(items[i].k))
    if(pos<0)break
    slot=state.orders.indexOf(items[state.stored.splice(pos,1)[0]].k)
  }
}
function undo(){if(!busy&&history.length){state=history.pop();remember();draw();say('한 수 되돌렸어요')}else if(!busy)say('아직 집은 물건이 없어요')}
async function pick(i){
if(busy||state.done.includes(i))return
let block=covers(i);while(block>=0&&covers(block)>=0)block=covers(block)
if(block>=0){mark(block);say('위에 놓인 '+names[items[block].k]+'부터 치워 주세요');return}
busy=true;say('')
let k=items[i].k,s=state.orders.indexOf(k),b=$('obj'+i),a=b.getBoundingClientRect(),target=(s<0?$('slots').children[state.stored.length]:$('orders').children[s]).getBoundingClientRect()
$('shade'+i).style.visibility='hidden'
b.style.zIndex=4
const delta=localPoint(target.x+target.width/2-a.x-a.width/2,target.y+target.height/2-a.y-a.height/2)
await b.animate([{translate:'0 0'},{translate:delta.x+'px '+delta.y+'px',scale:.34}],{duration:220,easing:'ease-in',fill:'forwards'}).finished
const prev=state.orders.slice(),wait=state.stored.length
applyPick(i);remember()
draw();busy=false
if(state.stored.length===5)open('보관함이 찼어요','한 수를 되돌려 다른 순서로 정리해 보세요.',[['한 수 전',undo],['다시 시작',()=>start(level,false)]])
else if(state.done.length===items.length){say('정리 완료!');saveProgress(level,true);frame(1);busy=true;setTimeout(()=>{busy=false;open(level===rooms.length?'마지막 방까지 완료!':'깨끗해졌어요!',items.length+'개를 모두 정리했어요.',[[level===rooms.length?'처음부터':'다음 방',()=>start(level%rooms.length+1)]])},750)}
else if(state.stored.length===4)say('보관함이 한 칸 남았어요')
else if(wait>state.stored.length)say('보관함에서 '+(wait-state.stored.length)+'개를 옮겼어요')
if(!state.stored.length||s>=0)prev.forEach((v,j)=>{if(v!==state.orders[j])$('orders').children[j].animate([{scale:.9},{scale:1.06},{scale:1}],{duration:300})})
}
function mark(i){focusItem(i);document.querySelectorAll('.glow').forEach(b=>b.classList.remove('glow'));$('obj'+i).classList.add('glow')}
function suggest(){
const free=items.map((_,i)=>i).filter(i=>!state.done.includes(i)&&covers(i)<0)
const matched=free.find(i=>state.orders.includes(items[i].k))
if(matched!=null)return matched
if(state.stored.length>=4)return -1
// 우선순위는 목표를 드러내는 물건, 그다음은 곧 열릴 상자 순서다.
function score(i){
state.done.push(i)
let opened=items.filter((a,j)=>!state.done.includes(j)&&state.orders.includes(a.k)&&covers(j)<0).length
state.done.pop()
return opened*20-state.queue.findIndex(o=>o.k===items[i].k)
}
return free.sort((a,b)=>score(b)-score(a))[0]??-1
}
$('hint').onclick=()=>{if(busy)return;let a=suggest();if(a<0){say('한 수 되돌려 보세요');return}mark(a);say(state.orders.includes(items[a].k)?'빛나는 물건을 눌러 보세요':'표시한 물건을 잠시 보관해 보세요')}
$('undo').onclick=undo
// 하던 방은 자동 저장되므로 묻지 않고 바로 넘어간다. 마지막 방 다음은 첫 방이다.
$('next').onclick=()=>{if(!busy)start(level%rooms.length+1)}
// 전체 비우기는 물건을 잠시 숨기기만 한다. 진행은 그대로이고, 방을 넘겨도 빈 방으로 남는다.
function bare(on){
$('objects').style.visibility=on?'hidden':''
$('clear').setAttribute('aria-pressed',String(on))
$('clear').querySelector('span').textContent=on?'물건 보기':'전체 비우기'
}
$('clear').onclick=()=>{if(!busy)bare($('clear').getAttribute('aria-pressed')!=='true')}
for(const id of ['hint','undo','reset'])$(id).addEventListener('click',()=>bare(false),true)
$('reset').onclick=()=>{if(!busy)open('다시 시작할까요?','현재 레벨의 물건을 처음 위치로 돌려놓아요.',[['계속하기',()=>{}],['다시 시작',()=>start(level,false)]])}
$('heading').onclick=()=>{if(!busy)open('레벨 선택','정리 중인 방은 이어서 플레이할 수 있어요.',[...rooms.map(([name],i)=>[(saved.cleared.includes(i+1)?'✓ ':'')+(i+1)+'  '+name,()=>start(i+1)]),['닫기',()=>{}]])}
modal.oncancel=ev=>{if(state.stored.length===5||state.done.length===items.length)ev.preventDefault()}
start(rooms[preview-1]?preview:rooms[saved.last-1]?saved.last:1)
const fullscreen=$('fullscreen')
function inFullscreen(){return !!(document.fullscreenElement||document.webkitFullscreenElement)}
function syncFullscreen(){
 const active=inFullscreen()
 fullscreen.setAttribute('aria-pressed',String(active))
 fullscreen.querySelector('span').textContent=active?'화면복귀':'전체화면'
}
document.addEventListener('fullscreenchange',syncFullscreen)
document.addEventListener('webkitfullscreenchange',syncFullscreen)
fullscreen.onclick=async()=>{
 const root=document.documentElement
 const enter=root.requestFullscreen||root.webkitRequestFullscreen
 const leave=document.exitFullscreen||document.webkitExitFullscreen
 try{
   if(inFullscreen())await leave.call(document)
   else if(enter){
     await enter.call(root,{navigationUI:'hide'})
     try{await screen.orientation.lock('landscape')}catch{}
   }
   else if(navigator.standalone||matchMedia('(display-mode: standalone)').matches)say('이미 독립 창으로 실행 중이에요')
   else open('전체화면 안내',window.self===window.top?'iPhone에서는 Safari 공유 메뉴에서 홈 화면에 추가한 뒤, 새로 생긴 아이콘으로 열면 전체화면으로 나와요.':'이 링크에서는 전체화면을 쓸 수 없어요. 게임은 그대로 할 수 있어요.',[['확인',()=>{}]])
 }catch{say('전체화면이 차단됐어요. 기본 브라우저에서 열어 주세요.')}
 syncFullscreen()
}
syncFullscreen()

// Rounded candy buttons. Each SVG owns its gradient and filter IDs.
function toolMedal(key,colors,art){
 const [light,mid,dark,ink]=colors.split(' ')
 const gradients=[]
 function paint(name,stops,radial=false){
   const tag=radial?'radialGradient':'linearGradient'
   const attr=radial?'cx=".42" cy=".24" r=".8"':'x1=".36" x2=".58" y1="0" y2="1"'
   const list=stops.split(' ')
   gradients.push(`<${tag} id="${key}-${name}" ${attr}>${list.map((c,i)=>'<stop offset="'+i/(list.length-1)+'" stop-color="#'+c+'"/>').join('')}</${tag}>`)
 }
 paint('face',light+' '+mid+' '+dark,true)
 paint('pearl','ffffff fffefa fff4d8')
 paint('sun','ffffb6 fff242 ffa41b',true)
 paint('glass','ddffff 59e9ff 2996fa',true)
 paint('grip','ffebae ff9460 f3496b')
 const ring=`<circle cx="60" cy="61" r="56" fill="#${ink}" stroke="#fff7de" stroke-width="5"/>
 <circle cx="60" cy="57" r="52" fill="#${dark}"/>
 <circle cx="60" cy="55" r="49" fill="@face" stroke="#${light}" stroke-width="3"/>
 <path d="M17 42Q56 19 103 43C90 0 31 0 17 42" fill="#fff" opacity=".21"/>
 <path d="M23 29Q30 19 42 16" stroke="white" stroke-width="7"/>
 <circle cx="51" cy="13" r="3" fill="white"/>
 <path d="M27 93Q59 117 92 93" stroke="#${light}" opacity=".6" stroke-width="4"/>`
 const glyph=art.replace(/<puff d="([^"]+)"\/>/g,(_,d)=>
 `<path d="${d}" stroke="#${ink}" stroke-width="12" fill="#${ink}" transform="translate(0 3)"/>
 <path d="${d}" stroke="#ffd99b" fill="#ffd99b" stroke-width="6" transform="translate(0 3)"/>
 <path d="${d}" stroke="white" fill="@pearl" stroke-width="5"/>`)
 const content=(ring+'<g filter="url(#'+key+'-shadow)">'+glyph+'</g>').replace(/@(\w+)/g,(_,name)=>'url(#'+key+'-'+name+')')
 $(key).querySelector('svg').outerHTML=`<svg viewBox="0 0 120 120" aria-hidden="true"><defs>${gradients.join('')}<filter id="${key}-shadow" x="-35%" y="-35%" width="170%" height="180%"><feDropShadow dx="1" dy="4" stdDeviation="2.3" flood-color="#220733" flood-opacity=".8"/></filter></defs>${content}</svg>`
}
toolMedal('zoom','a5ffff 31d4ff 2977e3 193d88',`
 <path d="M68 67L91 91" stroke="#342758" stroke-width="27"/>
 <path d="M68 65L91 89" stroke="@grip" stroke-width="19"/>
 <path d="M77 69L91 82" stroke="#fff4cd" stroke-width="5"/>
 <circle cx="49" cy="47" r="33" fill="@pearl" stroke="#263e77" stroke-width="5"/>
 <circle cx="49" cy="47" r="23" fill="@glass" stroke="#2191d4" stroke-width="3"/>
 <path d="M37 47H61" stroke="#223f89" stroke-width="9"/>
 <path class="in" d="M49 35V59" stroke="#223f89" stroke-width="9"/>
 <path d="M27 34Q30 26 42 23" stroke="white" stroke-width="5"/>`)
toolMedal('hint','ffcbff e282ff 9848eb 51247e',`
 <path d="M46 75H74V88Q60 107 46 88Z" fill="#79dcff" stroke="#552767" stroke-width="6"/>
 <path d="M48 86H72" stroke="white" stroke-width="5"/>
 <path d="M46 77C46 68 29 64 29 45A31 30 0 1 1 91 45C91 64 74 68 74 77Z" fill="@sun" stroke="#874019" stroke-width="5"/>
 <path d="M40 35Q44 26 56 25" stroke="white" stroke-width="7"/>
 <g fill="#683226"><ellipse cx="48" cy="48" rx="4" ry="6"/><ellipse cx="72" cy="48" rx="4" ry="6"/></g>
 <path d="M53 57Q60 66 67 57" fill="none" stroke="#77322a" stroke-width="4"/>
 <path d="M39 56h4m34 0h4" stroke="#ff895a" stroke-width="6"/>
 <path d="M94 12Q95 25 107 26Q96 27 94 39Q92 28 81 26Q92 24 94 12" fill="#fffdd6"/>`)
toolMedal('undo','cbffad 60e892 09b798 095468',`
 <puff d="M18 52Q14 49 20 44L45 24Q52 18 52 28V37Q97 32 99 83Q99 94 92 85Q75 62 52 66V78Q52 87 45 81Z"/>`)
toolMedal('reset','ffd0ac ff8a68 f13a63 902040',`
 <puff d="M32 33L21 24L18 55L49 49L42 42A24 24 0 1 1 40 75Q34 69 28 75Q24 79 30 85A38 38 0 1 0 32 33Z"/>`)
toolMedal('fullscreen','adfff5 31d9cf 009ab9 154f78',`
 <g stroke="#fffde8" stroke-width="12" fill="none">
 <path class="enter" d="M30 46V28H48M72 28H90V46M30 69V87H48M72 87H90V69"/>
 <path class="exit" d="M30 46H48V28M72 28V46H90M30 69H48V87M72 87V69H90"/></g>`)
toolMedal('clear','f3d9ff c58bff 7f45d8 45207f',`
 <path d="M84 24L62 56" stroke="#5a2a16" stroke-width="15"/>
 <path d="M84 24L62 56" stroke="@sun" stroke-width="8"/>
 <puff d="M50 46L74 63Q72 82 58 95Q38 94 22 80Q40 70 50 46Z"/>
 <path d="M46 66L36 80M56 72L48 88M66 76L60 90" stroke="#c58bff" stroke-width="4"/>
 <path d="M92 60Q93 70 102 71Q93 72 92 82Q91 72 82 71Q91 70 92 60" fill="#fffdd6"/>`)
toolMedal('next','fff6ae ffcb3d f0791f 8c3b14',`
 <puff d="M24 47H54V31Q54 22 62 28L95 53Q100 57 95 61L62 86Q54 92 54 83V68H24Q18 68 18 62V53Q18 47 24 47Z"/>`)
