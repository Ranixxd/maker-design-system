import WaveSection from './WaveSection';

/* WaveSection의 옛 이름. bottom을 footer 태그로 감싸던 동작까지 그대로 남긴다 */
export default function WaveFooter({ bottom, ...props }) {
  return <WaveSection footer={bottom && <footer>{bottom}</footer>} {...props} />;
}
