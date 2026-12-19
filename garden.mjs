// KrAg · pixel garden | run with node garden.mjs to draw the standalone SVG
import {writeFileSync} from 'node:fs'
const W=432,H=144
let seed=10560
const random=()=>((seed=(1664525*seed+1013904223)>>>0)/4294967296)
const rand=(lo,hi)=>lo+Math.floor(random()*(hi-lo+1))
const pick=a=>a[rand(0,a.length-1)]
const layers=[],frame=()=>Array.from({length:H},()=>Array(W))
let grid=frame()
function layer(name) { layers.push([name,grid]);grid=frame() }
function dot(x,y,c) {if(y>=0&&y<H&&x>=0&&x<W)grid[y][x]=c}
function rect(x,y,w,h,c){for(let j=y;j<y+h;j++)if(j>=0&&j<H)grid[j].fill(c,Math.max(x,0),Math.min(W,Math.max(0,x+w)))}
function line(x,y,X,Y,c) {
 const n=Math.max(1,Math.abs(x-X),Math.abs(y-Y))
 for(let i=0;i<=n;i++)dot(Math.round(x+(X-x)*i/n),Math.round(y+(Y-y)*i/n),c)
}
function oval(x,y,a,b,c) {
 for(let j=-b;j<=b;j++){
  let l=Math.round(a*Math.sqrt(1-(j/(b+.18))**2))
  rect(x-l,y+j,2*l+1,1,c)
 }
}
function sprite(x,y,rows,p,k=1) {
 rows.trim().split('\n').forEach((row,j)=>[...row.trim()].forEach((v,i)=>{if(p[v])rect(x+i*k,y+j*k,k,k,p[v])}))
}
function star(x,y,s,c) {line(x-s,y,x+s,y,c);line(x,y-s,x,y+s,c);if(s>2)rect(x-1,y-1,3,3,c)}
function gradient(y1,y2,stops) {
 for(let y=y1;y<y2;y++){
  const f=(y-y1)/(y2-y1)*(stops.length-1),n=Math.floor(f)
  const rgb=stops.map(s=>s.match(/../g).map(c=>parseInt(c,16)))
  const c=rgb[n].map((v,i)=>Math.round(v+(rgb[n+1][i]-v)*(f-n)).toString(16).padStart(2,'0')).join('')
  rect(0,y,W,1,c)
 }
}
// Dawn light
gradient(0,100,['76abdb','aac4ef','c6bee9','f5cce4','ffebf0'])
const ice='ffffff',lemon='fff6cf'
for(let i=0;i<50;i++)dot(rand(0,W),rand(0,73),pick(['d0eaff','ffeff4','fefcf0']))
for(const [x,y,s] of [[52,22,2],[159,33,1],[279,18,2],[187,47,1],[71,31,1],[228,12,1],[143,14,1]])star(x,y,s,ice)
// pale contrails
for(let i=0;i<91;i++){
 if(i%5||i>44)dot(138+i,20-Math.floor(i*.21),i<36?'cbe4fa':'ecfcff')
 if(i>26&&i<64)dot(138+i,22-Math.floor(i*.21),'cbe5fc')
}
function clouds(x,y,s,flip=1) {
 const pt=(i,j,a,b,c)=>oval(Math.round(x+flip*i*s),Math.round(y+j*s),Math.round(a*s),Math.round(b*s),c)
 const lobes=[[-50,-4,18,5],[-39,-9,11,7],[-24,-14,13,11],[-11,-13,17,18],[5,-20,16,17],[16,-18,15,14],[26,-14,15,10],[39,-8,16,8],[59,-6,10,4],[0,-7,53,10]]
 for(const [i,j,a,b] of lobes)pt(i,j,a,b,'fffafd')
 for(const [i,j,a,b] of lobes)pt(i-2,j+3,a,b,'faeffa')
 for(const [i,j,a,b] of lobes)pt(i-2,j+8,a,b,'e5d9f6')
 for(const [i,j,a,b] of lobes)pt(i-4,j+13,a,b,'c9bde7')
 for(let i=0;i<35;i++) {
  const dx=rand(-64,60),dy=rand(-7,7)
  pt(dx,dy,rand(5,18),rand(1,3),pick(['fbe6f6','ead7ee','e5d9f6']))
 }
 for(let i=0;i<24;i++){
  let dx=rand(-56,55),dy=rand(-15,2)
  pt(dx,dy,rand(2,7),rand(1,3),pick(['fbf5ff','f9ebfa','fae5f6']))
 }
}
clouds(-5,38,1.1,-1)
clouds(66,82,.51)
clouds(182,78,.45)
clouds(312,66,.7,-1)
clouds(420,48,1.37)
clouds(423,77,.84,-1)
clouds(231,38,.41)
for(let i=0;i<29;i++)rect(rand(0,432),rand(72,95),rand(3,36),1,pick(['ffeff9','ffebf5','ffdef2']))
oval(225,76,14,14,'ffe8f4')
oval(225,76,13,13,'fffcff')
rect(211,81,20,1,'ffe6f3');rect(228,79,19,1,'fff2ff')
// distant headlands
function hills(points,c) {
 for(let i=1;i<points.length;i++) {
 const [x0,y0]=points[i-1],[x1,y1]=points[i]
 for(let x=x0;x<x1;x++) {
 let y=Math.round(y0+(y1-y0)*(x-x0)/(x1-x0)+.8*Math.sin(x/4)+rand(-1,1)*.48)
 rect(x,y,1,99-y,c)
 }}
}
hills([[0,67],[33,77],[73,91],[116,85],[140,90],[182,79],[224,94],[269,82],[302,90],[341,73],[432,83]],'d6bde5')
hills([[0,77],[44,86],[82,96],[123,90],[153,94],[184,89],[220,97],[248,93],[288,82],[360,92],[432,66]],'bdafdc')
// floating coast city
function buildings(x0,x1,y,h0,h1,light,dark){
 for(let x=x0;x<x1;){
 const w=rand(3,8),h=rand(h0,h1),y0=y-h
 rect(x,y0,w,h,light);rect(x+w-2,y0,2,h,dark);rect(x+1,y0-2,w-2,2,light)
 for(let j=y0+1;j<y;j+=3)if(random()>.46)rect(x,j,rand(1,w-2),1,dark)
 x+=w+rand(0,3)
 }}
