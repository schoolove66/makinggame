# 과학으로 세상밝히기, 건강게임 만들기

초등학교 5학년 학생이 우리 몸의 기관을 학습한 뒤, 그 기관의 특징을 활용한 건강 게임을 기획하는 PRD(제품 요구사항 문서) 작성 보조 웹 애플리케이션입니다.
학생들이 단계별 질문에 답하면 AI(Gemini 3.1 Flash Lite) 선생님이 내용을 멋진 마크다운 형식의 기획서로 정돈해 줍니다. 완성된 기획서는 다운로드하거나 클립보드에 복사해 패들렛 등에 손쉽게 공유할 수 있습니다.

---

## 🚀 주요 기능
- **단계별 기획 위저드**: 시작하기 ➔ 기관 선택 ➔ 질문 답하기 ➔ PRD 완성의 직관적인 흐름 제공
- **몸의 기관 선택**: 5개 주요 기관(소화기관, 호흡기관, 순환기관, 뼈와 근육, 배설기관) 중 하나를 선택
- **실시간 저장**: 답변 입력 즉시 브라우저 `localStorage`에 자동 저장(디바운스 500ms 적용)
- **💡 교사 검수 힌트**: 각 기관의 특징을 살린 예시 게임 아이디어(제목, 메커니즘, 상세 설명) 모달 팝업 지원
- **AI 기획서 정돈**: Google Gemini API를 이용해 학생들의 고유한 표현을 살리면서 마크다운 구조로 포맷팅
- **마크다운 편집 및 공유**: 완성된 기획서를 직접 편집하고, `.md` 파일로 다운로드하거나 복사 가능

---

## 🛠 기술 스택
- **Framework**: Next.js 14 (App Router) + TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **AI API**: Google Gemini API (`@google/generative-ai`)
- **State/Storage**: LocalStorage (로그인/백엔드 데이터베이스 없음)

---

## 💻 로컬 실행 방법

1. **저장소 클론**:
   ```bash
   git clone <repository-url>
   cd <repository-directory>
   ```

2. **의존성 설치**:
   ```bash
   npm install
   ```

3. **환경변수 설정 (`.env.local`)**:
   프로젝트 루트 디렉토리에 `.env.local` 파일을 생성하고 아래와 같이 Gemini API 키를 설정합니다.
   ```env
   GEMINI_API_KEY=your_gemini_api_key_here
   GEMINI_MODEL=gemini-3.1-flash-lite
   ```

4. **로컬 서버 실행**:
   ```bash
   npm run dev
   ```
   브라우저에서 [http://localhost:3000](http://localhost:3000)으로 접속합니다.

---

## 🌐 Vercel 배포 방법

이 프로젝트는 별도의 데이터베이스가 없으므로 Vercel에 매우 간편하게 배포할 수 있습니다.

1. **GitHub 저장소 연결**:
   - 코드를 GitHub에 업로드합니다.
   - Vercel 대시보드에서 `Add New` -> `Project`를 클릭하고 해당 GitHub 저장소를 가져옵니다.

2. **환경변수(Environment Variables) 등록**:
   Vercel 프로젝트 설정의 **Environment Variables** 메뉴에서 다음 두 변수를 반드시 등록해야 합니다.
   - `GEMINI_API_KEY`: 발급받은 Google Gemini API Key
   - `GEMINI_MODEL`: `gemini-3.1-flash-lite` (기본 설정)

3. **배포**:
   - `Deploy` 버튼을 누르면 자동으로 빌드 및 배포가 완료됩니다.

---

## ♿ 접근성 및 웹 표준 준수
- 모든 버튼 및 대화형 요소에 적절한 `aria-label` 및 `aria-expanded`, `role` 제공
- 키보드 `Tab` 이동 및 초점 표시 지원
- 태블릿, 크롬북, 모바일 기기를 포함한 모바일/태블릿 반응형 레이아웃 구현
- 가독성이 뛰어난 프리텐다드(Pretendard) 폰트 기본 적용
