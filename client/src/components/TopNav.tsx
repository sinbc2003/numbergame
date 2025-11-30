import { Link } from 'react-router-dom';

export function TopNav() {
  return (
    <header className="top-nav">
      <Link to="/" className="brand">
        NumberGame
      </Link>
      <nav>
        <Link to="/dashboard">대시보드</Link>
        <Link to="/tournament">토너먼트</Link>
        <Link to="/login">로그인</Link>
      </nav>
    </header>
  );
}

