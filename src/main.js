
import * as THREE from 'three';
import './style.css';

const scene=new THREE.Scene(); scene.background=new THREE.Color(0x090909); scene.fog=new THREE.FogExp2(0x090909,.045);
const camera=new THREE.PerspectiveCamera(72,innerWidth/innerHeight,.08,90);
const renderer=new THREE.WebGLRenderer({antialias:false,powerPreference:'high-performance'});
renderer.setSize(innerWidth,innerHeight); renderer.setPixelRatio(Math.min(devicePixelRatio,1.35)); renderer.shadowMap.enabled=false; renderer.outputColorSpace=THREE.SRGBColorSpace; document.body.appendChild(renderer.domElement);
const ambient=new THREE.HemisphereLight(0x8a8173,0x17110d,.55);scene.add(ambient);
const lamp=new THREE.PointLight(0xffc78a,2.2,12);camera.add(lamp);scene.add(camera);
const mat=(c,rough=1)=>new THREE.MeshStandardMaterial({color:c,roughness:rough});
const wall=mat(0x39312b),floorMat=mat(0x29231e),wood=mat(0x493323),metal=mat(0x514c45,.8),blood=mat(0x50120f),paper=mat(0x95836b);
const player={pos:new THREE.Vector3(0,1.65,7),yaw:Math.PI,pitch:0, crouch:false, speed:3.1, noise:0, hidden:false,health:100};
camera.position.copy(player.pos);
function box(x,y,z,sx,sy,sz,m){let o=new THREE.Mesh(new THREE.BoxGeometry(sx,sy,sz),m);o.position.set(x,y,z);scene.add(o);return o}
function room(cx,cz,w,d){box(cx,-.12,cz,w,.24,d,floorMat);box(cx,3,cz,w,.22,d,wall);box(cx,1.5,cz-d/2,w,3,.2,wall);box(cx,1.5,cz+d/2,w,3,.2,wall);box(cx-w/2,1.5,cz,.2,3,d,wall);box(cx+w/2,1.5,cz,.2,3,d,wall);
for(let i=0;i<Math.floor(w/2);i++){let plank=box(cx-w/2+1+i*2,.012,cz,.025,.025,d,wood);plank.material=wood}
}
room(0,0,14,16);room(0,-18,14,18);room(0,18,14,18);
 // corridors and door gaps
box(0,1.5,-9,5,3,.2,wall);box(0,1.5,9,5,3,.2,wall);
for(let f of [-1,0,1]){for(let i=0;i<7;i++){let x=-5+i*1.6,z=f*18+(Math.random()-.5)*10; if(Math.abs(z)<1)continue;box(x,.55,z,.7,1.1,.65,wood);box(x,.1,z,.78,.15,.72,metal)}
 for(let i=0;i<4;i++){let x=(Math.random()-.5)*10,z=f*18+(Math.random()-.5)*12;let l=new THREE.PointLight(0xffa65c,.45,6);l.position.set(x,2.65,z);scene.add(l);let bulb=new THREE.Mesh(new THREE.SphereGeometry(.08,6,5),mat(0x9b6740));bulb.position.copy(l.position);scene.add(bulb)}
}
 // stairs between floors represented as climbable ramps/landing
const stair=box(5,1.5,0,2,3,7,wood);stair.rotation.z=-.16;
for(let i=0;i<8;i++)box(5,0.2+i*.32,-3+i*.8,2.5,.25,.8,wood);
 // entrance gate and five barrier props
box(0,1.5,-7.75,5,3,.3,metal);
const locks=['RUSTY KEY','4-DIGIT CODE','BOLT CUTTERS','CROWBAR','FUSE'];
const lockMeshes=[];
for(let i=0;i<5;i++){let m=box(-1.8+i*.9,1.5,-7.52,.48,.7,.13,i===3?wood:metal);lockMeshes.push(m)}
 // furniture, hiding spots, hazards
