import { useState } from 'react';
import ImageViewer from './ImageViewer';
import Button from '../Button/Button';
import SegmentedControl from '../SegmentedControl/SegmentedControl';

export default {
  title: 'Components/ImageViewer',
  component: ImageViewer,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: `
이미지 한 장을 화면 위에 띄워 길게 눌러 저장하게 하는 전체 화면 오버레이. 배경화면 저장 모달, 짤 저장 모달, 짤줍보드 짤 상세가 쓴다.

**쓰지 않는 곳**: 자체 URL이 있는 페이지(냉장고 그림, 배경 자랑 글)는 이것을 쓰지 않고 자체 레이아웃으로 그린다.

**구성**
- 상단 바: 오른쪽 닫기, 왼쪽은 있으면 보조 기능(\`lead\`, ⋯ 메뉴 등)
- 바디: 남은 높이를 다 쓴다. 내부는 저장 안내 > 이미지 위 슬롯 > 이미지 > 내용 순서로 정해져 있다
- 푸터: 버튼 행(\`footer\`). 화면 하단에 고정된다

**동작**
- 이미지는 남은 영역에 원본 비율로 맞춘다. 원본보다 확대하지 않는다
- 지표(\`meta\`)는 이미지 하단 가운데에 겹쳐 표시되고 포인터 이벤트를 받지 않는다(길게 눌러 저장이 이미지에 닿는다). 이미지가 없으면(삭제된 짤) 이미지 영역에 한 줄로 표시되고, 내용이 그 아래 온다
- 저장 안내(\`hint\`)는 이미지 위쪽에 배치한다. \`<a download>\`로 받으면 폰에서는 사진첩이 아니라 '내 파일'로 들어가므로, 길게 눌러 저장하도록 이미지를 보기 전에 알린다

| prop | 쓰는 법 |
|---|---|
| \`label\` | 다이얼로그 이름(스크린 리더) |
| \`onClose\` | 닫기·바깥 영역 누르기·Esc·(사용처가 연결하면) 뒤로 가기 |
| \`lead\` | 상단 바 왼쪽 |
| \`hint\` | 저장 안내. \`null\`이면 안 둔다 |
| \`src\` / \`alt\` | 이미지. 없으면 이미지 없이 내용만 표시된다(삭제된 이미지) |
| \`imageClassName\` | 이미지의 테두리·radius·배경(배경화면처럼 프레임이 있는 이미지). 크기는 건드리지 않는다 |
| \`above\` | 저장 안내와 이미지 사이 슬롯. 이미지를 바꾸는 탭처럼 이미지보다 먼저 볼 것. 이미지는 이 슬롯을 뺀 영역에 맞춘다 |
| \`caption\` | 이미지 아래 내용 한 줄(짤 제목 등) |
| \`below\` | 이미지(와 caption) 바로 아래 슬롯. 광고처럼 결과물에 붙여 보일 것. 이미지는 이 슬롯을 뺀 영역에 맞춘다 |
| \`meta\` | 이미지 하단 가운데에 겹쳐 표시되는 지표 한 줄(👀 · ❤️, 회차 · ❤️ 등) |
| \`footer\` | 푸터 버튼 행 |
| \`children\` | 내용 아래 덧붙는 것(떠 있는 스티커 등). 이미지 크기 계산에도 사이 간격에도 넣지 않는다 |
| \`escBlocked\` | 위에 다른 모달이 떠 있는 동안 \`true\`. Esc는 그 모달이 처리한다 |

**사용처가 지킬 것**
- 바디 내부를 직접 그리지 않는다. 이미지·내용·지표는 prop으로 넘기고, 바디 내부 간격을 덮어쓰지 않는다
- 스크림은 \`--z-modal-scrim\`이다. 위에 띄우는 신고 모달은 DOM에서 이것보다 뒤에 둔다
        `,
      },
    },
  },
};

const 그림 = (w, h, fill) => 'data:image/svg+xml;utf8,' + encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><rect width="100%" height="100%" fill="${fill}"/></svg>`);

export const SaveWithFooter = {
  name: '저장 모달(footer 버튼)',
  render: () => (
    <div style={{ height: '100vh' }}>
      <ImageViewer label="배경화면 저장" onClose={() => {}} src={그림(1440, 3120, '#cdeffd')} alt="만들어진 배경화면" /* @token-ok 샘플 이미지 색 */
        footer={<Button variant="secondary" size="md">자랑하기</Button>} />
    </div>
  ),
};

export const WithCaption = {
  name: 'caption·meta(짤 상세)',
  render: () => (
    <div style={{ height: '100vh' }}>
      <ImageViewer label="짤 보기" onClose={() => {}} src={그림(600, 600, '#ffe2ec')} alt="" /* @token-ok 샘플 이미지 색 */
        caption="한석원 염력" meta="👀 30 · ❤️ 15" />
    </div>
  ),
};

export const DeletedImage = {
  name: '이미지 없음(삭제된 짤)',
  render: () => (
    <div style={{ height: '100vh' }}>
      <ImageViewer label="명예의 짤" onClose={() => {}} hint={null} caption="삭제된 짤이에요." meta="10월 3일 회차 · ❤️ 15" />
    </div>
  ),
};

const 위슬롯 = () => {
  const [os, setOs] = useState('mac');
  return (
    <div style={{ height: '100vh' }}>
      <ImageViewer label="아이콘 저장" onClose={() => {}} hint={null}
        src={그림(512, 512, os === 'mac' ? '#cdeffd' : '#ffe2ec')} alt="" /* @token-ok 샘플 이미지 색 */
        above={<SegmentedControl label="운영체제" value={os} onChange={setOs}
          items={[{ value: 'mac', label: '맥' }, { value: 'win', label: '윈도우' }]} />}
        below={<Button variant="primary" size="md" style={{ width: '100%' }}>저장하기</Button>} />
    </div>
  );
};

export const WithAbove = {
  name: 'above·below(이미지 위 탭, 아래 버튼)',
  render: () => <위슬롯 />,
};
