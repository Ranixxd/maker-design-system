# 프로젝트 지시서 — maker-design-system

여기는 **부품과 토큰을 만드는 곳**이지, 화면을 만드는 곳이 아니다.
쓰는 쪽(웹·앱)의 사정으로 여기를 고치기 전에 **그 사정이 정말 이 레포의 문제인지** 먼저 가른다.

## 여기를 고치면 두 곳이 같이 움직인다

| 쓰는 곳 | 어떻게 받나 |
|---|---|
| 웹 — 카톡테마·배경화면 메이커 | `web/`이 npm `github:Ranixxd/maker-design-system`으로 받는다. 빌드 없이 나가는 페이지는 루트 `tokens/`의 토큰 CSS 사본을 링크한다 |
| 앱 — 덕꾸 (`dukku`) | npm의 `maker-design-system/native`: 토큰만 받는다. 부품과 규칙은 앱 스토리북에 따로 있다(아래 "앱과 같이 쓰는 것은 토큰뿐이다") |

**push만으로는 어느 쪽에도 안 간다.** 쓰는 쪽 `package-lock.json`에 커밋 해시가 박혀 있고,
배포는 `npm ci`로 그 해시를 그대로 받는다.

**로컬에서는 안 드러난다.** 웹 `vite.config.js`의 별칭은 개발 서버에서만 옆 폴더 소스를 보고,
빌드만 설치된 패키지를 본다.

### 그래서 낼 때는

1. 여기서 커밋하고 push한다
2. 쓰는 쪽에서 `npm install maker-design-system@github:Ranixxd/maker-design-system`
3. **`package-lock.json`을 함께 커밋한다**
4. 쓰는 쪽에서 `npm run build`로 확인한다 — 이때만 실제 패키지를 본다

토큰을 고쳤으면 웹 루트 `tokens/`의 사본도 같은 값으로 갱신한다.

## 토큰

### 팔레트는 `colors.css` 안에서만 쓴다

`--color-gray-*` `--color-sky-*` `--color-red-*` `--color-black*` `--color-white*`는
**시멘틱 토큰을 정의할 때만** 쓴다. 컴포넌트 CSS나 쓰는 쪽 레이아웃에서 직접
참조하면 안 된다. 타이포도 같다 — `--font-size-*`를 낱개로 쓰지 말고
`.text-heading-*` `.text-body-*` `.text-label-*` 클래스를 쓴다.

### 타이포 클래스는 새로 만들지 않는다

`.text-heading-*` `.text-body-*` `.text-label-*` 안에서 고른다. 딱 맞는 단계가 없어 보여도
가장 가까운 것을 쓴다. 사람이 더하자고 할 때만 늘린다. 색·반경처럼 "없으면 제안하고 더한다"가
**타이포에는 해당하지 않는다.** 용도는 `typography.mdx`의 표에 있다.

### 필요한 시멘틱 토큰이 없으면 **먼저 사람에게 제안한다**

없다는 것은 팔레트를 써도 된다는 뜻이 아니라, **여기에 자리를 만들어야 한다**는 뜻이다.
다만 **혼자 정하지 않는다** — 어떤 이름으로 어느 팔레트를 참조할지 제안하고,
승인을 받은 뒤에 `colors.css`에 넣는다.

대비가 모자란다는 것도 팔레트를 꺼낼 이유가 되지 않고, 옆 역할의 토큰을 빌려올
이유도 되지 않는다(`text-link`는 링크가 걸린 글자에만 쓴다). 대비 수치는 **사람에게
넘기는 판단 재료**이지, 내가 토큰을 갈아치울 근거가 아니다.

### 토큰을 고치면 세 곳을 함께 고친다

값이 **CSS와 문서 양쪽에 적혀 있다.** `TokenComponents.jsx`의 표는 자동으로 읽지
않고 손으로 적은 값이다. 한 곳만 고치면 문서가 거짓말이 된다.

| 고친 파일 | 함께 고칠 곳 |
|---|---|
| `tokens/colors.css` | `TokenComponents.jsx`의 `BgColorTable`·`TextColorTable`·`BorderColorTable`·`IconColorTable` (참조 팔레트와 용도), `semantic-color.mdx`·`color.mdx` |
| `tokens/typography.css` | `TypographyTable` (size·weight·lh를 그대로 적어 둔다), `typography.mdx` |
| `tokens/spacing.css` | `SpacingTable`·`SemanticSpacingTable`, `spacing.mdx` |
| `tokens/radius.css` | `RadiusTable` (값과 "어디에 쓰나"), `radius.mdx` |
| `tokens/shadow.css` | `ShadowTable`, `shadow.mdx` |

**CSS 토큰을 고치면 `node scripts/native-tokens.js`로 앱용 사본(`src/tokens/native.js`·`native.d.ts`)을 다시 만들어 함께 커밋한다.** `build`와 `prepare`도 부르지만, 커밋된 파일이 CSS와 다르면 앱이 옛 값을 본다. 손으로 고치지 않는다.

**쓰는 쪽 저장소도 본다.** 토큰을 지우거나 이름을 바꾸면 웹·앱이 조용히 깨진다.
웹에는 `.claude/check-tokens.js`가 있어 없는 토큰을 잡아 주지만, 그것도 사본이 갱신된 뒤에나 안다.

## 문서

**UX·UI 규칙만 적는다.** 서버·로직·정책·법적 판단, 내부 문서 경로는 적지 않는다.
사용자가 누구인지, 어떻게 느끼고 무엇을 아는지 판단하는 말도 쓰지 않는다. 문서, 스토리, 주석, 커밋 메시지 모두 같다.

