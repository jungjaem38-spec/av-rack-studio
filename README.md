# AV Rack Studio

영상·음향 장비의 19인치 랙 배치와 실제 크기를 브라우저에서 확인합니다.

[AV Rack Studio 열기](https://jungjaem38-spec.github.io/av-rack-studio/)

## 사용 방법

1. 랙 용량과 외형 치수, 사용 가능한 깊이를 정합니다.
2. 장비 규격을 직접 입력하거나 DWG 전면도를 가져옵니다. 자동 계산한 높이와 실제 깊이를 확인하세요.
3. 장비 목록에서 순서를 바꾸고 정면과 3D 화면에서 사람과 크기를 비교합니다.
4. 계속 편집할 구성은 JSON으로, 제안서에 쓸 화면은 PNG로 저장합니다.

기본 장비 이미지는 Audio, Video, Network, Power, PA, Controller, Etc 분류의 82종이며, 한글·영문 검색을 지원합니다. 이미지와 장비명·규격은 독립적으로 선택할 수 있습니다(공판넬은 해당 U의 규격을 적용). 신규 사진 업로드는 제공하지 않으며, 이전에 저장한 구성이나 라이브러리의 사진은 기존대로 표시합니다.

현재 구성은 사용 중인 브라우저에 보관됩니다. 기기나 주소를 바꾸기 전 JSON 파일을 내려받아 새 화면의 폴더 버튼으로 가져오세요. 개인 구성 파일을 공개 저장소에 올릴 필요가 없습니다.

## 실행 및 라이선스

빌드 없이 정적 웹 서버에서 실행할 수 있습니다. 앱 설치에는 HTTPS 또는 localhost를 사용하세요. DWG 기능은 최초 실행 시 판독기를 내려받습니다.

[도움말 및 오픈소스 고지](https://jungjaem38-spec.github.io/av-rack-studio/about.html) · [GPL v3](COPYING.txt)

DWG 변환은 @mlightcad/libredwg-web 0.10.0을 사용합니다. 도움말에서 소스 자료를 받을 수 있습니다. libredwg-source-1.bin 및 libredwg-source-2.bin을 순서대로 이어 붙이면 원본 tar.gz가 됩니다.
