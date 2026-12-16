'use strict';
// Keep one copy of the lesson DOM: beside the model on PC, in a dialog on phones.
(()=>{
 const $=id=>document.getElementById(id),shell=$('anatomy-explorer'),reader=$('anatomy-reference'),workspace=$('material-workspace'),dialog=$('reference-dialog');
 if(!reader||!workspace||!dialog)return;
 const body=$('reference-body'),modalBody=$('reference-dialog-content'),anchor=document.createComment('Reference panel home');
 const filters=document.createElement('details');filters.className='reference-filters';filters.innerHTML='<summary>구조·분류로 좁혀보기</summary><div class="reference-filter-content"></div>';
 const filterContent=filters.querySelector('div');filterContent.append($('categories'),$('organ-picker'));workspace.prepend(filters);
 reader.before(anchor);body.append(workspace);
 const mobile=window.matchMedia('(max-width: 850px)');
 let opened=false,context={},activeId='',contextKey='',ignoreClose=0;
 function cards(){return Array.from($('topics').querySelectorAll('.card'));}
 function setTopic(id,focus=false){
  const items=cards(),selected=items.find(x=>x.id===id)||items[0];activeId=selected?.id||'';
  items.forEach(x=>{x.hidden=x!==selected;});
  $('topic-index').querySelectorAll('a').forEach(a=>{const active=a.getAttribute('href')==='#'+activeId;a.setAttribute('role','tab');a.setAttribute('aria-selected',String(active));a.tabIndex=active?0:-1;a.setAttribute('aria-controls',a.getAttribute('href').slice(1));if(focus&&active)a.focus({preventScroll:true});});
  body.scrollTop=0;
 }
 function sync(next={}){
  context=next;
  const key=[next.region,next.organ,next.query].join(':');
  if(key!==contextKey){activeId='';contextKey=key;filters.open=false;}
  const label=next.label||$('region-title').textContent,side=next.side==='left'?' · 환자 왼쪽':next.side==='right'?' · 환자 오른쪽':'';
  $('reader-selection').textContent=label+side;
  $('reader-state').textContent=next.query?'검색 결과':'선택한 부위';
  $('reader-count').textContent=$('count').textContent;
  filters.hidden=$('organ-picker').hidden&&$('categories').querySelectorAll('button').length<=2;
  $('topic-index').setAttribute('role','tablist');$('topic-index').setAttribute('aria-label','관련 자료 선택');
  setTopic(activeId);
 }
 function place(){
  if(mobile.matches&&opened){
   if(reader.parentNode!==modalBody)modalBody.append(reader);
   reader.hidden=false;
   if(!dialog.open)dialog.showModal();
  }else{
   if(dialog.open){ignoreClose++;dialog.close();}
   if(reader.previousSibling!==anchor)anchor.after(reader);
   reader.hidden=!opened;
  }
  shell.classList.toggle('has-reference',opened);
  $('reader-back').textContent=mobile.matches?'모형으로 돌아가기':'다른 부위 고르기';
 }
 function open({topicId=''}={}){
  const wasOpen=opened;
  opened=true;place();setTopic(topicId?'topic-'+topicId:activeId);
  if(!mobile.matches&&!wasOpen){const r=shell.getBoundingClientRect();if(r.top<0||r.bottom>window.innerHeight)shell.scrollIntoView({behavior:'instant',block:'start'});}
  if(!wasOpen||topicId)$('reader-selection').focus({preventScroll:true});
 }
 function close({focus=true}={}){
  opened=false;place();
  if(focus){const target=$('anatomy-canvas').querySelector('canvas')||$('anatomy-home');target?.focus({preventScroll:true});const r=$('anatomy-canvas').getBoundingClientRect();if(!$('explorer-dialog').open&&(r.bottom<0||r.top>window.innerHeight*.7))shell.scrollIntoView({behavior:'instant',block:'start'});}
 }
 $('reader-back').addEventListener('click',()=>close());
 dialog.addEventListener('close',()=>{if(ignoreClose){ignoreClose--;return;}close();});
 dialog.addEventListener('click',e=>{if(e.target===dialog)close();});
 mobile.addEventListener('change',place);
 reader.addEventListener('click',e=>{const a=e.target.closest('#topic-index a');if(a){e.preventDefault();setTopic(a.getAttribute('href').slice(1));}});
 reader.addEventListener('keydown',e=>{const a=e.target.closest('#topic-index a');if(!a||!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;e.preventDefault();const tabs=Array.from($('topic-index').querySelectorAll('a')),at=tabs.indexOf(a),next=e.key==='Home'?0:e.key==='End'?tabs.length-1:(at+(e.key==='ArrowRight'?1:-1)+tabs.length)%tabs.length;setTopic(tabs[next].getAttribute('href').slice(1),true);});
 document.addEventListener('atlas-region-selected',()=>open());
 window.BodyGuideReader={open,close,sync,isOpen:()=>opened};
 render();place();
})();
