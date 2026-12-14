/* 3D particle flowers. Page picks its bouquet with <body data-scene="rose"> (rose, hyd, sun, lav, lily, mix, or "all" to cycle). */
(function(){
var N=7500,s=11,PI=Math.PI;
function R(){s|=0;s=s+0x6D2B79F5|0;var t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}
function pick(a){return a[Math.floor(R()*a.length)]}
function head(type,i,n,r){
  var t=(i+.5)/n,a=i*2.39996,rr;
  if(type==='rose'){rr=r*Math.sqrt(t)*(1+.14*Math.sin(a*3+t*9));return[rr*Math.cos(a),r*.75*Math.pow(1-t,.6)+r*.1*Math.sin(a*5),rr*Math.sin(a),t<.4?pick(['#b0002a','#d50032','#c2185b']):pick(['#ff1744','#ff3d5a','#ff6b81','#ff8fa3'])];}
  if(type==='sun'){
    if(R()<.55){rr=r*.5*Math.sqrt(R());a=R()*2*PI;return[rr*Math.cos(a),r*.08*Math.cos(rr*9),rr*Math.sin(a),pick(['#5a2d0c','#7a3e10','#a65a14','#3d1f08'])];}
    var k=Math.floor(R()*18),u=R(),v=(R()-.5)*2;a=k/18*2*PI+v*Math.sin(u*PI)*.16;rr=r*(.45+.65*u);
    return[rr*Math.cos(a),-r*.12*u+r*.05*Math.sin(u*PI),rr*Math.sin(a),pick(['#ffc400','#ffb300','#ffd740','#ffab00'])];}
  if(type==='hyd'){
    var cs=Math.floor(R()*16),th=cs*2.39996,ph=Math.acos(1-cs/16*.95);
    var cx=r*.65*Math.sin(ph)*Math.cos(th),cy=r*.65*Math.cos(ph)+r*.3,cz=r*.65*Math.sin(ph)*Math.sin(th),d=r*.32,g=function(){return(R()+R()+R()-1.5)*d};
    return[cx+g(),cy+g(),cz+g(),pick(['#4fc3f7','#81d4fa','#ec6fb5','#f06292','#7e8cf0','#9fa8ff'])];}
  if(type==='lav'){var L=r*3.2,yy=t*L,w=r*.3*(1-t*.75),f;a=yy*14+R();f=R();return[w*Math.cos(a)*(.5+f),yy,w*Math.sin(a)*(.5+f),pick(['#b388ff','#9c6bff','#c9a8ff','#7c4dff','#d1b3ff'])];}
  if(R()<.1){var h=R();a=R()*2*PI;return[Math.cos(a)*r*.12*h,r*.15+h*r*.5,Math.sin(a)*r*.12*h,pick(['#ffd54f','#ff8f00'])];}
  var k2=Math.floor(R()*6),u2=R(),v2=(R()-.5)*2;a=k2/6*2*PI+v2*Math.pow(Math.sin(u2*PI),.7)*.3;rr=r*1.25*u2;
  return[rr*Math.cos(a),r*.7*Math.sin(u2*1.6)-r*.35*u2*u2,rr*Math.sin(a),u2<.25?pick(['#ffd54f','#ff9100']):(R()<.15?'#fff0f3':pick(['#e91e63','#ff2d6f','#ff5c8a','#d81b60']))];
}
function build(list){
  var P=new Float32Array(N*3),K=new Float32Array(N*3),idx=0,per=Math.floor(N/list.length),up=new THREE.Vector3(0,1,0);
  list.forEach(function(f,fi){
    var H=new THREE.Vector3(f[1],f[2],f[3]),B=new THREE.Vector3(0,-1.9,0),r=f[4];
    var q=new THREE.Quaternion().setFromUnitVectors(up,new THREE.Vector3(f[1]*.45,1,f[3]*.45+.15).normalize());
    var cnt=fi===list.length-1?N-idx:per,ns=Math.floor(cnt*.16),sg=fi%2?1:-1;
    for(var i=0;i<cnt;i++){var v,c;
      if(i<ns){var u=i/ns;v=B.clone().lerp(H,u);v.x+=Math.sin(u*PI)*.13*sg+(R()-.5)*.03;v.z+=(R()-.5)*.03;
        if(R()<.3&&u>.15&&u<.7){v.x+=sg*.22*Math.sin((u-.15)/.55*PI)*R();v.y+=.08*R();}
        c=new THREE.Color(pick(['#2e9a3f','#1c7a34','#3fb950','#1b5e20']));}
      else{var h=head(f[0],i-ns,cnt-ns,r);v=new THREE.Vector3(h[0],h[1],h[2]).applyQuaternion(q).add(H);c=new THREE.Color(h[3]);}
      v.toArray(P,idx*3);K[idx*3]=c.r;K[idx*3+1]=c.g;K[idx*3+2]=c.b;idx++;}
  });
  return[P,K];
}
var tri=function(t,r){return[[t,0,.95,0,r],[t,-.8,.25,.3,r],[t,.8,.35,.2,r]]};
var DEF={
 rose:function(){return build(tri('rose',.62))},
 hyd:function(){return build(tri('hyd',.6))},
 sun:function(){return build(tri('sun',.62))},
 lav:function(){return build([['lav',-.9,.15,0,.26],['lav',-.45,.4,.2,.26],['lav',0,.55,0,.26],['lav',.45,.4,.2,.26],['lav',.9,.15,0,.26]])},
 lily:function(){return build(tri('lily',.5))},
 mix:function(){return build([['sun',0,1.05,-.1,.5],['rose',-.8,.45,.2,.45],['hyd',.8,.5,.1,.46],['lily',-.3,-.05,.6,.4],['rose',.4,0,.6,.4]])}
};
DEF.heart=function(){var P=new Float32Array(N*3),K=new Float32Array(N*3),cols=['#ff1744','#ff3d6e','#ff6b9d','#ff8fb3','#d50032','#ff5c8a'];
for(var i=0;i<N;i++){var t=R()*2*PI,sh=R()<.35?1:Math.cbrt(R()),x=16*Math.pow(Math.sin(t),3),y=13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t);
P[i*3]=x*.115*sh;P[i*3+1]=(y+2.5)*.115*sh+.1;P[i*3+2]=(R()-.5)*3.6*sh*(1-Math.abs(x)/20);
var c=new THREE.Color(R()<.07?pick(['#fff3b0','#ffd76a','#ffffff']):pick(cols));K[i*3]=c.r;K[i*3+1]=c.g;K[i*3+2]=c.b}
return[P,K]};
var ALL=['rose','hyd','sun','lav','lily','mix'],cache={},keys=[],cur=0,timer=null,Tp,Tc,beat=false;
function get(k){return cache[k]||(cache[k]=DEF[k]())}
var cv=document.getElementById('c'),ren=new THREE.WebGLRenderer({canvas:cv,antialias:true});
ren.setPixelRatio(Math.min(window.devicePixelRatio||1,2));ren.setClearColor(0x07030a,1);
var scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(45,1,.1,50);cam.position.set(0,0,6.8);
function size(){var w=innerWidth,h=innerHeight;ren.setSize(w,h,false);cam.aspect=w/h;cam.fov=w<h?52:42;cam.updateProjectionMatrix()}
size();addEventListener('resize',size);
var sc=document.createElement('canvas');sc.width=sc.height=32;var cx=sc.getContext('2d'),gr=cx.createRadialGradient(16,16,0,16,16,16);
gr.addColorStop(0,'#fff');gr.addColorStop(.6,'#fff');gr.addColorStop(1,'rgba(255,255,255,0)');cx.fillStyle=gr;cx.fillRect(0,0,32,32);
var geo=new THREE.BufferGeometry(),pos=new Float32Array(N*3),col=new Float32Array(N*3),sp=new Float32Array(N);
for(var i=0;i<N;i++){var a=R()*2*PI,rd=3+R()*3;pos[i*3]=Math.cos(a)*rd;pos[i*3+1]=(R()-.5)*6;pos[i*3+2]=Math.sin(a)*rd;sp[i]=.018+R()*.07}
geo.setAttribute('position',new THREE.BufferAttribute(pos,3));geo.setAttribute('color',new THREE.BufferAttribute(col,3));
var mat=new THREE.PointsMaterial({size:.05,map:new THREE.CanvasTexture(sc),vertexColors:true,transparent:true,alphaTest:.25,depthWrite:false});
var grp=new THREE.Group();grp.position.y=.1;grp.add(new THREE.Points(geo,mat));scene.add(grp);
function next(){cur=(cur+1)%keys.length;var sc=get(keys[cur]);Tp=sc[0];Tc=sc[1]}
window.setScene=function(want){beat=want==='heart';clearInterval(timer);keys=want==='all'?ALL:want.split(',');cur=-1;next();if(keys.length>1)timer=setInterval(next,3600)};
cv.addEventListener('click',function(){if(keys.length>1)next()});
window.setScene(document.body.getAttribute('data-scene')||'all');
var last=performance.now(),t0=last;
function loop(now){
  var dt=Math.min((now-last)/16.67,3);last=now;var t=(now-t0)/1000;
  for(var i=0;i<N;i++){var k=sp[i]*dt,j=i*3;
    pos[j]+=(Tp[j]-pos[j])*k;pos[j+1]+=(Tp[j+1]-pos[j+1])*k;pos[j+2]+=(Tp[j+2]-pos[j+2])*k;
    col[j]+=(Tc[j]-col[j])*.06*dt;col[j+1]+=(Tc[j+1]-col[j+1])*.06*dt;col[j+2]+=(Tc[j+2]-col[j+2])*.06*dt;}
  geo.attributes.position.needsUpdate=true;geo.attributes.color.needsUpdate=true;
  grp.rotation.y=t*.45;grp.scale.setScalar(beat?1+.05*Math.sin(t*4):1);grp.rotation.x=.12+Math.sin(t*.6)*.05;
  ren.render(scene,cam);requestAnimationFrame(loop);
}
requestAnimationFrame(loop);
})();
