'use strict';
const organCatalog={"liver": ["간", "Liver", "주로 환자의 오른쪽 윗배에 있습니다."], "gallbladder": ["담낭", "Gallbladder", "간 아래쪽의 작은 주머니입니다."], "stomach": ["위", "Stomach", "주로 환자의 왼쪽 윗배에 있습니다."], "pancreas": ["췌장", "Pancreas", "위의 뒤쪽에 가로로 놓인 장기입니다."], "spleen": ["비장", "Spleen", "환자의 왼쪽 윗배, 위의 뒤가쪽에 있습니다."], "bowel": ["소장·대장", "Small / large intestine", "소장은 가운데, 대장은 그 주변을 둘러싸는 모습으로 구분합니다."], "appendix": ["충수", "Appendix", "보통 오른쪽 아랫배의 맹장에 붙어 있습니다."], "rectum": ["직장", "Rectum", "골반 안에서 항문으로 이어지는 대장의 끝쪽입니다."], "kidney": ["신장", "Kidney", "등 쪽 갈비뼈 아래, 척추 양옆에 있습니다."], "ureter": ["요관", "Ureter", "신장과 방광 사이의 관입니다."], "bladder": ["방광", "Urinary bladder", "골반 안에서 소변을 저장합니다."], "urethra": ["요도", "Urethra", "방광에서 몸 밖으로 이어지는 관입니다."]};
function renderOrganPicker(){
 const box=document.getElementById('organ-picker');
 const catalog=region==='abdomen'?organCatalog:typeof extraOrganCatalog!=='undefined'?extraOrganCatalog[region]:null;
 box.hidden=!catalog||!!document.getElementById('search').value.trim();
 if(box.hidden){box.innerHTML='';return;}
 box.innerHTML=`<div class="organ-heading"><strong>어느 구조가 궁금하세요?</strong><span>이름을 누르면 관련 그림과 표가 나옵니다.</span></div><div class="organ-buttons"><button type="button" data-organ="all" class="${!selectedOrgan?'active':''}" aria-pressed="${!selectedOrgan}">전체 보기</button>${Object.entries(catalog).map(([key,o])=>`<button type="button" data-organ="${key}" class="${selectedOrgan===key?'active':''}" aria-pressed="${selectedOrgan===key}"><strong>${o[0]}</strong><small>${o[1]}</small></button>`).join('')}</div>`;
 if(selectedOrgan&&catalog[selectedOrgan]){const o=catalog[selectedOrgan];box.innerHTML+=`<div class="organ-focus"><strong>${o[0]} <span>${o[1]}</span></strong><p>${o[2]}</p><small>아래 그림과 표에서 주변 구조와 함께 비교하세요.</small></div>`;}
}

