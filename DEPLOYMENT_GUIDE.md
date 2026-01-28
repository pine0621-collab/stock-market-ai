# 📦 Vercel 배포 완벽 가이드

## 🎯 배포 전 준비사항

✅ 모든 프로젝트 파일이 준비되었습니다!
- React + Vite 설정 완료
- Tailwind CSS 구성 완료
- 반응형 디자인 적용
- 모든 의존성 패키지 정의 완료

## 🚀 3가지 배포 방법

### ⭐ 방법 1: Vercel CLI 사용 (가장 빠름)

#### 1단계: Vercel CLI 설치
```bash
npm install -g vercel
```

#### 2단계: 프로젝트 디렉토리로 이동
```bash
cd stock-market-ai
```

#### 3단계: 의존성 설치
```bash
npm install
```

#### 4단계: 로컬 테스트 (선택사항)
```bash
npm run dev
```
브라우저에서 http://localhost:5173 으로 접속하여 확인

#### 5단계: Vercel 배포
```bash
vercel
```

처음 실행 시:
- Vercel 계정 로그인 요청
- 프로젝트 이름 설정
- 프로젝트 설정 확인

#### 6단계: 프로덕션 배포
```bash
vercel --prod
```

🎉 완료! 배포 URL이 터미널에 표시됩니다.

---

### ⭐ 방법 2: GitHub + Vercel 연동 (권장)

#### 1단계: GitHub 저장소 생성
1. GitHub.com에 로그인
2. "New repository" 클릭
3. 저장소 이름: `stock-market-ai`
4. Public/Private 선택
5. "Create repository" 클릭

#### 2단계: 로컬 프로젝트를 GitHub에 푸시
```bash
cd stock-market-ai
git init
git add .
git commit -m "🚀 Initial commit: AI Stock Market Dashboard"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/stock-market-ai.git
git push -u origin main
```

#### 3단계: Vercel과 GitHub 연동
1. [Vercel.com](https://vercel.com) 접속
2. "Sign Up" 또는 "Log In" (GitHub 계정으로 로그인 권장)
3. "New Project" 클릭
4. "Import Git Repository" 선택
5. GitHub 저장소 연결 승인
6. `stock-market-ai` 저장소 선택

#### 4단계: 프로젝트 설정
- Framework Preset: **Vite** (자동 감지됨)
- Root Directory: `./` (기본값)
- Build Command: `npm run build` (자동 설정됨)
- Output Directory: `dist` (자동 설정됨)

#### 5단계: 배포
1. "Deploy" 버튼 클릭
2. 빌드 진행 상황 확인
3. 2-3분 후 배포 완료!

#### 장점:
✅ 코드 변경 시 자동 배포
✅ 브랜치별 프리뷰 URL 생성
✅ 배포 히스토리 관리
✅ 롤백 기능

---

### ⭐ 방법 3: Vercel 웹사이트에서 직접 업로드

#### 1단계: 프로젝트 압축
전체 `stock-market-ai` 폴더를 zip 파일로 압축

#### 2단계: Vercel에서 업로드
1. [Vercel.com](https://vercel.com) 접속 후 로그인
2. "New Project" 클릭
3. "Upload" 탭 선택
4. zip 파일 드래그 앤 드롭
5. "Deploy" 클릭

---

## 🔧 배포 후 설정

### 커스텀 도메인 연결 (선택사항)
1. Vercel 프로젝트 대시보드 접속
2. "Settings" > "Domains" 클릭
3. 원하는 도메인 입력
4. DNS 설정 안내에 따라 도메인 연결

### 환경 변수 설정 (추후 API 연동 시)
1. Vercel 프로젝트 대시보드 접속
2. "Settings" > "Environment Variables" 클릭
3. 변수 추가:
   - `VITE_ANTHROPIC_API_KEY`
   - `VITE_STOCK_API_KEY`
4. "Save" 클릭
5. 재배포 필요

---

## 📱 배포 확인사항

배포 후 다음 사항들을 확인하세요:

✅ 모든 페이지가 정상적으로 로드되는지
✅ 반응형 디자인이 모바일에서도 잘 작동하는지
✅ AI 분석 버튼 클릭 시 정상 작동하는지
✅ 새로고침 버튼이 작동하는지
✅ 모든 아이콘과 스타일이 제대로 표시되는지

---

## 🐛 문제 해결

### 빌드 실패 시
1. `package.json`의 모든 의존성이 올바른지 확인
2. Node.js 버전 확인 (권장: v18 이상)
3. 로컬에서 `npm run build` 실행하여 미리 테스트

### 페이지가 표시되지 않을 때
1. Vercel 대시보드에서 빌드 로그 확인
2. `vercel.json` 설정 확인
3. 브라우저 캐시 삭제 후 재시도

### Tailwind 스타일이 적용되지 않을 때
1. `tailwind.config.js` 파일 존재 확인
2. `postcss.config.js` 파일 존재 확인
3. `src/index.css`에 Tailwind directives 존재 확인

---

## 💡 추가 기능 개발 아이디어

1. **실시간 API 연동**
   - Yahoo Finance API
   - Alpha Vantage API
   - FinnHub API

2. **실제 AI 분석 기능**
   - Anthropic Claude API 연동
   - 실시간 뉴스 기반 분석

3. **사용자 기능**
   - 관심 종목 저장
   - 알림 설정
   - 포트폴리오 추적

4. **데이터 시각화**
   - Chart.js로 차트 추가
   - 실시간 가격 그래프
   - 거래량 시각화

---

## 📞 지원

문제가 발생하면:
- Vercel 문서: https://vercel.com/docs
- Vite 문서: https://vitejs.dev
- React 문서: https://react.dev

---

**🎉 축하합니다! 이제 여러분의 AI 주식 증시 현황 알리미가 전 세계에 공개되었습니다!**
