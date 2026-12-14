'use strict';
let mapView='front', selectedSide='';
const mirrorPoints=points=>points.map(([x,y])=>[1024-x,y]);
const mapPolygons={
 head:[[453,10],[571,10],[581,100],[443,100]],
 face:[[443,104],[581,104],[574,136],[450,136]],
 dental:[[467,138],[557,138],[557,161],[467,161]],
 neck:[[467,194],[557,194],[589,255],[435,255]],
 pelvis:[[403,701],[621,701],[625,738],[569,779],[455,779],[399,738]],
 reproductive:[[464,786],[560,786],[554,833],[470,833]],
 elbow:[[282,479],[347,487],[339,509],[277,492]],
 wrist:[[209,678],[275,693],[268,706],[216,693]],
 ankle:[[391,1343],[449,1343],[447,1357],[392,1351]],
 chest:[[407,270],[617,270],[636,439],[388,439]],
 abdomen:[[381,450],[643,450],[621,695],[403,695]],
 shoulder:[[322,254],[390,261],[398,319],[369,347],[310,337],[309,288]],
 upperarm:[[309,354],[370,365],[348,485],[280,477]],
 forearm:[[276,495],[343,514],[276,690],[211,675]],
 hand:[[218,696],[269,709],[265,764],[194,770],[151,752],[189,731]],
 fingers:[[172,776],[258,776],[247,839],[205,859],[164,826]],
 thigh:[[383,744],[493,750],[471,945],[395,945]],
 knee:[[392,955],[471,955],[474,1018],[390,1018]],
 lowerleg:[[390,1030],[472,1030],[449,1340],[391,1340]],
 foot:[[391,1354],[447,1360],[454,1438],[439,1478],[371,1486],[364,1450]]
};
function mapZone(key,points,side='',selected=''){
 const sideName=side==='right'?'환자의 오른쪽':side==='left'?'환자의 왼쪽':'';
 const title=regions[key]+(sideName?' · '+sideName:'');
 const active=(selected===key||(key==='face'&&['eye','nose','mouth','ear'].includes(selected))||(key==='chest'&&selected==='breast'))&&(!selectedSide||!side||selectedSide===side);
 return `<g class="map-zone${active?' selected':''}" role="button" tabindex="0" data-region="${key}" data-side="${side}" aria-label="${title}" aria-pressed="${active}"><title>${title}</title><polygon class="zone-hit" points="${points.map(p=>p.join(',')).join(' ')}"/></g>`;
}
function mapSvg(selected){
 if(mapView==='sole')return `<svg class="body-map detail-map" viewBox="0 0 1536 1024" role="group" aria-label="발바닥 확대 선택"><image href="sole.png" width="1536" height="1024"/><g class="map-zone selected" role="button" tabindex="0" data-region="sole" aria-label="발바닥 선택"><rect class="zone-hit" x="10" y="10" width="1516" height="1004" rx="12"/></g></svg>`;
 if(mapView==='back')return `<svg class="body-map" viewBox="0 0 1024 1536" role="group" aria-label="뒷면 척추 선택"><image href="posterior.png" width="1024" height="1536"/>${mapZone('spine',[[479,175],[545,175],[558,748],[466,748]],'',selected)}</svg>`;
 let areas=['head','face','dental','neck','chest','abdomen','pelvis','reproductive'].map(k=>mapZone(k,mapPolygons[k],'',selected)).join('')+mapZone('face',[[454,164],[570,164],[543,186],[481,186]],'',selected);
 for(const k of ['shoulder','upperarm','elbow','forearm','wrist','hand','fingers','thigh','knee','lowerleg','ankle','foot'])areas+=mapZone(k,mapPolygons[k],'right',selected)+mapZone(k,mirrorPoints(mapPolygons[k]),'left',selected);
 return `<svg class="body-map" viewBox="0 0 1024 1536" role="group" aria-label="앞면 부위 선택 지도"><image href="body.png" width="1024" height="1536"/>${areas}</svg>`;
}
function renderBodyMap(selected){
 const svg=mapSvg(selected);document.getElementById('body-diagram').innerHTML=svg;
 const fineGroups=[['head','face','eye','nose','mouth','ear','dental','neck'],['chest','breast'],['pelvis','reproductive'],['upperarm','elbow','forearm','wrist','hand','fingers'],['lowerleg','ankle','foot','sole']];
 const fine=fineGroups.find(keys=>keys.includes(selected))||[];
 document.getElementById('map-subregions').innerHTML=fine.map(k=>`<button type="button" data-region="${k}" class="${k===selected?'active':''}" aria-pressed="${k===selected}">${regions[k]}</button>`).join('');
 document.querySelectorAll('[data-map-view]').forEach(b=>{const on=b.dataset.mapView===mapView;b.classList.toggle('active',on);b.setAttribute('aria-pressed',on);});
 const side=selectedSide==='right'?' · 환자의 오른쪽':selectedSide==='left'?' · 환자의 왼쪽':'';
 document.getElementById('selection-status').textContent='선택: '+regions[selected]+side;
 document.getElementById('map-orientation').textContent=mapView==='front'?'환자 오른쪽 ← 앞에서 본 모습 → 환자 왼쪽':mapView==='back'?'뒷면 · 가운데 척추 영역을 누르세요':'발바닥 확대 · 발 전체와 구분';
 if(document.getElementById('map-dialog').open)document.getElementById('large-map').innerHTML=svg;
}
document.addEventListener('click',e=>{
 const view=e.target.closest('[data-map-view]');
 if(view){mapView=view.dataset.mapView;if(mapView==='back')selectRegion('spine');else if(mapView==='sole')selectRegion('sole');else renderBodyMap(region);return;}
 if(e.target.closest('[data-map-enlarge]')){document.getElementById('large-map').innerHTML=mapSvg(region);document.getElementById('map-dialog').showModal();}
 if(e.target.closest('[data-map-close]'))document.getElementById('map-dialog').close();
});
document.addEventListener('pointerover',e=>{const z=e.target.closest('.map-zone');if(z)document.getElementById('map-hover').textContent=z.getAttribute('aria-label');});
document.addEventListener('focusin',e=>{const z=e.target.closest('.map-zone');if(z)document.getElementById('map-hover').textContent=z.getAttribute('aria-label');});
document.addEventListener('keydown',e=>{const z=e.target.closest('.map-zone');if(z&&(e.key==='Enter'||e.key===' ')){e.preventDefault();z.dispatchEvent(new MouseEvent('click',{bubbles:true}));}});
