'use strict';
const extraOrganCatalog={
  "chest": {
    "heart": [
      "심장",
      "Heart",
      "양쪽 폐 사이, 흉골 뒤쪽에 있습니다."
    ],
    "lung": [
      "폐",
      "Lung",
      "심장 양옆에 있으며 오른쪽 3엽·왼쪽 2엽입니다."
    ],
    "pleura": [
      "흉막",
      "Pleura",
      "폐 표면과 가슴 안쪽 벽을 덮는 막입니다."
    ],
    "rib": [
      "늑골",
      "Rib",
      "가슴 양옆을 감싸는 갈비뼈입니다."
    ],
    "sternum": [
      "흉골",
      "Sternum",
      "가슴 앞쪽 가운데의 뼈입니다."
    ],
    "clavicle": [
      "쇄골",
      "Clavicle",
      "목 아래에서 흉골과 어깨를 잇는 뼈입니다."
    ],
    "breast": [
      "유방",
      "Breast",
      "가슴 앞쪽에서 대흉근 위에 놓인 조직입니다."
    ]
  },
  "face": {
    "facebones": [
      "얼굴뼈",
      "Facial bones",
      "코뼈·광대뼈·위턱·아래턱을 비교합니다."
    ],
    "eye": [
      "눈",
      "Eye",
      "각막·수정체·망막 위치를 비교합니다."
    ],
    "nose": [
      "코",
      "Nose",
      "비강·부비동·비중격을 비교합니다."
    ],
    "mouth": [
      "입",
      "Mouth",
      "혀·입천장·편도를 비교합니다."
    ],
    "ear": [
      "귀",
      "Ear",
      "외이·중이·내이 위치를 비교합니다."
    ],
    "tooth": [
      "치아",
      "Tooth",
      "치관·치근·치수를 비교합니다."
    ]
  },
  "neck": {
    "pharynx": [
      "인두",
      "Pharynx",
      "코와 입 뒤쪽의 통로입니다."
    ],
    "larynx": [
      "후두",
      "Larynx",
      "인두 아래, 기관 위에 있습니다."
    ],
    "thyroid": [
      "갑상선",
      "Thyroid",
      "후두 아래, 기관 앞과 양옆에 있습니다."
    ]
  },
  "reproductive": {
    "female": [
      "여성 생식기관",
      "Female",
      "자궁·난소·난관·자궁경부·질·외음부를 비교합니다."
    ],
    "male": [
      "남성 생식기관",
      "Male",
      "전립선·고환·부고환·정관·음경·음낭을 비교합니다."
    ],
    "uterus": [
      "자궁",
      "Uterus",
      "골반 안에 있습니다."
    ],
    "cervix": [
      "자궁경부",
      "Cervix",
      "자궁 아래쪽에서 질과 이어집니다."
    ],
    "ovary": [
      "난소",
      "Ovary",
      "자궁 양옆에 있습니다."
    ],
    "tube": [
      "난관",
      "Uterine tube",
      "자궁에서 난소 쪽으로 뻗은 관입니다."
    ],
    "vagina": [
      "질·외음부",
      "Vagina / Vulva",
      "내부 통로인 질과 외부 부위인 외음부를 구분합니다."
    ],
    "prostate": [
      "전립선",
      "Prostate",
      "방광 바로 아래에 있습니다."
    ],
    "testis": [
      "고환·부고환",
      "Testis / Epididymis",
      "음낭 안 고환과 뒤쪽의 부고환을 비교합니다."
    ],
    "vas": [
      "정관",
      "Vas deferens",
      "부고환에서 정자를 운반하는 관입니다."
    ],
    "penis": [
      "음경·음낭",
      "Penis / Scrotum",
      "각각 외부 생식기관과 고환을 감싸는 주머니입니다."
    ]
  }
};
topics.push(...[
  {
    "id": "heart",
    "region": "chest",
    "title": "심장: 가슴 가운데에서 왼쪽으로 기울어 있어요",
    "summary": "심장의 위치와 심방·심실·심막을 구분합니다.",
    "category": "장기·신경",
    "keywords": "심장 심방 심실 심막 heart cardiac atrium ventricle pericardium RA LA RV LV",
    "figure": "<img class=\"atlas-image\" src=\"chest-organs.png\" alt=\"심장: 가슴 가운데에서 왼쪽으로 기울어 있어요\" loading=\"lazy\" decoding=\"async\">",
    "caption": "위치와 명칭을 비교하는 교육용 모식도입니다. 실제 비율과 다르며 그림의 좌우는 환자 기준으로 읽습니다.",
    "tip": "심장은 왼쪽 가슴에만 있는 것이 아니라 양쪽 폐 사이에 있습니다.",
    "headers": [
      "용어",
      "영문·표기",
      "위치·쉬운 뜻"
    ],
    "rows": [
      [
        "심장",
        "Heart",
        "양쪽 폐 사이, 흉골 뒤쪽"
      ],
      [
        "심방",
        "Atrium",
        "혈액을 받아들이는 위쪽 두 방"
      ],
      [
        "심실",
        "Ventricle",
        "혈액을 내보내는 아래쪽 두 방"
      ],
      [
        "심막",
        "Pericardium",
        "심장을 둘러싸는 주머니 모양의 막"
      ]
    ],
    "example": "“LV”는 Left ventricle, 좌심실을 뜻합니다.",
    "detail": "RA·LA는 우심방·좌심방, RV·LV는 우심실·좌심실입니다. 이 그림은 심장 내부 네 방을 펼친 단면도가 아니라 주변 장기와의 위치도입니다.",
    "sources": [
      [
        "NHLBI · What the Heart Looks Like",
        "https://www.nhlbi.nih.gov/health/heart/anatomy"
      ]
    ],
    "organs": [
      "heart"
    ],
    "alsoRegions": []
  },
  {
    "id": "lungs",
    "region": "chest",
    "title": "폐·기관지·흉막은 서로 다른 구조입니다",
    "summary": "보통 오른쪽 폐 3엽, 왼쪽 폐 2엽입니다.",
    "category": "장기·신경",
    "keywords": "폐 허파 흉막 늑막 기관 기관지 횡격막 lung pleura trachea bronchus RUL RML RLL LUL LLL",
    "figure": "<img class=\"atlas-image\" src=\"chest-organs.png\" alt=\"폐·기관지·흉막은 서로 다른 구조입니다\" loading=\"lazy\" decoding=\"async\">",
    "caption": "위치와 명칭을 비교하는 교육용 모식도입니다. 실제 비율과 다르며 그림의 좌우는 환자 기준으로 읽습니다.",
    "tip": "폐는 장기, 흉막은 그 주변의 막입니다.",
    "headers": [
      "용어",
      "영문·표기",
      "위치·쉬운 뜻"
    ],
    "rows": [
      [
        "폐",
        "Lung",
        "심장 양옆의 호흡기관"
      ],
      [
        "기관",
        "Trachea",
        "목에서 내려와 양쪽 기관지로 갈라지는 기도"
      ],
      [
        "기관지",
        "Bronchus / Bronchi",
        "기관에서 각 폐로 이어지는 통로"
      ],
      [
        "흉막",
        "Pleura",
        "폐 표면과 가슴 안쪽 벽을 덮는 막"
      ],
      [
        "횡격막",
        "Diaphragm",
        "가슴과 배 사이의 호흡 근육"
      ]
    ],
    "example": "“RUL”은 Right upper lobe, 우폐 상엽입니다.",
    "detail": "RUL·RML·RLL은 오른쪽 상엽·중엽·하엽, LUL·LLL은 왼쪽 상엽·하엽입니다. 좌우는 환자 기준입니다.",
    "sources": [
      [
        "NHLBI · The Respiratory System",
        "https://www.nhlbi.nih.gov/health/lungs/respiratory-system"
      ]
    ],
    "organs": [
      "lung",
      "pleura"
    ],
    "alsoRegions": []
  },
  {
    "id": "thoracic-cage",
    "region": "chest",
    "title": "늑골·흉골·쇄골, 가슴의 다른 뼈예요",
    "summary": "늑골은 양옆, 흉골은 앞 가운데, 쇄골은 가슴 위쪽입니다.",
    "category": "뼈·관절",
    "keywords": "늑골 갈비뼈 흉골 쇄골 흉곽 늑연골 rib sternum clavicle manubrium xiphoid",
    "figure": "<img class=\"atlas-image\" src=\"thoracic-bones.png\" alt=\"늑골·흉골·쇄골, 가슴의 다른 뼈예요\" loading=\"lazy\" decoding=\"async\">",
    "caption": "위치와 명칭을 비교하는 교육용 모식도입니다. 실제 비율과 다르며 그림의 좌우는 환자 기준으로 읽습니다.",
    "tip": "늑골은 갈비뼈, 흉골은 가슴 중앙 뼈, 쇄골은 목 아래 가로 뼈입니다.",
    "headers": [
      "용어",
      "영문·표기",
      "위치·쉬운 뜻"
    ],
    "rows": [
      [
        "늑골 · 갈비뼈",
        "Rib",
        "보통 좌우 12쌍으로 가슴을 감쌈"
      ],
      [
        "흉골 · 복장뼈",
        "Sternum",
        "가슴 앞쪽 중앙의 납작한 뼈"
      ],
      [
        "흉골병 / 흉골체 / 검상돌기",
        "Manubrium / Body / Xiphoid process",
        "흉골의 위 / 가운데 / 아래 부분"
      ],
      [
        "늑연골",
        "Costal cartilage",
        "늑골과 흉골 쪽을 잇는 연골"
      ],
      [
        "쇄골 · 빗장뼈",
        "Clavicle",
        "흉골 위쪽과 어깨의 견갑골을 연결"
      ]
    ],
    "example": "“Lt. 6th rib” → 환자의 왼쪽 제6늑골.",
    "detail": "1–7번은 각자의 늑연골로 흉골과 연결되고, 8–10번은 위쪽 늑연골을 통해 연결됩니다. 11–12번은 앞쪽이 흉골에 연결되지 않는 뜬갈비뼈입니다.",
    "sources": [
      [
        "OpenStax · The Thoracic Cage",
        "https://openstax.org/books/anatomy-and-physiology-2e/pages/7-4-the-thoracic-cage"
      ]
    ],
    "organs": [
      "rib",
      "sternum"
    ],
    "alsoRegions": []
  },
  {
    "id": "eye",
    "region": "eye",
    "title": "눈: 각막·수정체·망막은 어디일까요?",
    "summary": "빛이 들어오는 앞쪽부터 눈 뒤쪽까지 비교합니다.",
    "category": "장기·신경",
    "keywords": "눈 안과 안구 각막 수정체 망막 시신경 홍채 동공 결막 cornea lens retina optic nerve iris pupil",
    "figure": "<img class=\"atlas-image\" src=\"senses.png\" alt=\"눈: 각막·수정체·망막은 어디일까요?\" loading=\"lazy\" decoding=\"async\">",
    "caption": "위치와 명칭을 비교하는 교육용 모식도입니다. 실제 비율과 다르며 그림의 좌우는 환자 기준으로 읽습니다.",
    "tip": "각막은 앞쪽, 수정체는 그 뒤, 망막은 눈 안쪽 뒤편입니다.",
    "headers": [
      "용어",
      "영문·표기",
      "위치·쉬운 뜻"
    ],
    "rows": [
      [
        "각막",
        "Cornea",
        "눈 앞쪽의 투명한 표면"
      ],
      [
        "홍채 / 동공",
        "Iris / Pupil",
        "눈 색을 만드는 조직 / 그 가운데 빛이 통과하는 구멍"
      ],
      [
        "수정체",
        "Lens",
        "홍채 뒤에서 빛의 초점을 조절"
      ],
      [
        "망막",
        "Retina",
        "눈 안쪽 뒤편의 빛을 감지하는 조직"
      ],
      [
        "시신경",
        "Optic nerve",
        "눈에서 뇌로 시각 신호를 전달"
      ]
    ],
    "example": "“Retina”는 망막, “Cornea”는 각막입니다.",
    "detail": "안와(orbit)는 눈알 자체가 아니라 눈을 담는 뼈 공간입니다. 눈꺼풀(eyelid)과 결막(conjunctiva)도 각막과 구분합니다.",
    "sources": [
      [
        "NEI · How the Eyes Work",
        "https://www.nei.nih.gov/eye-health-information/healthy-vision/how-eyes-work"
      ]
    ],
    "organs": [
      "eye"
    ],
    "alsoRegions": [
      "face"
    ]
  },
  {
    "id": "nose",
    "region": "nose",
    "title": "코: 비강·부비동·비중격을 구분해요",
    "summary": "코 안의 공간과 코 주변 뼛속의 공간을 나눠 봅니다.",
    "category": "장기·신경",
    "keywords": "코 비강 비중격 부비동 축농증 비갑개 상악동 nasal sinus septum PNS",
    "figure": "<img class=\"atlas-image\" src=\"senses.png\" alt=\"코: 비강·부비동·비중격을 구분해요\" loading=\"lazy\" decoding=\"async\">",
    "caption": "위치와 명칭을 비교하는 교육용 모식도입니다. 실제 비율과 다르며 그림의 좌우는 환자 기준으로 읽습니다.",
    "tip": "부비동은 비강과 통하지만 비강 자체와는 다른 공간입니다.",
    "headers": [
      "용어",
      "영문·표기",
      "위치·쉬운 뜻"
    ],
    "rows": [
      [
        "비강",
        "Nasal cavity",
        "코 안쪽의 공기가 지나는 공간"
      ],
      [
        "부비동",
        "Paranasal sinuses",
        "코 주변 뼛속에 있으며 비강과 통하는 공간들"
      ],
      [
        "비중격",
        "Nasal septum",
        "좌우 비강을 나누는 가운데 벽"
      ],
      [
        "하비갑개",
        "Inferior nasal concha / turbinate",
        "코 안쪽 가쪽 벽 아래의 돌출 구조"
      ]
    ],
    "example": "“PNS CT”는 부비동 CT를 가리키는 표기로 쓰입니다.",
    "detail": "코뼈(nasal bone)와 비중격은 같지 않습니다. 부비동은 상악동·전두동·사골동·접형동으로 구분합니다.",
    "sources": [
      [
        "NCI SEER · Nose, Nasal Cavities & Paranasal Sinuses",
        "https://training.seer.cancer.gov/anatomy/respiratory/passages/nose.html"
      ]
    ],
    "organs": [
      "nose"
    ],
    "alsoRegions": [
      "face"
    ]
  },
  {
    "id": "mouth",
    "region": "mouth",
    "title": "입: 구강·혀·입천장·편도를 나눠 봐요",
    "summary": "치아 구조는 치과 메뉴에서, 입 안의 연조직은 여기서 봅니다.",
    "category": "장기·신경",
    "keywords": "입 구강 혀 입천장 경구개 연구개 편도 구개편도 tongue oral cavity palate tonsil",
    "figure": "<img class=\"atlas-image\" src=\"senses.png\" alt=\"입: 구강·혀·입천장·편도를 나눠 봐요\" loading=\"lazy\" decoding=\"async\">",
    "caption": "위치와 명칭을 비교하는 교육용 모식도입니다. 실제 비율과 다르며 그림의 좌우는 환자 기준으로 읽습니다.",
    "tip": "입천장도 앞은 경구개, 뒤는 연구개입니다.",
    "headers": [
      "용어",
      "영문·표기",
      "위치·쉬운 뜻"
    ],
    "rows": [
      [
        "구강",
        "Oral cavity",
        "입 안의 공간"
      ],
      [
        "혀",
        "Tongue",
        "입 안 바닥 쪽의 근육성 기관"
      ],
      [
        "경구개",
        "Hard palate",
        "입천장 앞쪽의 단단한 부분"
      ],
      [
        "연구개",
        "Soft palate",
        "입천장 뒤쪽의 부드러운 부분"
      ],
      [
        "구개편도",
        "Palatine tonsil",
        "입 안 뒤쪽 양옆의 림프조직"
      ]
    ],
    "example": "“Tongue”는 혀, “Palate”는 입천장입니다.",
    "detail": "편도는 구개편도 외에도 종류가 있습니다. 치은(잇몸)·치수·치근은 치과·치아 메뉴의 표와 함께 확인하세요.",
    "sources": [
      [
        "Cleveland Clinic · Mouth",
        "https://my.clevelandclinic.org/health/body/21765-mouth"
      ]
    ],
    "organs": [
      "mouth"
    ],
    "alsoRegions": [
      "face"
    ]
  },
  {
    "id": "ear",
    "region": "ear",
    "title": "귀: 외이·중이·내이의 위치를 비교해요",
    "summary": "외이도 → 고막 → 중이 → 내이의 순서로 봅니다.",
    "category": "장기·신경",
    "keywords": "귀 이비인후과 외이 중이 내이 외이도 고막 달팽이관 ear cochlea tympanic membrane TM",
    "figure": "<img class=\"atlas-image\" src=\"senses.png\" alt=\"귀: 외이·중이·내이의 위치를 비교해요\" loading=\"lazy\" decoding=\"async\">",
    "caption": "위치와 명칭을 비교하는 교육용 모식도입니다. 실제 비율과 다르며 그림의 좌우는 환자 기준으로 읽습니다.",
    "tip": "중이염의 중이는 귀의 가운데 공간입니다.",
    "headers": [
      "용어",
      "영문·표기",
      "위치·쉬운 뜻"
    ],
    "rows": [
      [
        "외이도",
        "External auditory canal",
        "귓바퀴에서 고막까지의 통로"
      ],
      [
        "고막",
        "Tympanic membrane",
        "외이도 끝에서 중이와 경계를 이루는 막"
      ],
      [
        "중이",
        "Middle ear",
        "고막 안쪽, 이소골이 있는 공간"
      ],
      [
        "내이",
        "Inner ear",
        "달팽이관과 전정기관 등이 있는 깊은 부위"
      ],
      [
        "달팽이관",
        "Cochlea",
        "내이에서 소리 신호 변환에 관여하는 구조"
      ]
    ],
    "example": "“TM”이 귀 진료 문맥에 쓰이면 고막을 뜻할 수 있습니다.",
    "detail": "귀의 약어는 진료 맥락을 함께 읽습니다. 달팽이관과 반고리관은 모두 내이 구조이며 서로 역할이 다릅니다.",
    "sources": [
      [
        "NIDCD · How Do We Hear?",
        "https://www.nidcd.nih.gov/health/how-do-we-hear"
      ]
    ],
    "organs": [
      "ear"
    ],
    "alsoRegions": [
      "face"
    ]
  },
  {
    "id": "throat-thyroid",
    "region": "neck",
    "title": "목: 인두·후두·갑상선은 서로 달라요",
    "summary": "음식과 공기의 통로, 목 앞쪽의 내분비기관을 구분합니다.",
    "category": "장기·신경",
    "keywords": "목 경부 인두 후두 갑상선 기관 식도 성대 pharynx larynx thyroid trachea esophagus",
    "figure": "<img class=\"atlas-image\" src=\"neck.png\" alt=\"목: 인두·후두·갑상선은 서로 달라요\" loading=\"lazy\" decoding=\"async\">",
    "caption": "위치와 명칭을 비교하는 교육용 모식도입니다. 실제 비율과 다르며 그림의 좌우는 환자 기준으로 읽습니다.",
    "tip": "후두는 기도의 일부, 갑상선은 그 아래 앞쪽의 내분비기관입니다.",
    "headers": [
      "용어",
      "영문·표기",
      "위치·쉬운 뜻"
    ],
    "rows": [
      [
        "인두",
        "Pharynx",
        "코와 입 뒤에서 아래로 이어지는 통로"
      ],
      [
        "후두",
        "Larynx",
        "인두 아래, 기관 위의 발성·기도 보호 구조"
      ],
      [
        "기관",
        "Trachea",
        "후두에서 가슴으로 내려가는 기도"
      ],
      [
        "식도",
        "Esophagus",
        "기관 뒤에서 위로 이어지는 음식 통로"
      ],
      [
        "갑상선",
        "Thyroid gland",
        "후두 아래, 기관 앞과 양옆의 나비 모양 내분비기관"
      ]
    ],
    "example": "“Thyroid US” → 갑상선 초음파.",
    "detail": "목뼈인 경추(C-spine)는 척추 메뉴에서 볼 수 있습니다. 인두와 후두는 이름이 비슷하지만 같은 구조가 아닙니다.",
    "sources": [
      [
        "NCI SEER · Larynx & Trachea",
        "https://training.seer.cancer.gov/anatomy/respiratory/passages/larynx.html"
      ],
      [
        "NCBI Bookshelf · Anatomy, Head and Neck, Thyroid",
        "https://www.ncbi.nlm.nih.gov/books/NBK470452/"
      ]
    ],
    "organs": [
      "pharynx",
      "larynx",
      "thyroid"
    ],
    "alsoRegions": []
  },
  {
    "id": "female-reproductive",
    "region": "reproductive",
    "title": "여성 생식기: 자궁·경부·난소·난관·질",
    "summary": "골반 안의 기관과 외부 생식기 명칭을 구분합니다.",
    "category": "장기·신경",
    "keywords": "생식기 여성 자궁 자궁경부 난소 난관 질 외음부 산부인과 uterus cervix ovary ovarian fallopian vagina vulva",
    "figure": "<img class=\"atlas-image original-diagram\" src=\"reproductive-female.jpg\" alt=\"여성 생식기: 자궁·경부·난소·난관·질\" loading=\"lazy\" decoding=\"async\">",
    "caption": "원본 도해: NCI SEER Training Modules, Female Reproductive System. 영문 원본을 수정 없이 수록했습니다. 한글·영문 대응은 아래 표를 보세요.",
    "tip": "자궁경부는 자궁의 일부이며, 난소와는 다른 기관입니다.",
    "headers": [
      "용어",
      "영문·표기",
      "위치·쉬운 뜻"
    ],
    "rows": [
      [
        "자궁",
        "Uterus",
        "골반 안의 근육성 기관"
      ],
      [
        "자궁경부",
        "Cervix",
        "자궁 아래쪽, 질과 이어지는 부위"
      ],
      [
        "난소",
        "Ovary",
        "자궁 양옆의 생식샘"
      ],
      [
        "난관",
        "Uterine / Fallopian tube",
        "자궁에서 난소 쪽으로 뻗은 관"
      ],
      [
        "질",
        "Vagina",
        "자궁경부에서 바깥쪽으로 이어지는 통로"
      ],
      [
        "외음부",
        "Vulva",
        "외부 생식기 부위의 총칭"
      ]
    ],
    "example": "“Ovarian”은 난소의, “Cervical”은 이 문맥에서 자궁경부의 뜻입니다.",
    "detail": "Cervical은 목의 뜻으로도 쓰입니다. 자궁경부 관련 표현과 경추 관련 표현을 문맥으로 구분하세요. 요도구와 질 입구는 다릅니다.",
    "sources": [
      [
        "NCI SEER · Female Reproductive System",
        "https://www.training.seer.cancer.gov/anatomy/reproductive/female/"
      ]
    ],
    "organs": [
      "female",
      "uterus",
      "cervix",
      "ovary",
      "tube",
      "vagina",
      "vulva"
    ],
    "alsoRegions": []
  },
  {
    "id": "male-reproductive",
    "region": "reproductive",
    "title": "남성 생식기: 전립선·고환·정관·음경",
    "summary": "방광 아래의 전립선과 음낭 안의 고환을 구분합니다.",
    "category": "장기·신경",
    "keywords": "생식기 남성 전립선 고환 부고환 정관 정낭 음경 음낭 비뇨의학과 prostate testis epididymis scrotum penis vas deferens",
    "figure": "<img class=\"atlas-image original-diagram\" src=\"reproductive-male.jpg\" alt=\"남성 생식기: 전립선·고환·정관·음경\" loading=\"lazy\" decoding=\"async\">",
    "caption": "원본 도해: NCI SEER Training Modules, Male Reproductive System. 영문 원본을 수정 없이 수록했습니다. 한글·영문 대응은 아래 표를 보세요.",
    "tip": "전립선은 방광 아래, 고환은 음낭 안에 있습니다.",
    "headers": [
      "용어",
      "영문·표기",
      "위치·쉬운 뜻"
    ],
    "rows": [
      [
        "전립선",
        "Prostate",
        "방광 아래에서 요도 시작 부분을 둘러싸는 샘"
      ],
      [
        "고환",
        "Testis / Testes",
        "음낭 안의 생식샘"
      ],
      [
        "부고환",
        "Epididymis",
        "고환 뒤쪽에 붙은 관 구조"
      ],
      [
        "정관",
        "Vas / Ductus deferens",
        "부고환에서 정자를 운반하는 관"
      ],
      [
        "정낭",
        "Seminal vesicle",
        "방광 뒤쪽에서 정액 성분 일부를 만드는 샘"
      ],
      [
        "음낭 / 음경",
        "Scrotum / Penis",
        "고환을 감싸는 피부 주머니 / 외부 생식기관"
      ]
    ],
    "example": "“Prostate”는 전립선, “Testis”는 고환입니다.",
    "detail": "요관(ureter)은 신장→방광, 요도(urethra)는 방광→몸 밖, 정관(vas deferens)은 정자를 운반하는 관입니다. 서로 바꿔 읽지 않습니다.",
    "sources": [
      [
        "NCI SEER · Male Reproductive System",
        "https://www.training.seer.cancer.gov/anatomy/reproductive/male/"
      ]
    ],
    "organs": [
      "male",
      "prostate",
      "testis",
      "epididymis",
      "vas",
      "penis",
      "scrotum"
    ],
    "alsoRegions": []
  },
  {
    "id": "breast",
    "region": "breast",
    "title": "유방: 유선·유관·유두·유륜을 구분해요",
    "summary": "유방은 가슴 부위의 조직이며 폐나 늑골과 다릅니다.",
    "category": "장기·신경",
    "keywords": "유방 유선 유관 유두 유륜 breast mammary nipple areola duct",
    "figure": "<img class=\"atlas-image\" src=\"breast.jpg\" alt=\"유방: 유선·유관·유두·유륜을 구분해요\" loading=\"lazy\" decoding=\"async\">",
    "caption": "원본 도해: National Cancer Institute, Breast illustration (1985), 공공저작물. 원본을 수정 없이 수록했습니다. 한글·영문 명칭은 아래 표를 보세요.",
    "tip": "유방의 뒤에는 대흉근과 가슴뼈들이 있습니다.",
    "headers": [
      "용어",
      "영문·표기",
      "위치·쉬운 뜻"
    ],
    "rows": [
      [
        "유방",
        "Breast",
        "가슴 앞쪽, 대흉근 위의 조직"
      ],
      [
        "유선",
        "Mammary gland",
        "유방 안의 샘 조직"
      ],
      [
        "유관",
        "Lactiferous duct",
        "샘에서 유두 쪽으로 이어지는 관"
      ],
      [
        "유두",
        "Nipple",
        "유방 표면의 돌출 부분"
      ],
      [
        "유륜",
        "Areola",
        "유두 주변의 색소가 있는 부위"
      ]
    ],
    "example": "“Breast US”는 유방 초음파입니다.",
    "detail": "유방·유두·유륜은 같은 범위의 명칭이 아닙니다. 유방의 좌우도 환자 기준으로 읽습니다.",
    "sources": [
      [
        "NCI SEER · Mammary Glands",
        "https://www.training.seer.cancer.gov/anatomy/reproductive/female/glands.html"
      ]
    ],
    "organs": [
      "breast"
    ],
    "alsoRegions": [
      "chest"
    ]
  },
  {
    "id": "pelvis-hip",
    "region": "pelvis",
    "title": "골반과 고관절, 같은 부위가 아니에요",
    "summary": "골반은 뼈의 고리, 고관절은 골반과 대퇴골이 만나는 관절입니다.",
    "category": "뼈·관절",
    "keywords": "골반 고관절 비구 대퇴골두 천골 pelvis hip acetabulum femoral head sacrum",
    "figure": "<img class=\"atlas-image\" src=\"joints.png\" alt=\"골반과 고관절, 같은 부위가 아니에요\" loading=\"lazy\" decoding=\"async\">",
    "caption": "위치와 명칭을 비교하는 교육용 모식도입니다. 실제 비율과 다르며 그림의 좌우는 환자 기준으로 읽습니다.",
    "tip": "골반 전체와 고관절 한쪽은 검사 범위가 다릅니다.",
    "headers": [
      "용어",
      "영문·표기",
      "위치·쉬운 뜻"
    ],
    "rows": [
      [
        "골반",
        "Pelvis",
        "양쪽 엉덩뼈와 천골 등이 이루는 뼈 구조"
      ],
      [
        "고관절",
        "Hip joint",
        "골반의 비구와 대퇴골두가 만나는 관절"
      ],
      [
        "비구",
        "Acetabulum",
        "대퇴골두가 들어가는 골반의 오목한 부분"
      ],
      [
        "대퇴골두",
        "Femoral head",
        "고관절을 이루는 대퇴골의 둥근 윗부분"
      ],
      [
        "천골",
        "Sacrum",
        "골반 뒤쪽 중앙, 척추 아래의 뼈"
      ]
    ],
    "example": "“Pelvis”는 골반, “Rt. hip”은 오른쪽 고관절 부위입니다.",
    "detail": "대퇴골 경부는 골두 바로 아래의 목 부분입니다. 대퇴골의 자세한 구역은 허벅지 메뉴에서 볼 수 있습니다.",
    "sources": [
      [
        "OpenStax · The Pelvic Girdle and Pelvis",
        "https://openstax.org/books/anatomy-and-physiology-2e/pages/8-3-the-pelvic-girdle-and-pelvis"
      ],
      [
        "Johns Hopkins Medicine · Anatomy of a Joint",
        "https://www.hopkinsmedicine.org/health/wellness-and-prevention/anatomy-of-a-joint"
      ]
    ],
    "organs": [],
    "alsoRegions": []
  },
  {
    "id": "elbow",
    "region": "elbow",
    "title": "팔꿈치: 상완골·요골·척골이 만나요",
    "summary": "주관절과 주두를 구분합니다.",
    "category": "뼈·관절",
    "keywords": "팔꿈치 주관절 주두 요골두 elbow olecranon radial head",
    "figure": "<img class=\"atlas-image\" src=\"joints.png\" alt=\"팔꿈치: 상완골·요골·척골이 만나요\" loading=\"lazy\" decoding=\"async\">",
    "caption": "위치와 명칭을 비교하는 교육용 모식도입니다. 실제 비율과 다르며 그림의 좌우는 환자 기준으로 읽습니다.",
    "tip": "주관절은 관절 이름, 주두는 척골의 한 부분입니다.",
    "headers": [
      "용어",
      "영문·표기",
      "위치·쉬운 뜻"
    ],
    "rows": [
      [
        "팔꿈치 · 주관절",
        "Elbow joint",
        "윗팔과 아래팔을 잇는 관절 부위"
      ],
      [
        "주두",
        "Olecranon",
        "팔꿈치 뒤에서 만져지는 척골의 돌출부"
      ],
      [
        "요골두",
        "Radial head",
        "요골의 팔꿈치 쪽 둥근 끝"
      ],
      [
        "상완골 원위부",
        "Distal humerus",
        "상완골의 팔꿈치 쪽 끝"
      ]
    ],
    "example": "“Olecranon fracture” → 주두 골절.",
    "detail": "주관절 주변의 뼈 이름과 골절 부위는 구분해 읽습니다. 요골과 척골의 긴 몸통은 아래팔 메뉴에서 볼 수 있습니다.",
    "sources": [
      [
        "OpenStax · Bones of the Upper Limb",
        "https://openstax.org/books/anatomy-and-physiology-2e/pages/8-2-bones-of-the-upper-limb"
      ],
      [
        "Johns Hopkins Medicine · Anatomy of a Joint",
        "https://www.hopkinsmedicine.org/health/wellness-and-prevention/anatomy-of-a-joint"
      ]
    ],
    "organs": [],
    "alsoRegions": []
  },
  {
    "id": "wrist",
    "region": "wrist",
    "title": "손목: 원위 요골과 수근골을 구분해요",
    "summary": "완관절 주변의 아래팔뼈 끝과 손목뼈를 비교합니다.",
    "category": "뼈·관절",
    "keywords": "손목 완관절 원위 요골 수근골 주상골 wrist distal radius carpal scaphoid",
    "figure": "<img class=\"atlas-image\" src=\"joints.png\" alt=\"손목: 원위 요골과 수근골을 구분해요\" loading=\"lazy\" decoding=\"async\">",
    "caption": "위치와 명칭을 비교하는 교육용 모식도입니다. 실제 비율과 다르며 그림의 좌우는 환자 기준으로 읽습니다.",
    "tip": "원위 요골은 아래팔뼈의 끝부분, 수근골은 손목의 작은 뼈들입니다.",
    "headers": [
      "용어",
      "영문·표기",
      "위치·쉬운 뜻"
    ],
    "rows": [
      [
        "손목 · 완관절",
        "Wrist",
        "아래팔과 손을 잇는 관절 부위"
      ],
      [
        "원위 요골",
        "Distal radius",
        "요골의 손목 쪽 끝부분"
      ],
      [
        "수근골",
        "Carpal bones",
        "손목 부위의 작은 뼈 8개"
      ],
      [
        "주상골",
        "Scaphoid",
        "엄지손가락 쪽 수근골 중 하나"
      ]
    ],
    "example": "“Distal radius fracture” → 원위 요골 골절.",
    "detail": "Scaphoid는 손목의 주상골입니다. 발의 navicular도 주상골로 부르므로 부위와 영문을 함께 읽습니다.",
    "sources": [
      [
        "OpenStax · Bones of the Upper Limb",
        "https://openstax.org/books/anatomy-and-physiology-2e/pages/8-2-bones-of-the-upper-limb"
      ],
      [
        "Johns Hopkins Medicine · Anatomy of a Joint",
        "https://www.hopkinsmedicine.org/health/wellness-and-prevention/anatomy-of-a-joint"
      ]
    ],
    "organs": [],
    "alsoRegions": []
  },
  {
    "id": "ankle",
    "region": "ankle",
    "title": "발목: 내과·외과는 복사뼈 위치예요",
    "summary": "정형외과 문맥의 내과·외과는 진료과 이름과 다를 수 있습니다.",
    "category": "뼈·관절",
    "keywords": "발목 족관절 복사뼈 내과 외과 거골 ankle malleolus medial lateral talus",
    "figure": "<img class=\"atlas-image\" src=\"joints.png\" alt=\"발목: 내과·외과는 복사뼈 위치예요\" loading=\"lazy\" decoding=\"async\">",
    "caption": "위치와 명칭을 비교하는 교육용 모식도입니다. 실제 비율과 다르며 그림의 좌우는 환자 기준으로 읽습니다.",
    "tip": "내과는 경골 쪽, 외과는 비골 쪽입니다.",
    "headers": [
      "용어",
      "영문·표기",
      "위치·쉬운 뜻"
    ],
    "rows": [
      [
        "발목 · 족관절",
        "Ankle joint",
        "종아리와 발 사이의 관절 부위"
      ],
      [
        "내과",
        "Medial malleolus",
        "경골 아래쪽의 안쪽 복사뼈"
      ],
      [
        "외과",
        "Lateral malleolus",
        "비골 아래쪽의 바깥 복사뼈"
      ],
      [
        "거골",
        "Talus",
        "경골·비골 아래에서 발목 관절을 이루는 뼈"
      ]
    ],
    "example": "“Lateral malleolus fracture” → 외과(바깥 복사뼈) 골절.",
    "detail": "내·외측은 몸의 정중선 기준입니다. 종아리의 경골·비골과 발의 족근골·중족골은 각 메뉴에서도 볼 수 있습니다.",
    "sources": [
      [
        "OpenStax · Bones of the Lower Limb",
        "https://openstax.org/books/anatomy-and-physiology-2e/pages/8-4-bones-of-the-lower-limb"
      ],
      [
        "Johns Hopkins Medicine · Anatomy of a Joint",
        "https://www.hopkinsmedicine.org/health/wellness-and-prevention/anatomy-of-a-joint"
      ]
    ],
    "organs": [],
    "alsoRegions": []
  }
]);
const clavicleTopic=topics.find(t=>t.id==='clavicle');clavicleTopic.alsoRegions=['chest'];clavicleTopic.organs=['clavicle'];
const faceBoneTopic=topics.find(t=>t.id==='facial-bones');faceBoneTopic.organs=['facebones'];
const dentalTopic=topics.find(t=>t.id==='dental-structure');dentalTopic.alsoRegions=['face'];dentalTopic.organs=['tooth'];
render();
