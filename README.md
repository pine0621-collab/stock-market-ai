# 🚀 AI 주식 증시 현황 알리미

실시간 주식 시장 데이터와 AI 분석을 제공하는 웹 애플리케이션입니다.

## ✨ 주요 기능

- 📊 주요 지수 현황 (KOSPI, KOSDAQ, S&P 500, NASDAQ)
- 🔥 주목할 종목 실시간 모니터링
- 🤖 AI 기반 종목 분석
- 💫 반응형 디자인
- 📈 가격 변동 및 거래량 표시

## 🛠️ 기술 스택

- React 18
- Vite
- Tailwind CSS
- Lucide React (아이콘)

## 📦 로컬 개발

### 설치

\`\`\`bash
npm install
\`\`\`

### 개발 서버 실행

\`\`\`bash
npm run dev
\`\`\`

### 빌드

\`\`\`bash
npm run build
\`\`\`

## 🚀 Vercel 배포 방법

### 방법 1: Vercel CLI 사용

1. Vercel CLI 설치:
\`\`\`bash
npm install -g vercel
\`\`\`

2. 프로젝트 디렉토리에서 배포:
\`\`\`bash
vercel
\`\`\`

3. 프로덕션 배포:
\`\`\`bash
vercel --prod
\`\`\`

### 방법 2: Vercel 웹사이트 사용

1. [Vercel](https://vercel.com)에 가입 또는 로그인
2. "New Project" 클릭
3. GitHub 저장소 연결 또는 프로젝트 업로드
4. Framework Preset: Vite 선택
5. "Deploy" 클릭

### 방법 3: GitHub 연동 (권장)

1. 이 프로젝트를 GitHub 저장소에 푸시:

\`\`\`bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/your-username/stock-market-ai.git
git push -u origin main
\`\`\`

2. [Vercel](https://vercel.com)에서 GitHub 저장소 연동
3. 자동 배포 설정 완료

## 📝 환경 설정

추후 실제 API 연동 시 `.env` 파일에 환경 변수 추가:

\`\`\`
VITE_ANTHROPIC_API_KEY=your_api_key
VITE_STOCK_API_KEY=your_stock_api_key
\`\`\`

## ⚠️ 주의사항

- 현재 데모 데이터를 사용하고 있습니다
- 실제 프로덕션 환경에서는 실시간 주식 API 연동 필요
- AI 분석은 참고용이며 투자 조언이 아닙니다

## 📄 라이선스

MIT License

---

Powered by Claude AI