buildings(0,46,96,9,31,'b0aed8','999acd')
buildings(58,158,97,3,10,'d0c4e4','b2add6')
buildings(248,317,97,9,27,'b4b5e2','a09bcb')
buildings(355,433,98,16,39,'acaed8','898ac5')
function tower(x,y,w) {
 const lo='7778ae',mid='a5b0dc',lit='e0edff'
 rect(x,y,w,98-y,mid);rect(x,y,2,98-y,lit)
 rect(x+w-3,y,3,98-y,lo)
 rect(x+2,y-4,w-4,4,mid);rect(x+3,y-6,w-6,2,lit)
 rect(x+4,y-13,1,9,lo);dot(x+4,y-14,'ff8c9b')
 for(let j=y+3;j<96;j+=4){rect(x+3,j,w-6,1,'bdeafa');dot(x+w-2,j,'b4ccff')}
 rect(x-2,y+3,w+4,3,lo);rect(x-2,y+3,w+3,1,lit)
 rect(x+1,y+4,6,1,'fdc5cb')
 rect(x+2,y+8,1,87-y,'b8dcfc')
}
tower(18,52,10);tower(258,55,11);tower(291,68,9);tower(406,35,12)
const hold=seed
// hanging gardens along the towers
for(let [x,y] of [[18,56],[24,73],[264,60],[406,40],[412,58],[294,74],[257,77]]){
 for(let i=0;i<7;i++){
  let u=x+rand(-2,3),l=rand(3,14)
  for(let j=0;j<l;j++){
   if(j<3||rand(0,2)>0)rect(u+rand(-1,1),y+j,rand(1,2),1,pick(j<3?['d4e9b3','b6dbab','94cbac']:['81b19f','8ac2a7','acd6bc','79ada5']))
  }
 }
}
seed=hold
buildings(0,52,98,7,19,'9ea0c8','8686b5')
buildings(250,320,98,4,14,'9195c2','817fb0')
// bay and sun glitter
gradient(98,H,['c1c5ef','9bbce2','8498cc'])
for(let i=0;i<390;i++) {
 let y=rand(98,144),x=rand(0,W)
 rect(x,y,rand(2,14),1,pick(['cae1fe','9eb3de','bec6e6','cdd6f4','96b3d9']))
}
for(let j=0;j<150;j++){
 const y=rand(98,143),x=225+rand(-1,1)*rand(0,6+Math.round((y-95)*.52))
 rect(x-rand(2,7),y,rand(3,17),1,pick(['fff6ff','ffdef2','ffe6f9','f2c8e9','fffaff']))
}
for(let i=0;i<35;i++)rect(rand(14,305),rand(99,143),rand(1,4),1,ice)
for(const x of [28,75,122,169,263,310]){
 rect(x,96,3,9,'747fad');rect(x,104,6,1,'5d83b4');rect(x,106,9,1,'b7caee')
 rect(x-2,96,7,2,'707daa')
}
rect(0,94,330,2,'7e83b6');rect(0,94,330,1,'fff3fb')
layer('coast')
for(let n=0;n<3;n++) {
 let x=109+16*n
 rect(x,90,15,4,'9fa8d0');rect(x+1,89,13,1,ice)
 rect(x,90,15,3,'fafaff');rect(x+1,91,13,1,'6373ab')
 rect(x+8,91,1,1,'bbbde5')
}
rect(155,92,3,2,'a3a6cf');rect(155,92,3,1,ice)
layer('train')
// terraced garden
const dark='414970',teal='437579',sea='549580',leaf='81bf92',lime='b7e791',sun='fffbc7'
function thicket(x,y,w,h) {
 for(let i=0;i<w*1.7;i++){
  const u=rand(x,x+w),v=y-rand(2,h),a=rand(1,6)
  rect(u,v,2,y-v,teal)
  oval(u,v,a,rand(2,5),pick([teal,sea,leaf,'759999']))
  rect(u-1,v-3,rand(1,3),1,pick([lime,'98d7a4']))
 }
}
thicket(370,111,63,38)
thicket(0,124,47,23)
thicket(46,132,53,16)
thicket(255,135,50,14)
// trees growing between the city and the bay
function tree(x,y,h) {
 const bark='75718a'
 line(x,y,x-1,y-h,bark);line(x+1,y,x,y-h,'aea296')
 for(const [dx,dy,a] of [[-10,16,8],[8,13,9],[-8,5,8],[3,0,10],[0,-7,7]]){
  const u=x+dx,v=y-h+dy
  line(x,v+11,u,v,bark);line(x+1,v+11,u+1,v,'b5a295')
  for(let j=0;j<46;j++){
   let i=rand(-a,a), b=rand(-a,a)
   if(i*i+b*b>1.1*a*a)continue
   let c=pick(b>3?['4f8a80','63a285','6da88d']:b>-3?['86c692','74b396','a0d492']:['ace092','b8e396','d4efa1'])
   oval(u+i,v+b,rand(1,3),rand(1,2),c)
   dot(u+i+1,v+b-1,pick(['a9db91','c9eb95','effabb']))
  }
 }
}
const treeSeed=seed
tree(1,118,43);tree(30,110,24);tree(389,101,43);tree(430,84,48)
seed=treeSeed
function stone(x,y,w,h) {
 rect(x,y,w,h,'505d8a');rect(x,y,w,2,'e4e5eb')
 rect(x,y+2,w,3,'b9bbd5');rect(x,y+5,w,1,dark)
 rect(x+3,y+7,w-6,h-7,'626e98');rect(x,y,2,h,'8c9dc1')
 for(let u=x+4;u<x+w-7;u+=16){
  rect(u,y+9,10,2,dark);rect(u+1,y+9,7,1,'69ccc0')
  for(let j=0;j<4;j++)rect(u+j*2,y+17,1,4,'394974')
 }
 for(let k=0;k<12;k++){
  const u=rand(x+2,x+w-2),p=rand(2,20)
  line(u,y,u,y+p,teal)
  for(let v=y;v<y+p;v+=2)rect(u+rand(-2,0),v,2,2,pick([sea,leaf,lime,teal]))
 }
}
stone(298,109,134,38)
function meadow(x0,x1,f,bg) {
 for(let x=x0;x<x1;x++){
  let y=f(x)+rand(-2,2)
  rect(x,y,1,148-y,bg)
  let t=rand(-3,3)
  line(x,y+2,x+t,y-rand(2,6),pick([sea,lime,leaf,'a4d892']))
  for(let i=0;i<3;i++)rect(x+rand(-3,3),y+rand(1,13),rand(1,3),1,pick([sea,leaf,lime,teal,'719b99']))
 }
}
meadow(0,205,x=>Math.round(112+0.18*x+3*Math.sin(x/19)),teal)
meadow(226,299,x=>Math.round(146-(x-226)*.23),teal)
meadow(338,432,x=>Math.round(113-(x-338)*.22),teal)
meadow(0,132,x=>Math.round(124+.2*x+3*Math.sin(x/18)),dark)
meadow(349,433,x=>Math.round(145-(x-349)*.34),dark)
function flower(x,y,k,n){
 const a=pick([-3,-2,2,3])
 line(x+a,y+k,x,y,teal)
 line(x+a,y+k-1,x+a+4,y+k-6,leaf);line(x+a,y+k-2,x+a-4,y+k-5,lime)
 const p=pick([['f5fff1','f997b9'],['ffbddf','d9598d'],['fff9cd','f7a3bd'],['f2d7ff','906dd3'],['ffffff','ff9ac9']])
 if(n===2) {rect(x-2,y-1,5,3,p[0]);rect(x-1,y-2,3,5,p[0]);rect(x,y,2,2,p[1])}
 else {star(x,y,1,p[0]);dot(x,y,p[1])}
}
for(let j=0;j<106;j++){
 let x=rand(0,155),y=rand(106+Math.round(.22*x),145)
 flower(x,y,rand(6,16),pick([1,1,1,1,2]))
 x=rand(344,435);y=rand(115-Math.round(.19*(x-340)),144)
 flower(x,y,rand(6,14),pick([1,1,1,2]))
}
for(let i=0;i<25;i++)flower(rand(253,298),rand(124,145),8,1)
for(const [x,y] of [[359,89],[377,95],[400,76],[415,81],[48,110],[7,97],[35,105]])flower(x,y,19,2)
// robot on garden wall
const d='393d68',b='7477a8',v='a7abd6',p='e1e4fa',w='fffcff',m='85ffda',w2='f9dcfa',f='fc9cc9'
function panel(x,y,W,H,r,c) {
 for(let j=0;j<H;j++){
 let dl=Math.min(j,H-j-1)
 let a=dl<r?Math.round(r-Math.sqrt(r*r-(r-dl)**2)):0
 rect(x+a,y+j,W-2*a,1,c)
 }
}
function tile(x,y,wd,ht,r) {
 panel(x,y,wd,ht,r,d)
 panel(x+2,y+2,wd-4,ht-4,Math.max(1,r-2),v)
 panel(x+2,y+2,wd-6,ht-7,Math.max(1,r-2),p)
 panel(x+2,y+2,wd-8,ht-9,Math.max(1,r-2),w)
}
oval(330,109,24,2,'6e77a1')
// dangling left boot & folded thigh
panel(296,100,33,10,4,d);panel(297,101,22,6,3,v);panel(299,102,16,2,1,w)
panel(295,103,10,16,3,d);rect(297,105,5,10,v);rect(297,107,5,2,b)
tile(288,112,17,12,4);rect(289,121,14,2,b)
tile(310,79,30,30,8)
tile(334,84,12,21,4);rect(340,91,4,7,b)
panel(312,87,15,12,3,d);rect(316,88,6,1,b)
rect(314,101,9,1,b);rect(317,103,6,1,v)
panel(310,105,12,15,4,d);rect(312,107,7,10,v);rect(312,112,7,2,b)
tile(302,115,19,13,4);rect(304,124,15,2,b)
tile(306,100,16,12,4)
tile(330,86,12,19,4)
oval(336,92,3,3,b);oval(336,92,2,2,v);dot(335,91,w)
panel(331,100,12,11,4,d);panel(333,101,8,7,3,v);rect(333,102,6,3,p)
rect(336,105,1,4,d);rect(340,105,1,4,d)
tile(304,86,8,16,3)
rect(316,79,15,6,d);rect(319,81,9,2,v)
// antenna and fresh shoot
line(329,46,326,34,d);line(330,46,327,34,teal);line(327,36,334,29,teal)
sprite(326,23,`
.........ttttttt
......tttggggggt
....ttglllggggt
...tgllyyyllggt
..tgllyyllgggt
.tgllylgggggt
.tglygggggtt
.tlggggttt
ttttttt
`,{t:teal,g:leaf,l:lime,y:sun})
sprite(311,26,`
ttttttt
tlllyylttt
.tgglllyyltt
.tgggglllyylt
..tggggglllylt
...ttgggggggllt
.....ttttgggggt
.........ttttttt
`,{t:teal,g:leaf,l:lime,y:sun})
panel(322,40,14,7,3,d);rect(324,42,10,3,b);rect(325,42,8,1,m)
// ceramic helmet
tile(295,44,52,39,11)
rect(306,47,21,1,w2);rect(303,48,6,1,w2)
panel(299,52,35,25,7,d)
panel(301,54,30,19,5,'3e486e')
panel(301,55,29,15,4,'46557a')
rect(305,55,12,1,'7d8eb4')
line(302,59,305,56,'7d8eb4')
rect(303,68,4,2,'ffabd1');rect(322,68,4,2,'ffabd1')
rect(314,69,3,1,'99bfcd')
line(340,48,340,55,b);line(341,74,337,79,b)
panel(336,56,14,18,6,d)
panel(338,58,10,14,4,b);panel(340,58,8,12,4,p)
panel(341,60,6,9,3,v);rect(343,62,2,5,m)
rect(335,51,1,3,f);rect(337,51,1,3,b)
// windblown leaves
for(const [x,y] of [[58,25],[78,90],[370,52],[363,69],[375,41],[198,88],[240,67],[41,63],[418,18],[336,17]]){
 rect(x,y,2,1,'7fbb83');rect(x+1,y-1,2,1,'b3e993');dot(x+3,y-2,'d7ef9c')
}
layer('garden')
for(let x of [306,320]){
 panel(x,59,4,8,2,m);rect(x+1,60,2,4,ice)
}
layer('eyes')
sprite(315,90,`
.rr..rr.
rhrrrrrr
rhrrrrrr
.rrrrrr.
..rrrr..
...rr...
`,{h:'fffde6',r:'ff608f'})
layer('pulse')
sprite(273,48,`
oo.........
oyoo.....oo
.oyyo..ooyo
.owhyoooyyo
..ohhbohyo.
...obbhho..
..oyybooo..
..ooo.b....
`,{o:'bf568e',y:'ff8bd0',h:'fffabb',w:ice,b:d})
layer('butterfly')
// hand-set 9 pixel lettering
const glyph={
 K:['11000011','11000110','11001100','11011000','11110000','11011000','11001100','11000110','11000011'],
 r:['000000','000000','110111','111111','111000','110000','110000','110000','110000'],
 A:['00111100','01111110','11000011','11000011','11000011','11111111','11111111','11000011','11000011'],
 g:['0000000','0000000','0111111','1111111','1100011','1100011','1100011','1111111','0111111','0000011','0111110']
}
let pixels=[],u=48
for(const c of 'KrAg'){
 let m=glyph[c]
 for(let j=0;j<m.length;j++)for(let i=0;i<m[j].length;i++)if(m[j][i]==='1')pixels.push([u+4*i,38+4*j])
 u+=4*(m[0].length+1)
}
for(const [x,y] of pixels)rect(x-1,y+2,6,6,'b88fc4')
for(const [x,y] of pixels)rect(x-1,y-1,6,7,'fffaff')
for(const [x,y] of pixels)rect(x,y,4,4,y<60?'474266':'514969')
layer('KrAg')
for(let [x,y,k] of [[40,35,2],[189,66,2],[246,57,2],[85,24,1],[215,107,2],[248,125,2],[388,31,2],[294,36,1]])star(x,y,k,ice)
layer('glint')
function paths(rows){
 let sets=new Map()
 for(let j=0;j<H;j++)for(let i=0;i<W;){
   const col=rows[j][i];let x=i
   while(i<W&&rows[j][i]===col)i++
   if(!col)continue
   const span=i-x
   sets.set(col,(sets.get(col)||'')+'M'+x+' '+j+'h'+span+'v1h-'+span+'Z')
 }
 return Array.from(sets,([c,commands])=>'<path fill="#'+c+'" d="'+commands+'"/>').join('\n')
}
let out=`<svg xmlns="http://www.w3.org/2000/svg" width="1728" height="576" viewBox="0 0 432 144" role="img" aria-labelledby="title desc" shape-rendering="crispEdges">
<title id="title">KrAg</title>
<desc id="desc">A sprout-topped robot meets a butterfly in a pixel garden overlooking a coastal railway at sunrise.</desc>
<style>
@keyframes blink{0%,94%,98%,100%{transform:scaleY(1)}96%{transform:scaleY(.15)}}
@keyframes beat{0%,30%,100%{opacity:1}12%,46%{opacity:.62}}
@keyframes drift{0%,100%{transform:translate(0,0)}35%{transform:translate(6px,-5px)}70%{transform:translate(9px,1px)}}
@keyframes journey{0%{transform:translateX(-165px)}80%,100%{transform:translateX(179px)}}
@keyframes shimmer{0%,100%{opacity:.12}50%{opacity:1}}
@media (prefers-reduced-motion:no-preference) {
#eyes{transform-origin:315px 63px;animation:blink 5s infinite}
#pulse{animation:beat 2.4s infinite}
#butterfly{animation:drift 6s steps(8) infinite}
#train{animation:journey 28s steps(344) -10s infinite}
#glint{animation:shimmer 4s ease-in-out infinite}
}
</style>\n`
for(const [id,layer] of layers)out+='<g id="'+id+'">\n'+paths(layer)+'\n</g>\n'
writeFileSync(new URL('banner.svg', import.meta.url),out+'</svg>\n')