**별도 파일을 새로 만들지 않는다**(웹·앱 공통 글 기준인 `src/foundations/UxWriting.mdx`, 웹·앱 공통 화면 동작 규칙인 `src/foundations/UxRules.mdx`만 예외). 보충할 것이 있으면 해당 토큰·컴포넌트의
기존 MDX에 덧붙인다. 관리할 파일을 늘리면 어느 것이 최신인지 알 수 없게 된다.

**MDX에는 UX·UI 판단의 배경을 날짜와 함께 남긴다.** "무엇이 있다"만이 아니라
"왜 그 값인가"를 적는다(`text-default`를 gray-900에서 gray-800으로 눅인 이유,
`bg-overlay-blur`를 따로 만든 이유).

**말투는 한다체다.** 쓰는 쪽 서비스의 사용자 문구는 해요체이지만, 여기 문서는
사용자가 아니라 만드는 사람이 읽는다.

## 부품

- **작업 전 해당 컴포넌트의 MDX를 먼저 읽는다.** 버튼을 고치면 Button 문서를
  읽고 거기 쓰인 토큰과 패턴만 참조한다. 관련 없는 부품까지 훑지 않는다
- **MDX와 함께 `X.stories.jsx`도 읽는다.** 쓰는 쪽 규칙(늘어놓는 간격, 넘칠 때 처리,
  감싸는 요소가 할 일)이 거기 적혀 있다. **내가 만들어 둔 마크업을 부품으로 바꿔 끼우는 것도
  처음 쓰는 것에 든다** — 그때도 읽고, 부품이 이미 정한 내 CSS는 같이 걷는다
- **없는 부품을 새로 만들어야 할 것 같으면 먼저 사람에게 묻는다.** 부품이 하나 늘면
  웹·앱이 함께 이고 간다. 한 곳에서만 쓰는 것을 부품으로 올릴지는 사람이 정한다
- 폴더 하나에 `X.jsx` `X.module.css` `X.stories.jsx` `index.js` 넷을 둔다
- **`src/index.js`에 내보내기를 더한다.** 파일을 직접 가리키지 말고 폴더의
  `index.js`를 통한다 — 기본 내보내기가 없는 것(Radio, Toast)에서 어긋난다
- 짝이 있어야 뜻이 사는 부품은 이름으로 내보낸다(`RadioGroup`/`Radio`,
  `ToastProvider`/`useToast`)
- **부품을 언제 쓰나(쓰임 규칙)는 이 파일이 아니라 그 부품의 `X.stories.jsx` 설명에 적는다.**
  이 파일에는 일하는 법(언제 MDS를 보나, 무엇을 함께 고치나)만 둔다

### 앱과 같이 쓰는 것은 토큰뿐이다

덕꾸 앱(React Native)은 여기 부품을 못 쓴다. 웹 부품은 HTML·CSS, 앱은 `View`·`Pressable`이라 코드를 합칠 수 없다.
그리고 **경험이 달라 규칙도 달라진다**(운영체제 약속, 누르는 방식, 뒤로 가기, 시트). 그래서 나눈다.

| 무엇 | 어디 |
|---|---|
| 토큰(색, 간격, 반경, 타이포 역할, 움직임, 그림자) | **여기가 원본, 웹·앱 공통.** 앱은 `maker-design-system/native`로 받는다(팔레트와 `bg-hover`는 담지 않는다) |
| 서비스 철학·가치와 말투 | 웹·앱 공통. `src/foundations/UxWriting.mdx`(스토리북 Foundations › UX 라이팅) |
| 웹·앱 공통 화면 동작 규칙 | 웹·앱 공통. `src/foundations/UxRules.mdx`(스토리북 Foundations › UX 규칙). 규칙 하나는 `## 상황` 제목 아래 규칙 → 예시 → 이유 순 |
| 웹 부품과 그 규칙·위계 | 여기 stories |
| 앱 부품과 그 규칙·위계(운영체제 약속 포함) | **dukku 레포 앱 스토리북**(`npm run storybook`, `components/**/*.stories.tsx`·`components/docs/*.mdx`). 여기에 적지 않는다 |

- 이 레포 stories에 "앱(덕꾸)에서는…" 단락을 쓰지 않는다. 앱 규칙은 앱 스토리북에 쓴다
- 이름(variant·size)은 맞으면 좋지만 따라야 하는 규칙은 아니다. 경험이 다르면 앱이 다른 이름을 써도 된다

### React를 두 벌 만들지 않는다

React와 lucide-react는 번들에 넣지 않는다(`peerDependencies`). 넣으면 쓰는 쪽 앱에
React가 두 벌 올라가 `Invalid hook call`로 화면이 통째로 안 뜬다. 이 레포에도
자기 `node_modules/react`가 있다(스토리북이 쓴다) — 쓰는 쪽에서 별칭으로 이
소스를 끌어올 때 `dedupe`가 그것을 막고 있다.

`dist`는 커밋하지 않는다. `package.json`의 `prepare`가 설치 시점에 빌드를 부른다.

## 내기 전에

```bash
npm run build      # 라이브러리 → dist/. 여기서만 나는 문제가 있다
npm run dev        # Storybook, localhost:6007
```

**빌드를 한 번 돌린다.** 개발 서버는 소스를 직접 보므로 빌드에서만 나는 문제는 `npm run dev`로 안 잡힌다.

## 커밋·푸시

- **명시적으로 "푸시해줘"라고 하기 전까지 push하지 않는다.** 여기의 push는 웹·앱에 번지는 변경이다
- **브랜치를 만들지 않는다.** main에서 바로 작업한다
- **커밋 메시지는 한국어로.** 무엇을 바꿨는지가 아니라 **왜 그렇게 정했는지**를 쓴다
- 한 부품을 만드는 과정 전체가 한 커밋이다. 대화가 여러 번 오갔다고 커밋을
  그만큼 뜨지 않는다
