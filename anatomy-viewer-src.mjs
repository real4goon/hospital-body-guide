import * as THREE from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js';
import catalog from 'open-anatomy-3d/catalog.json';
import {GROUPS,REGION_NAMES,groupForRegion,destination,surfaceDestination} from './anatomy-regions.mjs';
import {maleSurfacePoint} from './anatomy-display.mjs';

const el=id=>document.getElementById(id),shell=el('anatomy-explorer'),host=el('anatomy-canvas');
const status=el('anatomy-status'),label=el('anatomy-hover'),dialog=el('explorer-dialog');
const byKey=Object.fromEntries(catalog.map(x=>[x.key,x]));
const state={sex:'male',layer:'body',group:'all',selected:'',organ:'',side:'',label:'',loaded:false,interaction:'rotate'};
let renderer,controls,camera,scene,currentModel,height=1.75,animation=null,frame=0,visible=true,hovered=null;
let selectedMesh=null,down=null,loadSerial=0,lastAngle=0,pendingBounds=null;
let lungTemplatePromise=null,pickMeshes=[],pickedPoint=null;
const cache=new Map(),boxes=new Map(),ray=new THREE.Raycaster(),mouse=new THREE.Vector2();
const reducedMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const originalParent=shell.parentNode,placeholder=document.createComment('3D explorer home');
originalParent.insertBefore(placeholder,shell);
function say(text){status.textContent=text;}
function updateControls(){
 shell.dataset.group=state.group;shell.dataset.layer=state.layer;shell.dataset.sex=state.sex;
 shell.querySelectorAll('[data-focus-group]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.focusGroup===state.group)));
 shell.querySelectorAll('[data-anatomy-layer]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.anatomyLayer===state.layer)));
 shell.querySelectorAll('[data-anatomy-sex]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.anatomySex===state.sex)));
 el('anatomy-path').textContent=state.group==='all'?'전신 · 큰 구역부터 선택하세요':`전신 / ${GROUPS[state.group].label} 확대`;
 const keys=state.group==='all'?[]:GROUPS[state.group].regions;
 el('anatomy-region-choices').innerHTML=state.group==='all'?Object.entries(GROUPS).filter(([k])=>k!=='all').map(([k,g])=>`<button type="button" data-focus-group="${k}">${g.label} ↗</button>`).join(''):keys.map(k=>`<button type="button" data-region="${k}" aria-pressed="${state.selected===k}">${REGION_NAMES[k]}</button>`).join('');
 el('anatomy-choice-title').textContent=state.group==='all'?'모형을 누르면 바로 열립니다':'이름으로 바로 선택';
 el('anatomy-choice-guide').hidden=true;
 shell.querySelectorAll('[data-interaction]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.interaction===state.interaction)));
 const selectedHere=state.selected&&(state.group==='all'||keys.includes(state.selected));
 el('anatomy-read').disabled=!selectedHere;
 el('anatomy-read').textContent=selectedHere?`${state.label||REGION_NAMES[state.selected]} 자료 다시 보기`:'부위를 누르면 바로 자료가 열립니다';
 el('anatomy-selected').textContent=selectedHere?`선택: ${state.label||REGION_NAMES[state.selected]}${state.side==='left'?' · 환자 왼쪽':state.side==='right'?' · 환자 오른쪽':''}`:'모형을 한 번 누르면 자료가 바로 열립니다. 이름 버튼으로 골라도 됩니다.';
}
function requestFrame(){if(!frame)frame=requestAnimationFrame(draw);}
function draw(now){
 frame=0;if(!renderer||!visible||document.hidden)return;
 if(animation){
  const t=Math.min(1,(now-animation.start)/animation.duration),e=1-Math.pow(1-t,3);
  camera.position.lerpVectors(animation.fromCamera,animation.camera,e);
  controls.target.lerpVectors(animation.fromTarget,animation.target,e);
  if(t===1)animation=null;
 }
 const moved=controls.update();renderer.render(scene,camera);
 const offset=camera.position.clone().sub(controls.target),angle=Math.atan2(offset.x,offset.z);
 if(Math.abs(angle-lastAngle)>.025){lastAngle=angle;const degrees=Math.round(THREE.MathUtils.radToDeg(angle));host.dataset.azimuth=String(degrees);el('anatomy-orientation').textContent=`${Math.abs(degrees)<40?'앞면':Math.abs(degrees)>140?'뒷면':degrees>0?'환자의 왼쪽 면':'환자의 오른쪽 면'} · 드래그로 자유 회전`;}
 host.dataset.distance=camera.position.distanceTo(controls.target).toFixed(3);
 const marker=el('anatomy-picked-marker');
 if(pickedPoint&&state.selected&&state.group===groupForRegion(state.selected)){const p=pickedPoint.clone().project(camera);marker.hidden=p.z>1||p.z< -1||Math.abs(p.x)>1||Math.abs(p.y)>1;marker.style.left=((p.x+1)/2*host.clientWidth)+'px';marker.style.top=((1-p.y)/2*host.clientHeight)+'px';}else marker.hidden=true;
 if(animation||moved)requestFrame();
}
function fit(box,direction=null){
 if(!camera||box.isEmpty())return;
 const center=box.getCenter(new THREE.Vector3());
 const vfov=THREE.MathUtils.degToRad(camera.fov),hfov=2*Math.atan(Math.tan(vfov/2)*camera.aspect);
 const dir=direction?direction.clone().normalize():camera.position.clone().sub(controls.target).normalize();
 if(dir.lengthSq()===0)dir.set(0,0,1);
 const right=new THREE.Vector3().crossVectors(camera.up,dir).normalize();if(right.lengthSq()<.01)right.set(1,0,0);const up=new THREE.Vector3().crossVectors(dir,right).normalize();let distance=.18;
 for(const x of [box.min.x,box.max.x])for(const y of [box.min.y,box.max.y])for(const z of [box.min.z,box.max.z]){const delta=new THREE.Vector3(x,y,z).sub(center),depth=delta.dot(dir);distance=Math.max(distance,depth+Math.abs(delta.dot(up))/Math.tan(vfov/2),depth+Math.abs(delta.dot(right))/Math.tan(hfov/2));}
 distance=distance*1.10+.025;
 const pos=center.clone().addScaledVector(dir,Math.max(.18,distance));
 animation={start:performance.now(),duration:reducedMotion?1:620,fromCamera:camera.position.clone(),fromTarget:controls.target.clone(),camera:pos,target:center};
 pendingBounds=box.clone();requestFrame();
}
function groupBox(group){
 if(!currentModel)return new THREE.Box3();
 if(group==='all')return boxes.get('whole').clone();
 const result=new THREE.Box3();
 for(const[key,b]of boxes){const d=destination(key);if(d&&groupForRegion(d.region)===group)result.union(b);}
 if(result.isEmpty())return boxes.get('whole').clone();
 return result;
}
function setGroup(group,focus=true){
 if(!GROUPS[group])return;state.group=group;updateControls();
 if(focus&&state.loaded)fit(groupBox(group));
 if(state.loaded)say(group==='all'?'모형의 부위를 한 번 누르면 그림과 용어가 바로 열립니다.':`${GROUPS[group].label} 확대 보기입니다. 모형이나 부위 이름을 누르면 자료가 열립니다.`);
}
function setHighlight(mesh,kind){
 if(!mesh?.material?.emissive)return;
 mesh.material.emissive.set(kind==='selected'?'#b3264a':kind==='hover'?'#aa5368':'#000000');
 mesh.material.emissiveIntensity=kind==='none'?0:kind==='selected'?.32:.2;
}
function clearHover(){if(hovered&&hovered!==selectedMesh)setHighlight(hovered,'none');hovered=null;}
function applyLayer(){
 if(!currentModel)return;
 pickMeshes=[];if(selectedMesh)setHighlight(selectedMesh,'none');clearHover();selectedMesh=null;
 currentModel.traverse(n=>{if(!n.isMesh)return;const system=n.userData.system,m=n.material;
  n.visible=!n.userData.airwayOnly&&(state.layer==='body'?system==='skin':state.layer==='bones'?system==='skeleton':state.layer==='muscles'?system==='muscles'||system==='skeleton':system==='organs'||system==='skeleton');
  m.transparent=state.layer==='organs'&&system==='skeleton';m.opacity=m.transparent?.11:1;m.depthWrite=!m.transparent;
  if(system==='skin'){m.color.set('#d9b9ae');m.roughness=.72;m.metalness=0;}
  m.needsUpdate=true;
  if(n.visible&&!(state.layer==='organs'&&system==='skeleton'))pickMeshes.push(n);
 });requestFrame();
}
function setLayer(layer){if(!['body','bones','muscles','organs'].includes(layer))return;state.layer=layer;applyLayer();updateControls();say(`${{body:'몸 표면',bones:'뼈·관절',muscles:'근육',organs:'장기'}[layer]} 보기입니다. 드래그하면 회전합니다.`);}
function meshFromHit(event){
 if(!state.loaded)return null;const r=host.getBoundingClientRect();
 mouse.set(((event.clientX-r.left)/r.width)*2-1,-((event.clientY-r.top)/r.height)*2+1);ray.setFromCamera(mouse,camera);
 const hits=ray.intersectObjects(pickMeshes,false);
 return hits[0]||null;
}
function hitDestination(hit){
 if(hit.object.userData.system==='skin')return surfaceDestination(hit.point,height,state.sex,camera.position.z<controls.target.z);
 return destination(hit.object.name)||surfaceDestination(hit.point,height,state.sex,camera.position.z<controls.target.z);
}
function selectHit(hit){
 const d=hitDestination(hit);if(!d)return;
 if(selectedMesh)setHighlight(selectedMesh,'none');selectedMesh=hit.object;setHighlight(selectedMesh,'selected');
 window.selectAtlasStructure(d.region,d.organ,d.side);
 pickedPoint=hit.point.clone();label.textContent=`${d.label} 선택됨 · 관련 자료를 열었습니다.`;requestFrame();
}
async function loadModel(sex){
 const serial=++loadSerial;state.loaded=false;state.sex=sex;updateControls();host.setAttribute('aria-busy','true');say(`${sex==='male'?'남성':'여성'} 3D 모형을 불러오는 중입니다…`);
 try{
  if(!cache.has(sex)){
   const loader=new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
   const gltf=await loader.loadAsync(`anatomy-${sex}.glb`,e=>{if(serial===loadSerial&&e.total)say(`3D 모형을 불러오는 중 · ${Math.round(e.loaded/e.total*100)}%`);});
   gltf.scene.traverse(n=>{if(n.isMesh){n.material=n.material.clone();let k=n;while(k&&!byKey[k.name])k=k.parent;n.userData.system=byKey[k?.name]?.system||n.parent?.name||'';n.material.color.set(byKey[k?.name]?.color||'#d6c8bd');n.material.side=THREE.DoubleSide;n.material.roughness=.65;n.material.metalness=0;if(k&&k!==n)n.name=k.name;n.frustumCulled=true;}});
   // The upstream "lung" meshes are airway/vascular trees, not outer lung surfaces.
   // Add the five HRA lobe surfaces and fit their display bounds to this reference body.
   gltf.scene.updateMatrixWorld(true);
   let adjusted=0;
   if(sex==='male')gltf.scene.traverse(n=>{if(n.isMesh&&n.userData.system==='skin'){n.geometry=n.geometry.clone();const source=n.geometry.getAttribute('position'),positions=new THREE.Float32BufferAttribute(new Float32Array(source.count*3),3),inverse=n.matrixWorld.clone().invert();for(let i=0;i<source.count;i++){const world=new THREE.Vector3().fromBufferAttribute(source,i).applyMatrix4(n.matrixWorld),next=maleSurfacePoint(world),local=new THREE.Vector3(next.x,next.y,next.z).applyMatrix4(inverse);positions.setXYZ(i,local.x,local.y,local.z);if(Math.abs(next.x-world.x)+Math.abs(next.y-world.y)+Math.abs(next.z-world.z)>1e-7)adjusted++;}n.geometry.setAttribute('position',positions);n.geometry.deleteAttribute('normal');n.geometry.computeVertexNormals();n.geometry.computeBoundingBox();n.geometry.computeBoundingSphere();}});
   gltf.scene.userData.displayAdjusted=adjusted;
   const airwayBounds=new THREE.Box3();
   for(const key of ['lung_l','lung_r']){const n=gltf.scene.getObjectByName(key);if(n){airwayBounds.union(new THREE.Box3().setFromObject(n));n.traverse(m=>{if(m.isMesh)m.userData.airwayOnly=true;});}}
   const bodyBounds=new THREE.Box3().setFromObject(gltf.scene.getObjectByName('skin'));
   if(!lungTemplatePromise)lungTemplatePromise=new GLTFLoader().loadAsync('lung-surfaces.glb').catch(error=>{lungTemplatePromise=null;throw error;});
   const lobes=(await lungTemplatePromise).scene.clone(true),sourceBounds=new THREE.Box3().setFromObject(lobes),sourceSize=sourceBounds.getSize(new THREE.Vector3());
   const targetSize=airwayBounds.getSize(new THREE.Vector3());targetSize.x*=1.12;targetSize.y=(bodyBounds.max.y-bodyBounds.min.y)*.163;targetSize.z*=.95;
   const targetCenter=airwayBounds.getCenter(new THREE.Vector3());targetCenter.y=airwayBounds.max.y-targetSize.y/2;
   lobes.scale.copy(targetSize).divide(sourceSize);lobes.position.copy(targetCenter).sub(sourceBounds.getCenter(new THREE.Vector3()).multiply(lobes.scale));
   lobes.traverse(n=>{if(n.isMesh){n.userData.system='organs';n.material=n.material.clone();n.material.color.set(n.name.endsWith('upper')?'#dfa19e':n.name.endsWith('middle')?'#d48d88':'#d09691');n.material.side=THREE.DoubleSide;n.material.roughness=.7;n.material.metalness=0;}});
   gltf.scene.add(lobes);
   cache.set(sex,gltf.scene);
  }
  if(serial!==loadSerial)return;if(currentModel)scene.remove(currentModel);currentModel=cache.get(sex);scene.add(currentModel);currentModel.updateMatrixWorld(true);
  boxes.clear();currentModel.traverse(n=>{if(n.isMesh)boxes.set(n.name,new THREE.Box3().setFromObject(n));});
  const whole=boxes.get('skin')||new THREE.Box3().setFromObject(currentModel);boxes.set('whole',whole);height=whole.max.y-whole.min.y;
  state.loaded=true;host.setAttribute('aria-busy','false');host.dataset.model=sex;host.dataset.displayAdjusted=String(currentModel.userData.displayAdjusted||0);host.dataset.meshes=String(boxes.size-1);applyLayer();setGroup(state.group);host.classList.add('is-ready');
  el('anatomy-retry').hidden=true;
 }catch(error){if(serial!==loadSerial)return;host.setAttribute('aria-busy','false');host.dataset.error='load';say('3D 모형을 불러오지 못했습니다. 다시 시도하거나 아래 부위 이름으로 자료를 선택하세요.');el('anatomy-retry').hidden=false;console.error('Anatomy model load failed',error);}
}
function resize(){
 if(!renderer)return;const r=host.getBoundingClientRect();if(!r.width||!r.height)return;const changed=Math.abs(camera.aspect-r.width/r.height)>.02;renderer.setSize(r.width,r.height,false);camera.aspect=r.width/r.height;camera.updateProjectionMatrix();if(changed&&state.loaded)fit(pendingBounds||groupBox(state.group));requestFrame();
}
function panModel(dx,dy){if(!camera)return;animation=null;const pixels=2*camera.position.distanceTo(controls.target)*Math.tan(THREE.MathUtils.degToRad(camera.fov/2))/Math.max(host.clientHeight,1),delta=new THREE.Vector3(dx*pixels,dy*pixels,0).applyQuaternion(camera.quaternion);camera.position.sub(delta);controls.target.sub(delta);controls.update();requestFrame();}
function chooseRegion(detail){
 state.selected=detail.region;state.organ=detail.organ||'';state.side=detail.side||'';state.label=detail.label||REGION_NAMES[detail.region];
 state.group=groupForRegion(detail.region);updateControls();el('anatomy-picked').textContent=`✓ ${state.label}${state.side==='left'?' · 환자 왼쪽':state.side==='right'?' · 환자 오른쪽':''} 선택됨`;el('anatomy-picked').hidden=false;
 label.textContent=`${state.label} 선택됨 · 관련 자료를 열었습니다.`;
 if(state.loaded){const regionBox=new THREE.Box3();for(const[key,b]of boxes){const d=destination(key);if(d?.region===detail.region&&(!detail.side||!d.side||d.side===detail.side))regionBox.union(b);}
  const focusBox=regionBox.isEmpty()?groupBox(state.group):regionBox;pickedPoint=focusBox.getCenter(new THREE.Vector3());fit(focusBox);
 }
}
function openExpanded(){if(dialog.open)return;el('explorer-dialog-content').append(shell);dialog.showModal();el('anatomy-expand').hidden=true;el('anatomy-collapse').hidden=false;el('anatomy-collapse').focus();resize();if(state.loaded)fit(groupBox(state.group));}
function restoreInline(){if(shell.parentNode===el('explorer-dialog-content'))placeholder.after(shell);el('anatomy-expand').hidden=false;el('anatomy-collapse').hidden=true;resize();if(state.loaded)fit(groupBox(state.group));}
dialog.addEventListener('close',restoreInline);
document.addEventListener('atlas-region-selected',e=>chooseRegion(e.detail));
shell.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 if(b.dataset.focusGroup){globalThis.BodyGuideReader?.close({focus:false});setGroup(b.dataset.focusGroup);}
 if(b.dataset.anatomyLayer)setLayer(b.dataset.anatomyLayer);
 if(b.dataset.anatomySex&&b.dataset.anatomySex!==state.sex)loadModel(b.dataset.anatomySex);
 if(b.dataset.camera){const dirs={front:new THREE.Vector3(0,0,1),back:new THREE.Vector3(0,0,-1),left:new THREE.Vector3(1,0,0),right:new THREE.Vector3(-1,0,0)};fit(groupBox(state.group),dirs[b.dataset.camera]);}
 if(b.id==='anatomy-home'){globalThis.BodyGuideReader?.close({focus:false});setGroup('all',false);fit(groupBox('all'),new THREE.Vector3(0,0,1));}
 if(b.id==='anatomy-fit')fit(pendingBounds||groupBox(state.group));
 if(b.dataset.interaction){state.interaction=b.dataset.interaction;if(controls){controls.mouseButtons.LEFT=state.interaction==='pan'?THREE.MOUSE.PAN:THREE.MOUSE.ROTATE;controls.touches.ONE=state.interaction==='pan'?THREE.TOUCH.PAN:THREE.TOUCH.ROTATE;}updateControls();say(state.interaction==='pan'?'이동 모드: 모형을 끌어 위·아래·좌우 위치를 옮기세요.':'회전 모드: 모형을 끌어 돌려보세요.');}
 if(b.dataset.pan){const moves={up:[0,70],down:[0,-70],left:[-70,0],right:[70,0]};panModel(...moves[b.dataset.pan]);}
 if(b.dataset.zoom&&camera){animation=null;const v=camera.position.clone().sub(controls.target),distance=THREE.MathUtils.clamp(v.length()*Number(b.dataset.zoom),controls.minDistance,controls.maxDistance);camera.position.copy(controls.target).add(v.normalize().multiplyScalar(distance));controls.update();requestFrame();}
 if(b.id==='anatomy-expand')openExpanded();if(b.id==='anatomy-collapse')dialog.close();
 if(b.id==='anatomy-retry')loadModel(state.sex);
 if(b.id==='anatomy-read'){if(globalThis.BodyGuideReader){globalThis.BodyGuideReader.open();return;}if(dialog.open)dialog.close();el('material-workspace').scrollIntoView({behavior:reducedMotion?'instant':'smooth',block:'start'});el('region-title').focus({preventScroll:true});}
});
document.addEventListener('click',e=>{if(e.target.closest('[data-return-3d]')){if(globalThis.BodyGuideReader){globalThis.BodyGuideReader.close();return;}shell.scrollIntoView({behavior:reducedMotion?'instant':'smooth',block:'start'});el('anatomy-home').focus({preventScroll:true});}});
updateControls();
try{
 renderer=new THREE.WebGLRenderer({antialias:true,alpha:true,powerPreference:'high-performance'});
 renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.6));renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.32;
 renderer.domElement.tabIndex=0;renderer.domElement.setAttribute('aria-label','회전 가능한 3D 인체. 화살표 키로 회전, 더하기·빼기로 확대·축소, Home으로 전신 보기');host.prepend(renderer.domElement);
 scene=new THREE.Scene();scene.add(new THREE.HemisphereLight('#ffffff','#b5a3a5',2.5));
 const key=new THREE.DirectionalLight('#fff5ed',3.1);key.position.set(2,3,4);scene.add(key);const fill=new THREE.DirectionalLight('#e1eaff',2.1);fill.position.set(-3,1,-3);scene.add(fill);
 camera=new THREE.PerspectiveCamera(35,1,.008,30);camera.position.set(0,.88,3.3);
 controls=new OrbitControls(camera,renderer.domElement);controls.target.set(0,.85,0);controls.enableDamping=true;controls.dampingFactor=.12;controls.minDistance=.12;controls.maxDistance=7;controls.minPolarAngle=.05;controls.maxPolarAngle=Math.PI-.05;controls.enablePan=true;
 controls.enableZoom=true;controls.zoomToCursor=true;controls.zoomSpeed=.75;controls.screenSpacePanning=true;controls.touches={ONE:THREE.TOUCH.ROTATE,TWO:THREE.TOUCH.DOLLY_PAN};
 renderer.domElement.addEventListener('wheel',e=>{animation=null;if(!e.shiftKey)return;e.preventDefault();e.stopImmediatePropagation();panModel(-e.deltaX,e.deltaY*.6);},{passive:false,capture:true});
 controls.addEventListener('start',()=>{animation=null;});controls.addEventListener('change',requestFrame);
 renderer.domElement.addEventListener('pointerdown',e=>{if(!e.isPrimary){down=null;return;}down={x:e.clientX,y:e.clientY,time:performance.now(),id:e.pointerId};});
 renderer.domElement.addEventListener('pointermove',e=>{if(down)return;const h=meshFromHit(e);clearHover();if(h){hovered=h.object;if(hovered!==selectedMesh&&h.object.userData.system!=='skin')setHighlight(hovered,'hover');const d=hitDestination(h);label.textContent=d?`${d.label}${d.side==='left'?' · 환자 왼쪽':d.side==='right'?' · 환자 오른쪽':''} · 눌러서 자료 보기`:'드래그로 회전하세요.';}requestFrame();});
 renderer.domElement.addEventListener('pointerup',e=>{const p=down;down=null;if(!p||p.id!==e.pointerId||Math.hypot(e.clientX-p.x,e.clientY-p.y)>7||performance.now()-p.time>650)return;const h=meshFromHit(e);if(h)selectHit(h);});
 renderer.domElement.addEventListener('pointercancel',()=>{down=null;});renderer.domElement.addEventListener('pointerleave',()=>{clearHover();requestFrame();});
 renderer.domElement.addEventListener('keydown',e=>{if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','+','=','-','Home'].includes(e.key)){e.preventDefault();animation=null;const s=new THREE.Spherical().setFromVector3(camera.position.clone().sub(controls.target));if(e.key==='ArrowLeft')s.theta-=.22;if(e.key==='ArrowRight')s.theta+=.22;if(e.key==='ArrowUp')s.phi=Math.max(.05,s.phi-.15);if(e.key==='ArrowDown')s.phi=Math.min(Math.PI-.05,s.phi+.15);if(e.key==='+'||e.key==='=')s.radius=Math.max(.12,s.radius*.8);if(e.key==='-')s.radius=Math.min(7,s.radius*1.25);camera.position.copy(controls.target).add(new THREE.Vector3().setFromSpherical(s));if(e.key==='Home'){setGroup('all',false);fit(groupBox('all'),new THREE.Vector3(0,0,1));}requestFrame();}});
 renderer.domElement.addEventListener('webglcontextlost',e=>{e.preventDefault();say('3D 표시가 중단되었습니다. 새로고침하거나 부위 이름 버튼으로 자료를 보세요.');});
 new ResizeObserver(resize).observe(host);new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;if(visible)requestFrame();}).observe(host);document.addEventListener('visibilitychange',()=>{if(!document.hidden)requestFrame();});
 resize();loadModel('male');
}catch(error){host.dataset.error='webgl';say('이 환경에서는 3D를 표시할 수 없습니다. 큰 구역과 부위 이름 버튼으로 자료를 선택하세요.');console.error('3D display unavailable',error);}
