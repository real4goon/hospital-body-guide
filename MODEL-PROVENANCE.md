# 3D 인체 모형의 출처와 보완 내역

적용일: 2026-12-15. 이 사이트는 3D 모형으로 용어 자료를 찾는 교육용 탐색기입니다. 실제 환자의 체형·진단·수술 범위를 재현하지 않습니다.

## 기본 모형

- open-anatomy-3d 0.1.0의 anatomy-male.glb와 anatomy-female.glb. 원본 파일 수정 없음.
- BodyParts3D © DBCLS, CC BY 4.0; 여성 장기 HuBMAP HRA 3D Reference Organs, CC BY 4.0; 여성 체표 MakeHuman, CC0. 원본 가공 내역은 MODEL-ATTRIBUTION.md에 보존했습니다.
- 사이트는 표시 색·표시 층·시점과 자료 연결을 구성했습니다. 관절·손가락 등 합쳐진 구조는 큰 이름 버튼으로 세분합니다. 모형에 있는 모든 구조의 개별 자료가 수록된 것은 아닙니다.

## 폐 표면 보완

기본 모형의 lung_l·lung_r는 폐 실질의 바깥 면이 아니라 기관지·혈관 가지를 포함합니다. 이를 폐의 전체 모양으로 표시하지 않도록 장기 보기에서 해당 가지 묶음을 숨기고 별도의 폐엽 표면을 사용했습니다. 중앙의 bronchi·trachea는 그대로 표시합니다.

출처: Kristen Browne and Heidi Schlehlein. 2024. **3D Reference Organ for Lung, Male v1.4**, HuBMAP Human Reference Atlas, CC BY 4.0. https://doi.org/10.48539/HBM532.KLZD.394

원본: https://cdn.humanatlas.io/digital-objects/ref-organ/lung-male/v1.4/assets/3d-vh-m-lung.glb

원본 노드 VH_M_lungs_R_upper_lobe / R_middle_lobe / R_lower_lobe / L_upper_lobe / L_lower_lobe 아래의 표면 조각을 추출해 다섯 폐엽으로 저장했습니다. 자식 변환은 정점과 법선에 반영했고, 별도 중복 hilum 및 기관지·연골은 제외했습니다. 결과는 16,664개 삼각형, 421,652바이트의 lung-surfaces.glb입니다. 원본의 좌우 구분을 유지했습니다.

표시할 때 원본 인체의 기관지 묶음 경계와 체고를 기준으로 크기·위치를 대략 맞춥니다. 좌우 폭은 원본 가지의 전체 폭 × 1.12, 깊이는 × 0.95, 높이는 체고 × 0.163이며 위쪽 높이를 맞춥니다. 이는 학습용 가시화를 위한 경계 기반 배치이며 환자 해부학이나 정확한 장기 간 접촉을 검증한 정합이 아닙니다. 여성 모형에서도 남성 참고 폐 표면의 크기·위치를 조정해 쓰므로 여성 고유 형상으로 해석하면 안 됩니다.

## 표시와 코드

Three.js 0.187.0, MIT. Meshoptimizer decoder 1.1, Copyright (C) 2016–2026 Arseny Kapoulkine, MIT. 모델·번들·글꼴은 모두 저장소에 포함하며 외부 CDN에 실행을 맡기지 않습니다. 원본 모형 2개는 각각 약 7.6MB와 8.1MB이며, 여성 모형은 선택 시 불러옵니다.

출처 기관과 저작자는 이 사이트를 승인하거나 감수하지 않았습니다. 모델 라이선스와 기존 의학용어의 내용 출처는 sources.html에 구분했습니다.


## 2026-12-15 표시 편의 조정

남성 모형의 체표 복사본에서 x=±0.045m, y=0.70~0.875m, z>0.025m에 해당하는 외부 생식기 부근을 부드러운 가중치로 최대 22% 축소합니다. 체표 정점만 조정하고 접합부에는 완만한 감쇠를 적용합니다. 내부 기관과 원본 GLB 파일은 바꾸지 않았습니다. 이는 화면 표현에 대한 요청을 반영한 조형 조정이므로 실제 해부 비율로 해석하면 안 됩니다. 구현은 anatomy-display.mjs에 기재했습니다.
