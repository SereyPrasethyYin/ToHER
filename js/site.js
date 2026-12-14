/* Music button (remembers on/off and position between pages), floating hearts, photo placeholders. */
(function(){
var a=document.getElementById('bgm'),g=document.getElementById('gate');
/* Her 3 songs: change the names here. Files are in assets/music (song1.m4a, song2.m4a, song3.m4a). */
var SONGS=[{t:'Daylight',a:'Taylor Swift',f:'song1.m4a',c:'cover1.jpg'},{t:'Love Story',a:'Taylor Swift',f:'song2.m4a',c:'cover2.jpg'},{t:'Lover',a:'Taylor Swift',f:'song3.m4a',c:'cover3.jpg'}];
function get(k){try{return localStorage.getItem(k)}catch(e){return null}}
function set(k,v){try{localStorage.setItem(k,v)}catch(e){}}
function openGate(){if(g&&!g.hidden){g.classList.add('out');setTimeout(function(){g.hidden=true},800)}}
var cur=parseInt(get('bgm_s')||'0',10);if(!(cur>=0&&cur<SONGS.length))cur=0;
var gs=document.getElementById('gsongs'),pl=document.getElementById('plist'),vs=document.getElementById('vsong');
function mark(){[].forEach.call(document.querySelectorAll('.sg'),function(b){b.classList.toggle('on',+b.getAttribute('data-i')===cur)})}
function choose(i,first){cur=i;set('bgm_s',String(i));a.src='assets/music/'+SONGS[i].f;a.loop=true;mark();if(pl)pl.hidden=true;
  a.play().then(function(){if(first)openGate()}).catch(function(){})}
function mk(host,first){if(!host)return;SONGS.forEach(function(s,i){var b=document.createElement('button');b.className='sg';b.setAttribute('data-i',i);
  b.innerHTML='<img src="assets/music/'+s.c+'" alt=""><b>'+s.t+'</b><small>'+s.a+'</small><i class="eq"><s></s><s></s><s></s></i>';b.addEventListener('click',function(e){e.stopPropagation();choose(i,first)});host.appendChild(b)})}
if(a){
  a.volume=.7;a.loop=true;a.src='assets/music/'+SONGS[cur].f;
  mk(gs,true);mk(pl,false);mark();
  if(vs&&pl)vs.addEventListener('click',function(e){e.stopPropagation();pl.hidden=!pl.hidden});
  document.addEventListener('click',function(e){if(pl&&!pl.hidden&&!e.target.closest('#vol'))pl.hidden=true});
}
document.querySelectorAll('.gal img').forEach(function(im){im.addEventListener('error',function(){var d=document.createElement('div');d.className='ph';d.innerHTML='\u2665<br>Add your photo here:<br>assets/images/'+im.getAttribute('src').split('/').pop();im.replaceWith(d)})});
for(var n=0;n<12;n++){var h=document.createElement('div');h.className='hh';h.textContent='\u2665';
  h.style.left=(Math.random()*96)+'%';h.style.fontSize=(12+Math.random()*18)+'px';
  h.style.animationDuration=(7+Math.random()*7)+'s';h.style.animationDelay=(Math.random()*8)+'s';document.body.appendChild(h)}
})();

/* One-page site: every flower is a view inside index.html, so the music never stops between pages. */
(function(){
var views=[].slice.call(document.querySelectorAll('.view')),navs=[].slice.call(document.querySelectorAll('nav a'));
function show(id){
  var v=document.getElementById('v-'+id)||views[0];id=v.id.slice(2);
  [].forEach.call(document.querySelectorAll('video'),function(m){m.pause()});views.forEach(function(x){x.hidden=x!==v});[].forEach.call(v.querySelectorAll('video'),function(m){if(m.closest('[hidden]'))return;m.muted=true;m.play().catch(function(){})});
  navs.forEach(function(a){a.classList.toggle('on',a.getAttribute('href')==='#'+id)});
  document.body.setAttribute('data-scene',v.getAttribute('data-scene'));
  if(window.setScene)window.setScene(v.getAttribute('data-scene'));
  document.title=v.getAttribute('data-title')+' | Oun Kanika';window.scrollTo(0,0);
  var on=document.querySelector('nav a.on');if(on&&on.scrollIntoView)on.scrollIntoView({inline:'center',block:'nearest'});
}
addEventListener('hashchange',function(){show(location.hash.slice(1))});
show(location.hash.slice(1));
var lb=document.createElement('div');lb.className='lb';lb.hidden=true;lb.innerHTML='<img alt="">';document.body.appendChild(lb);
document.addEventListener('click',function(e){var t=e.target;if(t.matches&&t.matches('.gal img')){lb.firstChild.src=t.src;lb.hidden=false}else if(!lb.hidden){lb.hidden=true}});
})();

