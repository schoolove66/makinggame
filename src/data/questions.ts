export interface Question {
  id: string;
  num: number;
  question: string;
  placeholder: string;
  type: "text" | "textarea" | "readonly";
}

export interface QuestionSection {
  id: string;
  title: string;
  questions: Question[];
}

export const questionSections: QuestionSection[] = [
  {
    id: "section1",
    title: "섹션 1. 게임 기본 정보",
    questions: [
      {
        id: "q1",
        num: 1,
        question: "Q1. 게임 이름은 무엇인가요?",
        placeholder: "예) 영양소 쏙쏙 작은창자 모험",
        type: "text",
      },
      {
        id: "q2",
        num: 2,
        question: "Q2. 어떤 기관을 주제로 하나요?",
        placeholder: "선택한 기관이 여기에 나타나요.",
        type: "readonly",
      },
      {
        id: "q3",
        num: 3,
        question: "Q3. 한 줄 요약: 주인공이 무엇을 해서 어떻게 이기는 게임인가요?",
        placeholder: "예) 적혈구 캐릭터가 콜레스테롤 장애물을 피해 혈액을 따라 달리며 골인 지점까지 무사히 도달하면 이깁니다.",
        type: "textarea",
      },
    ],
  },
  {
    id: "section2",
    title: "섹션 2. 게임 방식과 조작",
    questions: [
      {
        id: "q4",
        num: 4,
        question: "Q4. 게임 방식(매커니즘)은 어떻게 어울릴까요?",
        placeholder: "예) 순서대로 선 연결, 타이밍 터치, 나쁜 물질 쏘기 등",
        type: "text",
      },
      {
        id: "q5",
        num: 5,
        question: "Q5. 태블릿/크롬북에서 어떻게 조작하나요?",
        placeholder: "예) 화면 터치, 마우스 드래그, 두 기기 연결 등",
        type: "text",
      },
      {
        id: "q6",
        num: 6,
        question: "Q6. 한 손가락만 써야 할까요, 양손을 써야 할까요?",
        placeholder: "예) 한 손가락 터치만 사용함 / 양손으로 태블릿을 쥐고 양쪽 엄지로 누름",
        type: "text",
      },
      {
        id: "q7",
        num: 7,
        question: "Q7. 화면에 꼭 등장해야 하는 캐릭터·이미지·배경은 무엇인가요?",
        placeholder: "예) 주인공으로 쓸 귀여운 위 캐릭터, 배경에는 위벽과 위액, 장애물로 쓸 피자나 치킨 조각",
        type: "textarea",
      },
    ],
  },
  {
    id: "section3",
    title: "섹션 3. 게임 규칙과 데이터",
    questions: [
      {
        id: "q8",
        num: 8,
        question: "Q8. 점수/체력이 오르는 조건 (좋은 습관 아이템, 얼마나 회복?)",
        placeholder: "예) 신선한 과일 아이템을 먹으면 체력이 20만큼 오르고, 물을 마시면 노폐물이 씻겨 내려갑니다.",
        type: "textarea",
      },
      {
        id: "q9",
        num: 9,
        question: "Q9. 점수/체력이 깎이는 조건 (나쁜 습관 장애물, 얼마나 감소?)",
        placeholder: "예) 기름진 음식 장애물에 부딪히면 체력이 15 감소하고, 담배 연기를 스치면 기침 효과와 함께 시야가 좁아집니다.",
        type: "textarea",
      },
      {
        id: "q10",
        num: 10,
        question: "Q10. 게임 종료(Game Over) 조건과 종료 화면은 어떻게 보일까요?",
        placeholder: "예) 장애물에 너무 많이 부딪려서 체력이 0이 되면 게임이 끝납니다. 화면에 '쉬어가기' 버튼과 함께 척추가 아파서 찡그린 캐릭터가 보입니다.",
        type: "textarea",
      },
      {
        id: "q11",
        num: 11,
        question: "Q11. 승리(Clear) 조건은 무엇인가요? 성공 화면에서 캐릭터·배경이 어떻게 건강하게 바뀌면 좋을까요?",
        placeholder: "예) 5대 영양소를 모두 안전하게 흡수하면 승리합니다. 화면에 미소를 지으며 반짝반짝 빛나는 작은창자 캐릭터가 나타납니다.",
        type: "textarea",
      },
    ],
  },
  {
    id: "section4",
    title: "섹션 4. 디자인과 건강 메시지",
    questions: [
      {
        id: "q12",
        num: 12,
        question: "Q12. 게임 분위기는 어떤 색감인가요?",
        placeholder: "예) 파랗고 깨끗한 공기를 나타내는 시원한 하늘색 / 에너지가 넘치고 밝은 주황색",
        type: "text",
      },
      {
        id: "q13",
        num: 13,
        question: "Q13. 캐릭터 그림체는 어떤 스타일인가요?",
        placeholder: "예) 귀여운 동글동글 스타일 / 친근하고 간단한 도형 스타일 / 픽셀아트 스타일",
        type: "text",
      },
      {
        id: "q14",
        num: 14,
        question: "Q14. 게임이 끝났을 때 친구들에게 전할 한 줄 건강 메시지는?",
        placeholder: "예) 우리 몸을 위해 매일 물을 8잔씩 꼭 마셔요! / 건강한 소화를 위해 음식을 꼭꼭 오래 씹어 먹어요!",
        type: "textarea",
      },
    ],
  },
];
