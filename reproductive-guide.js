'use strict';
// Code-native Korean location guides. The NCI source images remain available below.
function reproductiveLabel(x,y,text,en,points){return `<g class="repro-label"><polyline points="${points}" fill="none" stroke="#936376" stroke-width="2"/><text x="${x}" y="${y}" font-size="25" font-weight="700" fill="#513945">${text}</text><text x="${x}" y="${y+24}" font-size="15" fill="#8b7380">${en}</text></g>`;}
function reproductiveFrame(title,view,body,labels){return `<svg class="reproductive-map" viewBox="0 0 960 620" role="img" aria-label="${title} 한글 위치 안내"><defs><linearGradient id="repro-${view}" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#f8d4dc"/><stop offset="1" stop-color="#d889a0"/></linearGradient></defs><rect x="2" y="2" width="956" height="616" rx="20" fill="#fffcfd" stroke="#f0dce4"/><text x="36" y="48" fill="#913c59" font-size="28" font-weight="700">${title}</text><text x="36" y="78" fill="#9b7b89" font-size="15">${view==='female'?'정면':'측면'}에서 본 위치 모식도 · 크기·모양은 단순화했습니다</text>${body}${labels}<text x="36" y="595" fill="#957d88" font-size="14">한글 이름을 먼저 익힌 뒤 아래 표에서 영문 표기와 비교하세요.</text></svg>`;}
const femaleGuide=reproductiveFrame('여성 생식기관 · 한글 위치 안내','female',`
 <path d="M408 214 C372 169 303 163 269 192 C254 205 258 217 250 227 M552 214 C588 169 657 163 691 192 C706 205 702 217 710 227" fill="none" stroke="#c87e97" stroke-width="16" stroke-linecap="round"/>
 <path d="M408 211 C372 171 304 170 275 195 M552 211 C588 171 656 170 685 195" fill="none" stroke="#f6c7d5" stroke-width="5"/>
 <path d="M252 223 l-16 9 m18 -5 l-6 17 m11 -16 l5 16 M708 223 l16 9 m-18 -5 l6 17 m-11 -16 l-5 16" stroke="#c87e97" stroke-width="4" stroke-linecap="round"/>
 <ellipse cx="239" cy="253" rx="35" ry="23" fill="#edc488" stroke="#bb9464" stroke-width="2"/><ellipse cx="721" cy="253" rx="35" ry="23" fill="#edc488" stroke="#bb9464" stroke-width="2"/>
 <path d="M398 211 C414 168 546 168 562 211 C579 258 525 294 510 351 L450 351 C435 294 381 258 398 211Z" fill="url(#repro-female)" stroke="#b56f88" stroke-width="3"/>
 <path d="M421 219 Q480 248 539 219 L497 302 L492 356 L468 356 L463 302Z" fill="#fff0f4" stroke="#c5899f" stroke-width="2"/>
 <path d="M450 350 Q436 376 452 400 L508 400 Q524 376 510 350Z" fill="#d993a9" stroke="#b56f88" stroke-width="3"/>
 <path d="M452 400 C440 438 448 470 455 499 L505 499 C512 470 520 438 508 400Z" fill="#efb8c8" stroke="#b56f88" stroke-width="3"/>
 <path d="M480 354 L480 499" stroke="#fff4f6" stroke-width="12"/>
 <path d="M460 425 Q480 431 500 425 M460 447 Q480 453 500 447 M462 470 Q480 476 498 470" fill="none" stroke="#c9859b" stroke-width="2"/>
 <path d="M480 501 C445 512 446 551 480 562 C514 551 515 512 480 501Z" fill="#f1c7d4" stroke="#c68ca1" stroke-width="2"/><path d="M480 514 L480 549" stroke="#c68ca1" stroke-width="3"/>
`,[
 reproductiveLabel(35,144,'난관','Uterine / Fallopian tube','215,150 292,150 331,180'),
 reproductiveLabel(35,270,'난소','Ovary','160,265 203,265 217,254'),
 reproductiveLabel(742,294,'자궁','Uterus','730,288 612,288 554,251'),
 reproductiveLabel(700,384,'자궁경부','Cervix','687,378 575,378 511,375'),
 reproductiveLabel(100,444,'질','Vagina','182,440 361,440 449,440'),
 reproductiveLabel(100,541,'외음부','Vulva','207,536 375,536 464,536')
].join(''));
const maleGuide=reproductiveFrame('남성 생식기관 · 한글 위치 안내','male',`
 <path d="M479 338 C410 320 335 340 246 375 Q218 384 223 407 Q226 431 253 426 C341 411 411 384 480 382Z" fill="url(#repro-male)" stroke="#b87c92" stroke-width="3"/>
 <ellipse cx="465" cy="470" rx="61" ry="74" fill="#f5d4de" stroke="#c895a8" stroke-width="3"/>
 <ellipse cx="461" cy="474" rx="34" ry="46" fill="#e6b28b" stroke="#bb8a68" stroke-width="2"/>
 <path d="M478 430 Q500 427 500 457 Q503 487 481 513" fill="none" stroke="#a66b82" stroke-width="10" stroke-linecap="round"/>
 <path d="M483 434 C555 362 592 280 590 183 C589 131 458 121 447 173 C435 230 553 239 606 249" fill="none" stroke="#bf8e75" stroke-width="7" stroke-linecap="round"/>
 <ellipse cx="500" cy="197" rx="85" ry="68" fill="#e0e5ed" stroke="#a3afbd" stroke-width="3"/>
 <path d="M470 253 Q500 278 530 253 L523 284 L477 284Z" fill="#dae1e9" stroke="#a3afbd" stroke-width="2"/>
 <path d="M597 210 C621 202 635 221 620 231 C642 239 630 261 611 254 C595 270 576 254 589 240 C576 225 582 215 597 210Z" fill="#dfb997" stroke="#b58b67" stroke-width="2"/>
 <path d="M606 253 Q570 272 535 297" fill="none" stroke="#bd8d75" stroke-width="6"/>
 <ellipse cx="500" cy="299" rx="48" ry="32" fill="#d59ba9" stroke="#aa6d82" stroke-width="3"/>
 <path d="M500 261 L500 329 Q499 352 472 361 C402 372 330 390 242 407" fill="none" stroke="#fff8ee" stroke-width="11"/>
 <path d="M500 261 L500 329 Q499 352 472 361 C402 372 330 390 242 407" fill="none" stroke="#b78b5f" stroke-width="3"/>
`,[
 reproductiveLabel(35,174,'방광','위치 비교용 · 소변 저장','182,170 353,170 416,187'),
 reproductiveLabel(35,273,'요도','Urethra','150,268 325,268 394,377'),
 reproductiveLabel(35,403,'음경','Penis','155,398 220,398 283,395'),
 reproductiveLabel(726,140,'정관','Vas deferens','714,135 643,135 590,179'),
 reproductiveLabel(726,224,'정낭','Seminal vesicle','714,219 657,219 621,231'),
 reproductiveLabel(726,313,'전립선','Prostate','714,307 596,307 546,300'),
 reproductiveLabel(726,411,'부고환','Epididymis','714,405 567,405 491,442'),
 reproductiveLabel(726,495,'고환','Testis','714,489 553,489 485,477'),
 reproductiveLabel(726,558,'음낭','Scrotum','714,552 560,552 511,518')
].join(''));
for(const[id,guide,file]of [['female-reproductive',femaleGuide,'reproductive-female.jpg'],['male-reproductive',maleGuide,'reproductive-male.jpg']]){
 const t=topics.find(t=>t.id===id);if(!t)continue;
 t.figure=`<p class="reproductive-pan-hint">그림을 좌우로 밀어 한글 이름을 크게 확인하세요.</p><div class="reproductive-zoom" tabindex="0" aria-label="생식기관 한글 그림 · 확대 화면에서 좌우로 이동 가능">${guide}</div><details class="original-reproductive"><summary>영문 원본 도해 함께 보기</summary><img class="atlas-image original-diagram" src="${file}" alt="NCI SEER 생식기관 영문 원본 도해" loading="lazy"><p>원본 출처: National Cancer Institute · SEER Training Modules</p></details>`;
 t.caption='한글 안내 그림은 명칭과 연결 관계를 설명하기 위한 모식도입니다. 크기·형태·세부 위치는 단순화했습니다. NCI 영문 원본과 본문 표를 함께 참고하세요.';
}
render();