/* Music never stops: it loops, restarts itself if the browser pauses it, and and videos play muted so they never touch it. */
(function(){
var a=document.getElementById('bgm');if(!a)return;
a.loop=true;
function keep(){if(a.paused&&(!document.getElementById('gate')||document.getElementById('gate').hidden))a.play().catch(function(){})}
a.addEventListener('pause',function(){setTimeout(keep,200)});
a.addEventListener('ended',function(){a.currentTime=0;keep()});
document.addEventListener('visibilitychange',function(){if(!document.hidden)keep()});
setInterval(keep,3000);
})();

/* Volume control for the music (slider + mute). Music keeps playing; mute only silences it. */
(function(){
var a=document.getElementById('bgm'),r=document.getElementById('vrange'),m=document.getElementById('vmute');if(!a||!r||!m)return;
function get(k){try{return localStorage.getItem(k)}catch(e){return null}}
function set(k,v){try{localStorage.setItem(k,v)}catch(e){}}
var v=parseFloat(get('bgm_v'));if(isNaN(v))v=.7;a.volume=v;a.muted=get('bgm_m')==='1';r.value=Math.round(v*100);
function icon(){m.innerHTML=(a.muted||a.volume===0)?'&#128263;':(a.volume<.5?'&#128265;':'&#128266;')}
r.addEventListener('input',function(){var x=r.value/100;a.volume=x;a.muted=x===0;set('bgm_v',String(x));set('bgm_m',a.muted?'1':'0');icon()});
m.addEventListener('click',function(){if(a.muted||a.volume===0){a.muted=false;if(a.volume===0){a.volume=.5;r.value=50;set('bgm_v','0.5')}}else a.muted=true;set('bgm_m',a.muted?'1':'0');icon()});
icon();
})();

/* Final page: her answer. Yes sends a burst of hearts; "Let me think" is answered kindly, with no pressure. */
(function(){
var y=document.getElementById('yes'),t=document.getElementById('think'),ans=document.getElementById('ans');if(!y||!t||!ans)return;
function say(x){ans.textContent=x;ans.hidden=false}
y.addEventListener('click',function(){
  say('Then it is a promise, my love. Thank you for staying with me. Every day, I choose you. I love you, Oun Kanika. \u2764');
  for(var i=0;i<42;i++){var e=document.createElement('span');e.className='bs';e.textContent=i%3?'\u2665':'\u2740';
    e.style.setProperty('--dx',((Math.random()*2-1)*48)+'vw');e.style.setProperty('--dy',((Math.random()*2-1)*48)+'vh');
    e.style.fontSize=(16+Math.random()*26)+'px';e.style.animationDelay=(Math.random()*.25)+'s';document.body.appendChild(e);
    setTimeout((function(n){return function(){n.remove()}})(e),2400)}
});
t.addEventListener('click',function(){say('Of course. Take all the time you need, my love. I will still be here, and I will still love you.')});
})();

