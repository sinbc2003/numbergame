# NumberGame Cloud API

FastAPI 기반의 백엔드 엔드포인트입니다. 인증, 방 관리, 토너먼트, 관전 정보를 제공하며 Cloud Run에 배포됩니다.

## 로컬 실행

```bash
cd server
python -m venv .venv
source .venv/bin/activate  # Windows는 .venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8080
```

기본 문서는 `http://localhost:8080/docs` 에서 확인 가능합니다.

## 환경 변수

`.env` 파일 또는 Cloud Run 환경 변수에 아래 값을 지정하세요.

```
APP_NAME=NumberGame Cloud API
API_PREFIX=/api
DATABASE_URL=postgresql+psycopg://user:pass@host:5432/db
CORS_ORIGINS=["http://localhost:5173"]
```

## Docker / Cloud Run

```bash
cd server
docker build -t gcr.io/PROJECT_ID/numbergame-server:dev .
docker run -p 8080:8080 gcr.io/PROJECT_ID/numbergame-server:dev
```

Cloud Build / Cloud Run 배포 파이프라인은 `infra/` 디렉터리에 정의될 예정입니다.