topics.push(...[
  {
    "id": "palm",
    "region": "hand",
    "category": "뼈·관절",
    "title": "손과 손가락, 손목과 손바닥도 구분해요",
    "summary": "손목의 수근골, 손바닥의 중수골, 손가락의 지골을 구분합니다.",
    "keywords": "손 손바닥 수장 수근골 중수골 carpal metacarpal palm 손목",
    "figure": "<img class=\"atlas-image\" src=\"hand.png\" alt=\"손과 손가락, 손목과 손바닥도 구분해요\" width=\"1536\" height=\"1024\" loading=\"lazy\" decoding=\"async\">",
    "caption": "위치·구조를 이해하기 위한 교육용 모식도입니다. 실제 크기·비율과 다를 수 있습니다.",
    "tip": "손가락은 지골, 손바닥은 중수골, 손목은 수근골입니다.",
    "headers": [
      "용어",
      "영문·표기",
      "위치·쉬운 뜻"
    ],
    "rows": [
      [
        "손바닥",
        "Palm · Palmar surface",
        "손에서 손바닥 쪽 면"
      ],
      [
        "중수골",
        "Metacarpals",
        "손바닥을 이루는 긴 뼈 5개"
      ],
      [
        "수근골",
        "Carpal bones",
        "손목 쪽에 모여 있는 뼈들"
      ],
      [
        "지골",
        "Phalanges",
        "손가락을 이루는 뼈들"
      ]
    ],
    "example": "“제5중수골 골절”은 새끼손가락 뒤쪽 손바닥뼈 골절입니다. 제5수지 지골 골절과 구분합니다.",
    "detail": "손가락뼈 설명은 손가락 메뉴에서 따로 볼 수 있습니다. 손등(dorsum)과 손바닥(palmar)은 서로 반대 면입니다.",
    "sources": [
      [
        "The Hand Society · Upper Extremity Bones",
        "https://assh.my.site.com/handcare/safety/bones"
      ]
    ]
  },
  {
    "id": "plantar",
    "region": "sole",
    "category": "근육·힘줄",
    "title": "발바닥은 다리나 발등과 다른 면입니다",
    "summary": "족저·뒤꿈치·발 아치·족저근막을 구분합니다.",
    "keywords": "발바닥 족저 족저근막 족저근막염 plantar fascia heel arch calcaneus 종골 뒤꿈치",
    "figure": "<img class=\"atlas-image\" src=\"sole.png\" alt=\"발바닥은 다리나 발등과 다른 면입니다\" width=\"1536\" height=\"1024\" loading=\"lazy\" decoding=\"async\">",
    "caption": "위치·구조를 이해하기 위한 교육용 모식도입니다. 실제 크기·비율과 다를 수 있습니다.",
    "tip": "발은 부위 전체, 발바닥은 바닥에 닿는 쪽 면입니다.",
    "headers": [
      "용어",
      "영문·표기",
      "위치·쉬운 뜻"
    ],
    "rows": [
      [
        "발바닥 · 족저",
        "Plantar surface",
        "발의 바닥 쪽 면"
      ],
      [
        "뒤꿈치",
        "Heel",
        "발바닥의 뒤쪽 부분"
      ],
      [
        "발 아치",
        "Foot arch",
        "발바닥의 휘어진 구조"
      ],
      [
        "종골",
        "Calcaneus",
        "뒤꿈치뼈"
      ],
      [
        "족저근막",
        "Plantar fascia",
        "뒤꿈치에서 앞쪽으로 이어지는 발바닥의 섬유성 조직"
      ]
    ],
    "example": "“Plantar fascia”는 족저근막입니다. 발등의 구조를 뜻하지 않습니다.",
    "detail": "족저근막은 발 아치를 지지하는 구조입니다. 발가락·중족골 등의 뼈 이름은 발·발가락 메뉴에서 볼 수 있습니다.",
    "sources": [
      [
        "MSD/Merck Manual · Plantar Fasciitis",
        "https://www.merckmanuals.com/en-ca/professional/musculoskeletal-and-connective-tissue-disorders/foot-and-ankle-disorders/plantar-fasciitis?autoredirectid=22736&media=print"
      ]
    ]
  },
  {
    "id": "facial-bones",
    "region": "face",
    "category": "뼈·관절",
    "title": "얼굴뼈: 코뼈·광대뼈·위턱·아래턱",
    "summary": "두부·뇌와 얼굴뼈를 따로 구분해서 봅니다.",
    "keywords": "얼굴 안면 코뼈 비골 관골 광대뼈 상악골 하악골 안와 nasal bone zygoma maxilla mandible orbit",
    "figure": "<img class=\"atlas-image\" src=\"face.png\" alt=\"얼굴뼈: 코뼈·광대뼈·위턱·아래턱\" width=\"1536\" height=\"1024\" loading=\"lazy\" decoding=\"async\">",
    "caption": "위치·구조를 이해하기 위한 교육용 모식도입니다. 실제 크기·비율과 다를 수 있습니다.",
    "tip": "얼굴의 비골은 Nasal bone, 다리의 비골은 Fibula입니다.",
    "headers": [
      "용어",
      "영문·표기",
      "위치·쉬운 뜻"
    ],
    "rows": [
      [
        "비골 · 코뼈",
        "Nasal bone",
        "코의 위쪽 뼈 부분"
      ],
      [
        "관골 · 광대뼈",
        "Zygomatic bone · Zygoma",
        "광대와 눈확 바깥쪽 부근"
      ],
      [
        "상악골",
        "Maxilla",
        "위턱뼈"
      ],
      [
        "하악골",
        "Mandible",
        "아래턱뼈"
      ],
      [
        "안와 · 눈확",
        "Orbit",
        "눈이 들어가는 뼈로 둘러싸인 공간"
      ]
    ],
    "example": "“Mandible Fx.” → 하악골 골절. “Nasal bone Fx.” → 코뼈 골절.",
    "detail": "안와는 여러 뼈로 이루어진 공간이며 뼈 하나의 이름이 아닙니다. 비골처럼 한글 이름이 같은 경우 영문과 부위를 함께 확인합니다.",
    "sources": [
      [
        "NCBI Bookshelf · Anatomy, Head and Neck: Face",
        "https://www.ncbi.nlm.nih.gov/books/NBK551530/"
      ]
    ]
  },
  {
    "id": "dental-structure",
    "region": "dental",
    "category": "치아·잇몸",
    "title": "치관·치근·치수, 치아의 어디일까요?",
    "summary": "치아와 잇몸, 치아를 둘러싼 뼈를 구분합니다.",
    "keywords": "치과 치아 치관 치근 치수 근관 법랑질 상아질 치은 잇몸 치조골 crown root pulp root canal enamel dentin gingiva alveolar",
    "figure": "<img class=\"atlas-image\" src=\"dental.png\" alt=\"치관·치근·치수, 치아의 어디일까요?\" width=\"1536\" height=\"1024\" loading=\"lazy\" decoding=\"async\">",
    "caption": "위치·구조를 이해하기 위한 교육용 모식도입니다. 실제 크기·비율과 다를 수 있습니다.",
    "tip": "치관은 잇몸 위쪽, 치근은 뿌리, 치수는 치아 내부의 혈관·신경이 있는 조직입니다.",
    "headers": [
      "용어",
      "영문·표기",
      "위치·쉬운 뜻"
    ],
    "rows": [
      [
        "치관",
        "Crown",
        "치아의 머리 부분"
      ],
      [
        "치근",
        "Root",
        "치아의 뿌리 부분"
      ],
      [
        "법랑질",
        "Enamel",
        "치관의 겉을 덮는 단단한 층"
      ],
      [
        "상아질",
        "Dentin",
        "법랑질 안쪽 층"
      ],
      [
        "치수",
        "Pulp",
        "치아 내부의 혈관·신경이 있는 조직"
      ],
      [
        "근관",
        "Root canal",
        "치근 안의 통로"
      ],
      [
        "치은",
        "Gingiva",
        "잇몸"
      ],
      [
        "치조골",
        "Alveolar bone",
        "치아 뿌리를 둘러싸는 뼈"
      ]
    ],
    "example": "“Root canal”은 근관을 가리키며, 치료 문맥에서는 근관치료를 뜻하기도 합니다.",
    "detail": "치아의 구조 이름과 치료명은 문맥에 따라 구분합니다. 치관(Crown)은 해부학적 구조명이며 보철물 이름으로 쓰일 때도 있습니다.",
    "sources": [
      [
        "American Dental Association · Tooth Anatomy",
        "https://www.mouthhealthy.org/all-topics-a-z/tooth"
      ]
    ]
  },
  {
    "id": "abd-upper",
    "region": "abdomen",
    "category": "장기·신경",
    "title": "간·담낭·위·췌장·비장: 윗배의 장기",
    "summary": "좌우는 화면이 아니라 환자의 몸을 기준으로 봅니다.",
    "keywords": "복부 상복부 간 담낭 쓸개 위 췌장 이자 비장 지라 liver gallbladder GB stomach pancreas spleen 담도 bile duct",
    "figure": "<img class=\"atlas-image\" src=\"abdomen.png\" alt=\"간·담낭·위·췌장·비장: 윗배의 장기\" width=\"1536\" height=\"1024\" loading=\"lazy\" decoding=\"async\">",
    "caption": "위치·구조를 이해하기 위한 교육용 모식도입니다. 실제 크기·비율과 다를 수 있습니다.",
    "tip": "앞에서 보면 환자의 오른쪽은 화면 왼쪽입니다. 비장은 소화기관에 포함되는 장기는 아니지만 윗배에서 함께 구분합니다.",
    "headers": [
      "용어",
      "영문·표기",
      "위치·쉬운 뜻"
    ],
    "rows": [
      [
        "간",
        "Liver",
        "주로 오른쪽 윗배"
      ],
      [
        "담낭 · 쓸개",
        "Gallbladder · GB",
        "간 아래쪽의 작은 주머니"
      ],
      [
        "위",
        "Stomach",
        "주로 왼쪽 윗배"
      ],
      [
        "췌장 · 이자",
        "Pancreas",
        "위의 뒤쪽을 가로지르는 장기"
      ],
      [
        "비장 · 지라",
        "Spleen",
        "왼쪽 윗배, 위의 뒤가쪽 부근"
      ]
    ],
    "example": "“GB”가 담낭을 뜻하는지 검사·진료 문맥과 함께 확인합니다.",
    "detail": "담낭과 담도는 다른 구조입니다. 담낭은 주머니, 담도는 담즙이 이동하는 통로입니다. 그림에서 뒤쪽 장기는 이해를 위해 일부 비쳐 보이게 표현했습니다.",
    "sources": [
      [
        "NIDDK · Your Digestive System & How it Works",
        "https://www.niddk.nih.gov/health-information/digestive-diseases/digestive-system-how-it-works"
      ],
      [
        "NCBI Bookshelf · Physiology, Spleen",
        "https://www.ncbi.nlm.nih.gov/books/NBK537307/?report=printable"
      ]
    ],
    "organs": [
      "liver",
      "gallbladder",
      "stomach",
      "pancreas",
      "spleen"
    ]
  },
  {
    "id": "abd-bowel",
    "region": "abdomen",
    "category": "장기·신경",
    "title": "소장·대장·충수·직장, 서로 다른 부분입니다",
    "summary": "장의 연결과 충수의 위치를 그림에서 구분합니다.",
    "keywords": "복부 소장 대장 십이지장 공장 회장 결장 맹장 충수 충수돌기 직장 small intestine colon appendix rectum cecum duodenum",
    "figure": "<img class=\"atlas-image\" src=\"abdomen.png\" alt=\"소장·대장·충수·직장, 서로 다른 부분입니다\" width=\"1536\" height=\"1024\" loading=\"lazy\" decoding=\"async\">",
    "caption": "위치·구조를 이해하기 위한 교육용 모식도입니다. 실제 크기·비율과 다를 수 있습니다.",
    "tip": "맹장(Cecum)과 충수(Appendix)는 같은 구조가 아닙니다.",
    "headers": [
      "용어",
      "영문·표기",
      "위치·쉬운 뜻"
    ],
    "rows": [
      [
        "소장",
        "Small intestine",
        "십이지장·공장·회장으로 구분되는 장"
      ],
      [
        "대장",
        "Large intestine",
        "소장을 둘러싸는 굵은 장"
      ],
      [
        "결장",
        "Colon",
        "대장의 주요 부분"
      ],
      [
        "맹장",
        "Cecum",
        "소장과 대장이 이어지는 부근의 주머니 부분"
      ],
      [
        "충수",
        "Appendix",
        "맹장에 붙은 작은 관 모양 구조"
      ],
      [
        "직장",
        "Rectum",
        "대장의 끝쪽, 항문으로 이어지는 부분"
      ]
    ],
    "example": "“Appendix”는 충수, “Rectum”은 직장입니다.",
    "detail": "일상에서 “맹장염”이라 부르는 말은 의학적으로 충수염을 가리키는 경우가 많습니다. 위치 표기는 개인차와 검사 방법에 따라 달라질 수 있습니다.",
    "sources": [
      [
        "NCBI Bookshelf · The Digestive System",
        "https://www.ncbi.nlm.nih.gov/books/NBK22172/"
      ]
    ],
    "organs": [
      "bowel",
      "appendix",
      "rectum"
    ]
  },
  {
    "id": "abd-urinary",
    "region": "abdomen",
    "category": "장기·신경",
    "title": "신장→요관→방광→요도, 소변이 지나가는 길",
    "summary": "요관과 요도를 구분하고 뒤쪽 신장과 골반의 방광 위치를 봅니다.",
    "keywords": "복부 골반 신장 콩팥 신우 요관 방광 요도 kidney renal pelvis ureter bladder urethra urinary",
    "figure": "<img class=\"atlas-image\" src=\"urinary.png\" alt=\"신장→요관→방광→요도, 소변이 지나가는 길\" width=\"1536\" height=\"1024\" loading=\"lazy\" decoding=\"async\">",
    "caption": "위치·구조를 이해하기 위한 교육용 모식도입니다. 실제 크기·비율과 다를 수 있습니다.",
    "tip": "요관은 신장과 방광 사이, 요도는 방광에서 몸 밖으로 이어지는 통로입니다.",
    "headers": [
      "용어",
      "영문·표기",
      "위치·쉬운 뜻"
    ],
    "rows": [
      [
        "신장 · 콩팥",
        "Kidney",
        "등 쪽 갈비뼈 아래, 척추 양옆"
      ],
      [
        "신우",
        "Renal pelvis",
        "신장에서 소변이 모여 요관으로 이어지는 부위"
      ],
      [
        "요관",
        "Ureter",
        "각 신장에서 방광으로 이어지는 관"
      ],
      [
        "방광",
        "Urinary bladder",
        "골반 안에서 소변을 저장하는 주머니"
      ],
      [
        "요도",
        "Urethra",
        "방광에서 몸 밖으로 이어지는 관"
      ]
    ],
    "example": "“Ureter stone”은 요관결석, “Urethra”는 요도입니다. 두 단어의 철자가 비슷해 주의해서 읽습니다.",
    "detail": "신장은 배의 앞면에 붙어 있는 장기가 아니라 뒤쪽에 위치합니다. 방광은 골반 안에 있으며 차 있는 정도에 따라 크기와 위치가 달라질 수 있습니다.",
    "sources": [
      [
        "NIDDK · The Urinary Tract & How It Works",
        "https://www.niddk.nih.gov/health-information/urologic-diseases/urinary-tract-how-it-works"
      ]
    ],
    "organs": [
      "kidney",
      "ureter",
      "bladder",
      "urethra"
    ]
  }
]);
const regionAssignments={'clavicle':'shoulder','shoulder-muscles':'shoulder','upper-arm':'upperarm','forearm':'forearm','finger':'fingers','femur':'thigh','knee':'knee','tibia-fibula':'lowerleg','toes':'foot'};
topics.forEach(t=>{if(regionAssignments[t.id])t.region=regionAssignments[t.id];});
render();