/* Cat scene: starts after she taps Yes. Edit the sentences in the CAPS list to change the words. */
(function(){
var ov=document.getElementById('cats'),yes=document.getElementById('yes');if(!ov||!yes)return;
var c1=document.getElementById('cat1'),c2=document.getElementById('cat2'),cap=document.getElementById('cap'),st=document.getElementById('stage'),kiss=document.getElementById('kiss'),fin=document.getElementById('fin'),flo=document.getElementById('flo'),rng=document.getElementById('rng'),T=[],hugT=null;
var CAPS=['Someone is walking to you, Kanika...','He picked a flower, just for you.','And a little promise ring, to say: I will keep loving you.','Then someone very special came walking in...','It was you, my love.','He gave you the flower and the ring, with all his heart.','Then he came a little closer...','A soft little kiss, only for you.','And a big, warm hug that never wants to end.'];
function cat(f,b,s,w){var o='stroke="#6b4030" stroke-width="2.5" stroke-linejoin="round"';
return '<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg"><path class="tail" d="M88 112C122 104 122 70 102 64" fill="none" stroke="'+f+'" stroke-width="11" stroke-linecap="round"/>'
+'<ellipse class="legL" cx="46" cy="130" rx="12" ry="7" fill="'+f+'" '+o+'/><ellipse class="legR" cx="74" cy="130" rx="12" ry="7" fill="'+f+'" '+o+'/>'
+'<ellipse cx="60" cy="102" rx="28" ry="29" fill="'+f+'" '+o+'/><ellipse cx="60" cy="108" rx="16" ry="19" fill="'+b+'"/>'
+'<ellipse cx="33" cy="104" rx="7" ry="13" fill="'+f+'" '+o+' transform="rotate(18 33 104)"/><ellipse cx="87" cy="104" rx="7" ry="13" fill="'+f+'" '+o+' transform="rotate(-18 87 104)"/>'
+'<polygon points="33,36 36,8 56,26" fill="'+f+'" '+o+'/><polygon points="87,36 84,8 64,26" fill="'+f+'" '+o+'/><polygon points="39,29 40,17 50,25" fill="#ffb3c6"/><polygon points="81,29 80,17 70,25" fill="#ffb3c6"/>'
+'<circle cx="60" cy="52" r="31" fill="'+f+'" '+o+'/>'+(s?'<path d="M60 22v9M51 24l2 8M69 24l-2 8" stroke="#d9822b" stroke-width="3" stroke-linecap="round"/>':'')
+'<circle cx="42" cy="60" r="6" fill="#ffb3c6" opacity=".7"/><circle cx="78" cy="60" r="6" fill="#ffb3c6" opacity=".7"/>'
+'<g class="eyes"><ellipse cx="48" cy="52" rx="4" ry="5.5" fill="#2b1a1a"/><ellipse cx="72" cy="52" rx="4" ry="5.5" fill="#2b1a1a"/><circle cx="49.5" cy="50" r="1.6" fill="#fff"/><circle cx="73.5" cy="50" r="1.6" fill="#fff"/></g>'
+'<path d="M57 60h6l-3 4z" fill="#ff7a9c"/><path d="M60 64q-5 6-10 2M60 64q5 6 10 2" fill="none" stroke="#6b4030" stroke-width="2" stroke-linecap="round"/>'
+'<path d="M30 58l-14-3M30 63l-14 3M90 58l14-3M90 63l14 3" stroke="#6b4030" stroke-width="1.5" stroke-linecap="round"/>'
+(w?'<g transform="translate(84 26)"><polygon points="0,0 -14,-9 -14,9" fill="#ff5c8a" '+o+'/><polygon points="0,0 14,-9 14,9" fill="#ff5c8a" '+o+'/><circle r="5" fill="#ff2d6f" '+o+'/></g>':'')+'</svg>'}
c1.querySelector('.fl').innerHTML=cat('#f4a259','#ffe8cc',1,0);
c2.querySelector('.fl').innerHTML=cat('#fff7f0','#ffe3ec',0,1);
var sd=document.getElementById('stars');for(var i=0;i<36;i++){var s=document.createElement('i');s.className='star';s.style.left=Math.random()*100+'%';s.style.top=Math.random()*55+'%';s.style.animationDelay=Math.random()*2+'s';sd.appendChild(s)}
var pt=null;
function walk(c,on,rev){clearInterval(pt);c.classList.toggle('walk',on);ov.classList.toggle('walking',on);ov.classList.toggle('rev',!!(rev&&on));
 if(on)pt=setInterval(function(){var r=c.getBoundingClientRect(),s=st.getBoundingClientRect(),p=document.createElement('span');p.className='pw';p.textContent='\uD83D\uDC3E';p.style.left=(r.left-s.left+r.width*(rev?.65:.2)+Math.random()*10-5)+'px';p.style.bottom=(Math.random()*10)+'px';p.style.transform='rotate('+(rev?-90:90)+'deg)';st.appendChild(p);setTimeout(function(){p.remove()},2300)},300)}
function at(ms,fn){T.push(setTimeout(fn,ms))}
function say(t){cap.classList.remove('on');setTimeout(function(){cap.textContent=t;cap.classList.add('on')},350)}
function hearts(n,a,b){for(var i=0;i<n;i++)(function(d){setTimeout(function(){var h=document.createElement('span');h.className='fh';h.textContent=['\u2665','\u2764','\u2728'][Math.floor(Math.random()*3)];h.style.left=(a+Math.random()*(b-a))+'%';h.style.bottom=(50+Math.random()*25)+'%';h.style.fontSize=(16+Math.random()*22)+'px';st.appendChild(h);setTimeout(function(){h.remove()},2300)},d)})(i*130)}
function move(c,l,ms,ease){c.style.transition='left '+ms+'ms '+(ease||'linear');c.style.left=l}
function reset(){T.forEach(clearTimeout);T=[];clearInterval(hugT);clearInterval(pt);ov.classList.remove('walking','rev');
  [c1,c2].forEach(function(c){c.classList.remove('walk','hug');c.style.transition='none'});
  c1.style.left='-34%';c2.style.left='110%';
  c1.querySelector('.hold').appendChild(rng);c1.querySelector('.hold').appendChild(flo);rng.classList.remove('show');
  kiss.classList.remove('show');fin.hidden=true;cap.classList.remove('on');void c1.offsetWidth}
function play(){reset();ov.hidden=false;document.body.classList.add('lock');void ov.offsetWidth;ov.classList.add('on');
  at(300,function(){say(CAPS[0]);move(c1,'14%',3600);walk(c1,true)});
  at(4100,function(){walk(c1,false);say(CAPS[1]);flo.classList.add('pop')});
  at(6600,function(){say(CAPS[2]);rng.classList.add('show');rng.classList.add('pop');hearts(5,10,30)});
  at(10800,function(){say(CAPS[3]);move(c2,'56%',3600);walk(c2,true,true)});
  at(14600,function(){walk(c2,false);say(CAPS[4])});
  at(16800,function(){say(CAPS[5]);var h=c2.querySelector('.hold');h.appendChild(rng);h.appendChild(flo);rng.classList.add('pop');flo.classList.add('pop');hearts(8,40,70)});
  at(21000,function(){say(CAPS[6]);move(c1,'30%',1800,'ease-in-out');move(c2,'44%',1800,'ease-in-out')});
  at(23200,function(){say(CAPS[7]);kiss.classList.add('show');hearts(8,35,65)});
  at(26200,function(){say(CAPS[8]);move(c1,'35%',900,'ease-in-out');move(c2,'40%',900,'ease-in-out');c1.classList.add('hug');c2.classList.add('hug');hearts(10,35,65);hugT=setInterval(function(){hearts(3,35,65)},900)});
  at(31500,showFin);
}
function showFin(){T.forEach(clearTimeout);cap.classList.remove('on');fin.hidden=false;fin.scrollTop=0}
function stop(){reset();ov.classList.remove('on');document.body.classList.remove('lock');setTimeout(function(){ov.hidden=true},700)}
yes.addEventListener('click',function(){setTimeout(play,1400)});
document.getElementById('skip').addEventListener('click',function(){if(fin.hidden){var e=[c1,c2];reset();c1.style.left='35%';c2.style.left='40%';c1.classList.add('hug');c2.classList.add('hug');c2.querySelector('.hold').appendChild(rng);c2.querySelector('.hold').appendChild(flo);rng.classList.add('show');showFin()}});
document.getElementById('rep').addEventListener('click',play);
document.getElementById('cls').addEventListener('click',stop);
})();