const hides=[];for(let i=0;i<5;i++){let x=-5+i*2.5,z=3+(i%2)*2;box(x,1,z,1.1,2,.8,wood);hides.push(new THREE.Vector3(x,0,z))}
const glass=box(-2,.05,-1,1.5,.08,1.2,mat(0x53616a,.2));glass.rotation.y=.3;
for(let i=0;i<4;i++){let t=box((Math.random()-.5)*9,.08,(Math.random()-.5)*12,.7,.12,.7,metal);t.userData.trap=true}
 // props and collectible items
const itemDefs=[['Rusty Key',0x9b7041],['Bolt Cutters',0x77716a],['Crowbar',0x8d3425],['Fuse',0xd5b64b],['Screwdriver',0xc45b24],['Safe Key',0xbca56a],['Battery',0x536e53],['Pliers',0x707070],['Meat Piece',0x6c1714],['Sound Trap',0x9d8b65],['Torn Note',0xd0c4a9]];
const items=[];const positions=[[-4,0,4],[3,0,4],[-5,0,-3],[4,0,-4],[-4,0,-19],[4,0,-20],[-3,0,18],[3,0,20],[0,0,3],[2,0,-17],[-5,0,20]];
itemDefs.forEach((d,i)=>{let g=new THREE.Mesh(new THREE.BoxGeometry(.25,.18,.35),mat(d[1]));g.position.set(...positions[i]);g.position.y=.35;g.userData.item=d[0];scene.add(g);items.push(g)});
 // Warden low-poly grotesque silhouette
