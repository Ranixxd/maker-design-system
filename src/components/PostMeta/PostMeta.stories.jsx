import PostMeta from './PostMeta';
import IconButton from '../IconButton/IconButton';

export default {
  title: 'Components/PostMeta',
  component: PostMeta,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
글 상세의 메타 묶음. 남이 올린 글(템플릿, 배경화면 등) 상세에서 이미지 아래에 배치된다. 앞으로 생기는 글 상세도 이것을 쓴다.

**차례는 늘 같다**
1. 묶음 1: 제목 / 내용 / 게시 시간. 각각 없을 수 있고, 셋 다 없으면 묶음째 없다
2. 묶음 2: 사진 | 닉네임 | 최애 명찰, 그 아래 SNS. **늘 표시된다**
3. 묶음 3: 지표(좋아요·이어 만들기). 없으면 묶음째 없다
4. 맨 아래 [⋯]: 있으면 혼자 한 행, 오른쪽 끝

**규칙**
- 내용은 넘긴 줄바꿈 그대로 보인다
- \`time\`은 텍스트나 \`<time>\` 요소를 넘긴다. \`takesLabel\`은 이어 만든 수 뒤에 붙는 텍스트다(예: '명이 이어 만들었어요')
- 좋아요·이어 만들기는 \`likes\`·\`takes\`·\`takesLabel\` 값으로 넘기면 PostMeta가 \`StatLine\`으로 렌더링한다
  - 지표의 스크린 리더 이름을 바꾸는 \`likesAriaLabel\`·\`takesAriaLabel\`도 \`StatLine\`에 그대로 넘긴다
- 최애 명찰의 앞말은 \`favoriteLabel\`(기본 '최애')로 바꾼다. 텍스트면 뒤에 ": 이름"이 붙고, 형식이 다르면 \`(favorite) => 완성된 글\` 함수를 준다
- \`avatar\`가 \`undefined\`면 사진 영역을 두지 않는다(사진을 보이지 않는 기간·서비스). 빈 문자열이면 \`avatarFallback\` 이미지
- SNS·[⋯]는 사용처가 렌더링해 넘긴다. 좋아요·이어 만들기가 아닌 지표가 생기면 \`stats\`로 렌더링해 넘긴다(주면 값 대신 표시된다)
- [⋯]는 \`IconButton size="sm"\`(neutral)과 \`Popover align="end"\`를 쓴다
- 제 주소 페이지의 주인공 제목이면 \`titleAs="h1"\`
- 너비는 부모 컨테이너가 정한다
        `,
      },
    },
  },
  decorators: [(Story) => <div style={{ maxWidth: 360 }}><Story /></div>],
};

const 더보기 = <IconButton icon="MoreHorizontal" size="sm" aria-label="더보기" />;

export const Full = {
  name: '다 있을 때(템플릿)',
  args: {
    title: '봄날의 산책길',
    body: '벚꽃 색으로 말풍선을 맞췄어요.\n친구탭도 같이 바꿨어요.',
    time: '3일 전',
    likes: 12,
    takes: 3,
    takesLabel: '명이 이어 만들었어요',
    name: '최유저5501459',
    avatar: '',
    favorite: '명재현',
    sns: '인스타그램 : @account ↗',
    more: 더보기,
  },
};

export const TitleOnly = {
  name: '제목과 작성자만(배경화면)',
  args: { title: '별', name: '최유저5501459', favorite: '명재현', more: 더보기 },
};

export const AuthorOnly = {
  name: '작성자만',
  args: { name: '이유저2714624', more: 더보기 },
};