/* After she closes the cat scene, the last video appears at the end of the Forever page. */
(function(){
var c=document.getElementById('cls'),e=document.getElementById('endvid');if(!c||!e)return;
c.addEventListener('click',function(){
  e.hidden=false;
  setTimeout(function(){e.scrollIntoView({behavior:'smooth',block:'center'})},800);
});
})();

/* Promise boxes: a little cat peeks over each box when she hovers or taps it. */
(function(){
var bx=[].slice.call(document.querySelectorAll('.pro div'));if(!bx.length)return;
function pc(bow){var o='stroke="#6b4030" stroke-width="2.2" stroke-linejoin="round"';
return '<svg viewBox="0 0 80 50" xmlns="http://www.w3.org/2000/svg"><polygon class="ear" points="21,20 23,2 37,13" fill="var(--f)" '+o+'/><polygon class="ear r" points="59,20 57,2 43,13" fill="var(--f)" '+o+'/><polygon points="26,15 26,8 32,13" fill="#ffb3c6"/><polygon points="54,15 54,8 48,13" fill="#ffb3c6"/>'
+'<circle cx="40" cy="31" r="21" fill="var(--f)" '+o+'/><circle cx="27" cy="36" r="4.5" fill="#ffb3c6" opacity=".7"/><circle cx="53" cy="36" r="4.5" fill="#ffb3c6" opacity=".7"/>'
+'<g class="eyes"><ellipse cx="32" cy="30" rx="2.8" ry="3.8" fill="#2b1a1a"/><ellipse cx="48" cy="30" rx="2.8" ry="3.8" fill="#2b1a1a"/><circle cx="33" cy="28.6" r="1.1" fill="#fff"/><circle cx="49" cy="28.6" r="1.1" fill="#fff"/></g>'
+'<path d="M38 36h4l-2 2.6z" fill="#ff7a9c"/><path d="M40 38.6q-3 4-6.5 1.4M40 38.6q3 4 6.5 1.4" fill="none" stroke="#6b4030" stroke-width="1.6" stroke-linecap="round"/>'
+(bow?'<g transform="translate(58 12)"><polygon points="0,0 -8,-5 -8,5" fill="#ff5c8a" '+o+'/><polygon points="0,0 8,-5 8,5" fill="#ff5c8a" '+o+'/><circle r="3" fill="#ff2d6f" '+o+'/></g>':'')
+'<ellipse cx="25" cy="48" rx="8" ry="4.6" fill="var(--f)" '+o+'/><ellipse cx="55" cy="48" rx="8" ry="4.6" fill="var(--f)" '+o+'/></svg>'}
var say=['meow \u2665','purr~','love u','nya~','mew \u2665','hehe'];
bx.forEach(function(b,i){var c=document.createElement('i');c.className='pc';c.innerHTML=pc(i%2)+'<b>'+say[i%say.length]+'</b>';b.insertBefore(c,b.firstChild);b.tabIndex=0;
  b.addEventListener('click',function(){var on=b.classList.contains('on');bx.forEach(function(x){x.classList.remove('on')});if(!on)b.classList.add('on')})});
})();

