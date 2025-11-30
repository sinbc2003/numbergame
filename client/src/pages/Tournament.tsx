export function Tournament() {
  return (
    <section>
      <h1>토너먼트 매니저</h1>
      <p>16강 토너먼트 등록/진행 화면입니다. 곧 Cloud Run API와 연동됩니다.</p>
      <ol>
        <li>플레이어 16명을 등록하고 시드를 지정합니다.</li>
        <li>각 매치마다 게임 ID가 자동으로 발급됩니다.</li>
        <li>호스트는 해당 ID로 방을 열고, 대시보드는 결과를 반영합니다.</li>
      </ol>
    </section>
  );
}

