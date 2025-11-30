# Infra

Cloud Run 배포 및 기타 인프라 정의 파일을 모아두는 디렉터리입니다.

## 예정 작업

- Cloud Build 트리거 및 배포 스크립트
- Terraform 또는 gcloud CLI 스크립트
- Secret Manager / Cloud SQL 연결 설정

프로젝트 루트에서 `client/`와 `server/`를 각각 빌드한 뒤, 해당 이미지를 이 디렉터리의 스크립트로 Cloud Run에 배포할 계획입니다.