/* Pixel cat animation (drawn with code, no video). Edit colors and timing here. */
(function(){
var cv=document.getElementById('catc');if(!cv)return;
var x=cv.getContext('2d');x.imageSmoothingEnabled=false;
var W=44,H=40,OUT='#6e3636',HEAD='#cfc8a8',LIGHT='#e3dec6',BODY='#f1f0e7',RED='#e0303f',PINK='#ee8a8a',BLUE='#3f5fd8',BG='#08060b',T=5.2;
function r(a,b,w,h,c){x.fillStyle=c;x.fillRect(Math.round(a),Math.round(b),w,h)}
function spans(S,ox,oy,fill,out){
  if(out){S.forEach(function(s){r(ox+s[1]-1,oy+s[0],s[2]-s[1]+3,1,out);r(ox+s[1],oy+s[0]-1,s[2]-s[1]+1,3,out)})}
  S.forEach(function(s){r(ox+s[1],oy+s[0],s[2]-s[1]+1,1,fill)})}
var HEADS=[[0,1,3],[1,1,4],[2,1,6],[0,18,20],[1,17,20],[2,15,20],[3,1,20],[4,0,21],[5,0,21],[6,0,21],[7,0,21],[8,0,21],[9,0,21],[10,0,21],[11,0,21],[12,1,20],[13,2,19],[14,4,17]];
var FORE=[[3,4,17],[4,3,18],[5,3,18],[6,3,18]];
var BODYS=[];for(var k=0;k<34;k++)BODYS.push([14+k,3,18]);
var HS=['.11.11.','1111111','1111111','.11111.','..111..','...1...'],HB=['.111.111.','111111111','111111111','111111111','.1111111.','..11111..','...111...','....1....'];
function heart(S,cx,cy){S.forEach(function(row,j){for(var i=0;i<row.length;i++)if(row[i]==='1')r(cx+i,cy+j,1,1,(j===1&&i===1)?'#ff8a94':RED)})}
function arm(sx,sy,dir,phi,L){var a=phi*Math.PI/180,p=[];for(var i=0;i<=L;i++)p.push([sx+dir*i*Math.cos(a),sy+i*Math.sin(a)]);
  p.forEach(function(q){r(q[0]-2,q[1]-2,5,5,OUT)});p.forEach(function(q){r(q[0]-1,q[1]-1,3,3,BODY)});var e=p[p.length-1];r(e[0]-1.5,e[1]-1.5,4,4,BODY);return e}
function ease(t){return t<0?0:t>1?1:t*t*(3-2*t)}
function st(t){var s={rise:.55,phi:40,open:0,hold:1,hearts:0,v:0},k;
  if(t<1.2){s.rise=.55+.03*Math.sin(t*4)}
  else if(t<1.8){k=ease((t-1.2)/.6);s.rise=.55+.45*k+.06*Math.sin(k*Math.PI);s.phi=80-58*k;s.open=1;s.hold=0;s.hearts=k}
  else if(t<3.2){s.rise=1+.02*Math.sin(t*8);s.phi=22+9*Math.sin(t*9);s.open=1;s.hold=0;s.hearts=1}
  else if(t<4.0){k=ease((t-3.2)/.4);s.rise=1;s.phi=22-77*k;s.open=1;s.hold=0;s.hearts=1;s.v=k}
  else if(t<4.5){k=ease((t-4)/.5);s.rise=1-.9*k;s.phi=-55+95*k;s.open=1-k;s.hold=0;s.hearts=1-k;s.v=1-k}
  else{k=ease((t-4.5)/.7);s.rise=.1+.45*k;s.hold=k>.4?1:0}
  return s}
var HP=[[3,4],[16,1],[29,3],[37,10],[0,15],[40,18]];
function draw(t){var s=st(t),hx=11,hy=Math.round(40-s.rise*34);
  r(0,0,W,H,BG);
  if(s.hearts>0){x.globalAlpha=Math.min(1,s.hearts)*(1-s.v*.7);HP.forEach(function(p,i){var b=Math.sin(t*6+i*1.3)*1.5;heart(i%2?HS:HB,p[0],p[1]+b)});x.globalAlpha=1}
  spans(BODYS,hx,hy,BODY,OUT);
  var L=null,R=null;
  if(s.rise>.6){L=arm(hx+4,hy+17,-1,s.phi,13);R=arm(hx+17,hy+17,1,s.phi,13)}
  spans(HEADS,hx,hy,HEAD,OUT);spans(FORE,hx,hy,LIGHT);
  [5,14].forEach(function(e){r(hx+e,hy+7,3,3,'#fff');r(hx+e+1,hy+7,1,3,BLUE)});
  r(hx+3,hy+9,3,1,PINK);r(hx+3,hy+11,2,1,PINK);r(hx+16,hy+9,3,1,PINK);r(hx+17,hy+11,2,1,PINK);
  if(s.open>.4){r(hx+9,hy+8,4,1,RED);r(hx+9,hy+9,4,1,RED);r(hx+10,hy+10,2,1,RED);r(hx+10,hy+11,2,1,RED)}else{r(hx+10,hy+9,2,1,RED)}
  if(s.hold)heart(HB,hx+7,hy+11);
  if(s.v>0&&L){[L,R].forEach(function(p,i){var b=Math.sin(t*7+i)*1.2;heart(HS,p[0]-3,p[1]-9+b);heart(HS,p[0]+(i?4:-10),p[1]-5-b)})}
}
cv.draw=draw;
var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
if(reduce){draw(2.6)}else{(function f(n){if(!cv.freeze&&cv.offsetParent)draw((n/1000)%T);requestAnimationFrame(f)})(0)}
})();

