import { useEffect, useState } from 'react';

type RoomSummary = {
  gameId: string;
  round: number;
  target: number | null;
  status: string;
  score: string;
};

export function Dashboard() {
  const [rooms, setRooms] = useState<RoomSummary[]>([]);

  useEffect(() => {
    // TODO: replace with API call
    setRooms([
      {
        gameId: 'G24-001',
        round: 1,
        target: 42,
        status: '진행 중',
        score: '호스트 1 : 0 게스트',
      },
    ]);
  }, []);

  return (
    <section>
      <h1>실시간 대시보드</h1>
      <p>Cloud Run API가 준비되면 이 화면에서 모든 방을 모니터링하게 됩니다.</p>
      <table>
        <thead>
          <tr>
            <th>Game ID</th>
            <th>라운드</th>
            <th>목표</th>
            <th>상태</th>
            <th>스코어</th>
          </tr>
        </thead>
        <tbody>
          {rooms.map((room) => (
            <tr key={room.gameId}>
              <td>{room.gameId}</td>
              <td>{room.round}</td>
              <td>{room.target ?? '-'}</td>
              <td>{room.status}</td>
              <td>{room.score}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