const enemy=new THREE.Group();scene.add(enemy);
let torso=new THREE.Mesh(new THREE.CapsuleGeometry(.38,.95,3,6),mat(0x55413b));torso.position.y=1.2;enemy.add(torso);
let head=new THREE.Mesh(new THREE.SphereGeometry(.32,7,6),mat(0x827466));head.position.y=2;enemy.add(head);
let blind=new THREE.Mesh(new THREE.BoxGeometry(.58,.16,.13),mat(0x171313));blind.position.set(0,2.02,.25);enemy.add(blind);
let pipe=new THREE.Mesh(new THREE.CylinderGeometry(.045,.06,1.4,5),metal);pipe.position.set(.48,1.1,.1);pipe.rotation.z=-.3;enemy.add(pipe);
for(let s of [-1,1]){let leg=new THREE.Mesh(new THREE.CylinderGeometry(.11,.14,.85,5),mat(0x302724));leg.position.set(s*.2,.4,0);enemy.add(leg)}
enemy.position.set(4,0,-16);
const inv=[null,null,null];let selected=0,day=1,started=false,gameOver=false,enemyState='patrol',lastNoise=null,lastSeen=null,enemySpeed=1.25,noiseClock=0;
const $=id=>document.getElementById(id);const msg=t=>{$('message').textContent=t;clearTimeout(msg.timer);msg.timer=setTimeout(()=>$('message').textContent='',2200)};
function refreshInv(){document.querySelectorAll('.slot').forEach((b,i)=>b.textContent=inv[i]||'EMPTY');document.querySelectorAll('.slot').forEach((b,i)=>b.classList.toggle('selected',i===selected))}
function addItem(name){let i=inv.indexOf(null);if(i<0){msg('POCKETS FULL — DROP AN ITEM');return false}inv[i]=name;refreshInv();msg(name.toUpperCase()+' ACQUIRED');return true}
function noise(pos,radius=8){lastNoise=pos.clone();noiseClock=3;enemyState='investigate';msg('SOMETHING HEARD THAT…');}
function nearestItem(){let best=null,dist=2.2;for(let it of items){if(!it.visible)continue;let d=it.position.distanceTo(player.pos);if(d<dist){dist=d;best=it}}return best}
function nearHide(){return hides.find(h=>h.distanceTo(player.pos)<1.8)}
function interact(){if(!started||gameOver)return;let it=nearestItem();if(it){if(it.userData.item==='Torn Note'){msg('NOTE: 4-DIGIT CODE — 1974');addItem('Code: 1974')}else addItem(it.userData.item);it.visible=false;noise(player.pos,3);return}
let h=nearHide();if(h){player.hidden=!player.hidden;msg(player.hidden?'HIDDEN — HOLD BREATH':'YOU LEFT THE HIDING PLACE');$('breath').classList.toggle('hidden',!player.hidden);return}
if(player.pos.z<-6.5&&player.pos.z>-9){let required=['Rusty Key','Code: 1974','Bolt Cutters','Crowbar','Fuse'];let missing=required.filter(x=>!inv.includes(x));if(!missing.length){$('ending').classList.remove('hidden');gameOver=true}else msg('LOCKED: '+missing.join(' / '));return}
let trap=scene.children.find(o=>o.userData.trap&&o.position.distanceTo(player.pos)<1);if(trap){msg('TRAP DISABLED');trap.userData.trap=false;trap.material=wood;return}
msg('NOTHING TO INTERACT WITH')}
function drop(){if(inv[selected]){let n=inv[selected];inv[selected]=null;let g=new THREE.Mesh(new THREE.BoxGeometry(.25,.18,.3),mat(0x9a7a54));g.position.copy(player.pos);g.position.y=.3;g.userData.item=n;scene.add(g);items.push(g);refreshInv();noise(player.pos,12)}}
document.querySelectorAll('.slot').forEach(b=>b.onclick=()=>{selected=+b.dataset.slot;refreshInv()});
$('interact').onclick=interact;$('drop').onclick=drop;$('crouch').onclick=()=>{player.crouch=!player.crouch;camera.position.y=player.crouch?1.05:1.65;$('crouch').textContent=player.crouch?'STAND':'CROUCH'};
$('behind').onclick=()=>{player.yaw+=Math.PI;camera.rotation.set(player.pitch,player.yaw,0,'YXZ')};
$('breath').onpointerdown=()=>{player.holding=true};$('breath').onpointerup=()=>{player.holding=false};
let move={x:0,y:0},lookTouch=null,keys={};
const stick=$('stick'),nub=$('nub');stick.onpointerdown=e=>{stick.setPointerCapture(e.pointerId);stick._id=e.pointerId;stickMove(e)};
stick.onpointermove=e=>{if(e.pointerId===stick._id)stickMove(e)};stick.onpointerup=()=>{move={x:0,y:0};nub.style.transform='translate(0,0)'};
function stickMove(e){let r=stick.getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2),len=Math.hypot(dx,dy),k=Math.min(1,48/(len||1));move={x:dx*k/48,y:dy*k/48};nub.style.transform=`translate(${move.x*38}px,${move.y*38}px)`}
renderer.domElement.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'){lookTouch={x:e.clientX,y:e.clientY};renderer.domElement.setPointerCapture(e.pointerId)}else if(e.clientX>innerWidth*.35)lookTouch={x:e.clientX,y:e.clientY}});
renderer.domElement.addEventListener('pointermove',e=>{if(!lookTouch)return;let dx=e.clientX-lookTouch.x,dy=e.clientY-lookTouch.y;lookTouch={x:e.clientX,y:e.clientY};player.yaw-=dx*.0045;player.pitch=Math.max(-1.25,Math.min(1.25,player.pitch-dy*.0035));camera.rotation.set(player.pitch,player.yaw,0,'YXZ')});
renderer.domElement.addEventListener('pointerup',()=>lookTouch=null);
addEventListener('keydown',e=>{keys[e.code]=true;if(e.code==='KeyE')interact();if(e.code==='KeyC')$('crouch').click();if(e.code==='KeyQ')$('behind').click();if(e.code==='Space')drop()});addEventListener('keyup',e=>keys[e.code]=false);
function capture(){if(gameOver)return;gameOver=true;try{navigator.vibrate?.([180,80,400,80,600])}catch{}$('caught').classList.remove('hidden');$('daytext').textContent='DAY '+Math.min(day+1,5); }
$('wake').onclick=()=>{day++;if(day>5){day=5;msg('LAST DAY. NO MORE CHANCES.')}player.pos.set(0,1.65,7);camera.position.copy(player.pos);enemy.position.set(4,0,-16);enemyState='patrol';player.hidden=false;gameOver=false;$('caught').classList.add('hidden');$('breath').classList.add('hidden');$('day').textContent='DAY '+day+' / 5';};
$('again').onclick=()=>location.reload();
$('start').onclick=()=>{$('overlay').classList.add('hidden');$('loading').style.display='none';started=true;};
function movePlayer(dt){let f=(keys.KeyW||keys.ArrowUp?-1:0)+(keys.KeyS||keys.ArrowDown?1:0)-move.y, s=(keys.KeyD||keys.ArrowRight?1:0)-(keys.KeyA||keys.ArrowLeft?1:0)+move.x;let v=new THREE.Vector3(s,0,f);if(v.length()>1)v.normalize();let speed=player.crouch?1.05:3.1;if(!player.hidden){let dx=(Math.sin(player.yaw)*v.z+Math.cos(player.yaw)*v.x)*speed*dt,dz=(Math.cos(player.yaw)*v.z-Math.sin(player.yaw)*v.x)*speed*dt;let nx=player.pos.x+dx,nz=player.pos.z+dz;if(Math.abs(nx)<6.7&&Math.abs(nz)<26){player.pos.x=nx;player.pos.z=nz}camera.position.set(player.pos.x,player.crouch?1.05:1.65,player.pos.z);if(v.length()>.1){player.noise+=dt*(player.crouch?.2:1);if(player.noise>.7){noise(player.pos,player.crouch?1:8);player.noise=0}}}}
function enemyAI(dt){if(gameOver)return;let dist=enemy.position.distanceTo(player.pos);if(!player.hidden&&dist<8){let dir=new THREE.Vector3().subVectors(player.pos,enemy.position).normalize();let forward=new THREE.Vector3(Math.sin(player.yaw),0,Math.cos(player.yaw));if(dir.dot(forward)>.45||dist<3.2){enemyState='chase';lastSeen=player.pos.clone()}}
let target;if(enemyState==='chase'){target=player.hidden?lastNoise:player.pos;if(dist<1.25&&!player.hidden){capture();return}enemySpeed=2.65}else if(enemyState==='investigate'&&lastNoise){target=lastNoise;enemySpeed=1.75;if(dist<1.5)enemyState='patrol'}else{target=new THREE.Vector3(Math.sin(Date.now()/3200)*4,0,-16+Math.cos(Date.now()/4100)*5);enemySpeed=1.05}
if(target){let d=new THREE.Vector3().subVectors(target,enemy.position);d.y=0;if(d.length()>.35){d.normalize();enemy.position.addScaledVector(d,enemySpeed*dt);enemy.rotation.y=Math.atan2(d.x,d.z)}}
if(noiseClock>0){noiseClock-=dt;if(noiseClock<=0&&enemyState==='investigate')enemyState='patrol'}
}
function animate(){requestAnimationFrame(animate);let dt=Math.min(clock.getDelta(),.04);if(started&&!gameOver){movePlayer(dt);enemyAI(dt);lamp.intensity=1.8+Math.sin(Date.now()/130)*.25;let b=Math.max(0,Math.floor(5-(Date.now()/1000%60)/12));$('battery').textContent='▰'.repeat(b)+'▱'.repeat(5-b);$('floor').textContent=player.pos.z>10?'ATTIC':player.pos.z<-10?'BASEMENT':'GROUND FLOOR'}renderer.render(scene,camera)}
const clock=new THREE.Clock();addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);renderer.setPixelRatio(Math.min(devicePixelRatio,1.35))});refreshInv();animate();
