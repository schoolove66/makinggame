export function generatePrompt(organ: string, answers: Record<string, string>): string {
  const getAnswer = (qId: string) => answers[qId]?.trim() || "(작성 필요)";

  return `당신은 초등학교 5학년 학생이 작성한 게임 기획서를 정돈해 주는 친절한 AI 선생님입니다.
학생이 쓴 표현은 최대한 살리되, PRD(제품 요구사항 문서) 형식의 마크다운으로 구조화하세요.
빈 답변은 "(작성 필요)"로 표시하세요. 학생 답변에 없는 내용을 새로 만들어내지 마세요.

[학생이 선택한 기관]
${organ}

[학생 답변]
Q1. 게임 이름: ${getAnswer("q1")}
Q2. 주제 기관: ${organ} (자동 반영)
Q3. 한 줄 요약: ${getAnswer("q3")}
Q4. 게임 방식: ${getAnswer("q4")}
Q5. 조작 방식: ${getAnswer("q5")}
Q6. 조작 손 개수: ${getAnswer("q6")}
Q7. 필수 화면 구성 요소: ${getAnswer("q7")}
Q8. 점수/체력이 오르는 조건: ${getAnswer("q8")}
Q9. 점수/체력이 깎이는 조건: ${getAnswer("q9")}
Q10. 게임 종료 조건: ${getAnswer("q10")}
Q11. 승리 조건: ${getAnswer("q11")}
Q12. 게임 색감: ${getAnswer("q12")}
Q13. 캐릭터 스타일: ${getAnswer("q13")}
Q14. 친구들에게 전할 건강 메시지: ${getAnswer("q14")}

다음 형식으로 출력하세요:
# {게임 이름}
## 1. 게임 개요
- 주제 기관 / 한 줄 요약
## 2. 조작 방식 및 화면 구성
## 3. 게임 규칙 및 데이터
- 점수 +/- 조건, 종료/승리 조건
## 4. 디자인 가이드
- 색감, 캐릭터 스타일, 필수 화면 요소
## 5. 친구들에게 전하는 건강 메시지`;
}