/* Opening: first she taps to open, then she picks the song. */
(function(){
var g=document.getElementById('gate'),g1=document.getElementById('g1'),g2=document.getElementById('g2');if(!g||!g1||!g2)return;
function next(){if(!g2.hidden)return;g1.hidden=true;g2.hidden=false}
g.addEventListener('click',next);
g.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' ')next()});
})();
/* Open-when envelopes. */
(function(){
[].forEach.call(document.querySelectorAll('.ev'),function(e){e.tabIndex=0;
  function t(){e.classList.toggle('on')}
  e.addEventListener('click',t);e.addEventListener('keydown',function(k){if(k.key==='Enter'||k.key===' '){k.preventDefault();t()}})});
})();
/* Little love notes: tap the envelope button for a new one. Add your own sentences to NOTES. */
(function(){
var b=document.getElementById('note'),box=document.getElementById('nbox'),tx=document.getElementById('ntxt');if(!b||!box||!tx)return;
var NOTES=['You are the best thing that ever happened to me.','Smile, Kanika! Somebody is thinking about you right now, and he is smiling too.','Your smile is my favorite place to look.','I love you more than yesterday, and less than tomorrow.','Even on my busiest day, you are the first thing I think about.','You make ordinary days feel like little holidays.','If hugs could travel through screens, you would get the biggest one right now.','You are my home, even when I am far away.','Reminder: you are loved, you are enough, and you are adorable.','I am so proud of you. Keep shining, my sunshine.','Every love song makes sense since I met you.','You are my favorite notification.','Drink some water, take a deep breath, and remember that I love you.','I would choose you in every lifetime.','Your laugh is my favorite sound in the whole world.','I am the luckiest person, because I get to love you.','Think of me for five seconds. Now smile. I knew it.','You and me, one day at a time, always.','Thank you for being exactly who you are.','A kiss on your forehead from me, right now.'];
var order=[],i=0;
function shuffle(){order=NOTES.map(function(_,k){return k}).sort(function(){return Math.random()-.5});i=0}
function next(){if(i>=order.length)shuffle();tx.textContent=NOTES[order[i++]];tx.classList.remove('pop');void tx.offsetWidth;tx.classList.add('pop')}
function burst(){var r=b.getBoundingClientRect();for(var n=0;n<10;n++){var e=document.createElement('span');e.className='bs';e.textContent='\u2665';e.style.left=(r.left+r.width/2)+'px';e.style.top=(r.top+r.height/2)+'px';e.style.setProperty('--dx',((Math.random()*2-1)*30)+'vw');e.style.setProperty('--dy',(-10-Math.random()*40)+'vh');e.style.fontSize=(14+Math.random()*16)+'px';document.body.appendChild(e);setTimeout((function(x){return function(){x.remove()}})(e),2200)}}
b.addEventListener('click',function(){box.hidden=!box.hidden;if(!box.hidden){next();burst()}});
document.getElementById('nnext').addEventListener('click',next);
document.getElementById('nclose').addEventListener('click',function(){box.hidden=true});
})();
