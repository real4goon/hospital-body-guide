// UI destinations for the reference model; educational region selection, not diagnosis.
export const GROUPS={
 all:{label:'전신',regions:[]},
 head:{label:'머리·목',regions:['head','face','eye','nose','mouth','ear','dental','neck']},
 torso:{label:'상체·장기',regions:['chest','breast','abdomen','spine']},
 arms:{label:'어깨·팔·손',regions:['shoulder','upperarm','elbow','forearm','wrist','hand','fingers']},
 pelvis:{label:'골반·생식기',regions:['pelvis','reproductive']},
 legs:{label:'다리·무릎',regions:['thigh','knee','lowerleg']},
 feet:{label:'발목·발',regions:['ankle','foot','sole']}
};
export const REGION_NAMES={head:'두부·뇌',face:'얼굴',eye:'눈',nose:'코',mouth:'입',ear:'귀',dental:'치과·치아',neck:'목·갑상선',spine:'척추',chest:'가슴',breast:'유방',abdomen:'복부·장기',pelvis:'골반·고관절',reproductive:'생식기',shoulder:'어깨·쇄골',upperarm:'윗팔',elbow:'팔꿈치',forearm:'아래팔',wrist:'손목',hand:'손·손바닥',fingers:'손가락',thigh:'허벅지',knee:'무릎',lowerleg:'종아리',ankle:'발목',foot:'발·발가락',sole:'발바닥'};
export const groupForRegion=region=>Object.keys(GROUPS).find(k=>GROUPS[k].regions.includes(region))||'all';
export function destination(key){
 const lung=/^lung_surface_([lr])_(upper|middle|lower)$/.exec(key);
 if(lung)return{region:'chest',organ:'lung',label:(lung[1]==='l'?'좌폐':'우폐')+' '+({upper:'상엽',middle:'중엽',lower:'하엽'}[lung[2]]),side:lung[1]==='l'?'left':'right'};
 const side=key.endsWith('_l')?'left':key.endsWith('_r')?'right':'';
 const base=key.replace(/_[lr]$/,'');
 const organs={heart:['chest','heart','심장'],lung:['chest','lung','폐'],bronchi:['chest','lung','기관지'],trachea:['chest','lung','기관'],liver:['abdomen','liver','간'],gallbladder:['abdomen','gallbladder','담낭'],stomach:['abdomen','stomach','위'],pancreas:['abdomen','pancreas','췌장'],spleen:['abdomen','spleen','비장'],small_intestine:['abdomen','bowel','소장'],colon:['abdomen','bowel','대장'],appendix:['abdomen','appendix','충수'],kidney:['abdomen','kidney','신장'],ureter:['abdomen','ureter','요관'],bladder:['abdomen','bladder','방광'],eye:['eye','','눈'],tongue:['mouth','','혀'],pharynx:['neck','pharynx','인두'],larynx:['neck','larynx','후두'],uterus:['reproductive','uterus','자궁'],ovary:['reproductive','ovary','난소'],fallopian_tubes:['reproductive','tube','난관'],vagina:['reproductive','vagina','질'],prostate:['reproductive','prostate','전립선'],reproductive:['reproductive','','생식기관'],breast:['breast','','유방'],brain:['head','','뇌'],brainstem:['head','','뇌간'],cerebellum:['head','','소뇌']};
 if(organs[base]){const[region,organ,label]=organs[base];return{region,organ,label,side};}
 let region='';
 if(base.startsWith('spine_')||base==='spinal_cord')region='spine';
 else if(['skull','cranial_nerves'].includes(base))region='head';
 else if(base==='mandible')region='face';else if(base==='teeth')region='dental';
 else if(/clavicle|scapula|shoulder|deltoid|rotator_cuff|trapezius/.test(base))region='shoulder';
 else if(/humerus|upper_arm/.test(base))region='upperarm';
 else if(base==='elbow')region='elbow';else if(/forearm/.test(base))region='forearm';
 else if(base==='wrist')region='wrist';else if(/hand/.test(base))region='hand';
 else if(/femur|quadriceps|hamstrings|adductors/.test(base))region='thigh';
 else if(base==='knee'||base==='patella')region='knee';
 else if(/lower_leg|calf|shin/.test(base))region='lowerleg';
 else if(base==='ankle')region='ankle';else if(/foot/.test(base))region='foot';
 else if(base==='hip'||/pelvis|pelvic|gluteal|iliopsoas/.test(base))region='pelvis';
 else if(base==='sternum'||base==='ribs'||/chest|intercostal|diaphragm/.test(base))region='chest';
 else if(/neck/.test(base))region='neck';else if(/abdominal|esophagus|adrenal/.test(base))region='abdomen';
 else if(/back_muscle/.test(base))region='spine';
 return region?{region,organ:base==='sternum'?'sternum':base==='ribs'?'rib':'',label:REGION_NAMES[region],side}:null;
}
export function surfaceDestination(point,height=1.75,sex='male',rear=false){
 const y=point.y/height,x=Math.abs(point.x)/height;
 const side=point.x>=0?'left':'right';let region;
 if(y>.96)region='head';else if(y>.885)region=rear?'head':'face';else if(y>.817)region='neck';
 else if(x>(sex==='female'?.092:.098)&&y>.40){
  if(y>.75)region='shoulder';else if(y>.665)region='upperarm';else if(y>.625)region='elbow';else if(y>.53)region='forearm';else if(y>.495)region='wrist';else if(y>.455)region='hand';else region='fingers';
 }else if(y>.66)region=rear?'spine':'chest';else if(y>.55)region=rear?'spine':'abdomen';else if(y>.455)region='pelvis';else if(y>.29)region='thigh';else if(y>.235)region='knee';else if(y>.075)region='lowerleg';else if(y>.025)region='ankle';else region='foot';
 return{region,organ:'',label:REGION_NAMES[region],side:['shoulder','upperarm','elbow','forearm','wrist','hand','fingers','thigh','knee','lowerleg','ankle','foot'].includes(region)?side:''};
}
