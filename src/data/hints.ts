export interface HintItem {
  title: string;
  mechanism: string;
  description: string;
}

export interface OrganHints {
  [organId: string]: HintItem[];
}

export const hints: OrganHints = {
  digestive: [
    {
      title: "영양소 쏙쏙! 흡수 터치",
      mechanism: "타이밍 터치 / 분류",
      description: "작은창자 융털 속 영양소(5대 영양소)만 콕콕 터치해 흡수. 탄산음료·인스턴트 식품을 터치하면 융털 손상으로 일정 시간 터치 불가 패널티."
    },
    {
      title: "꼭꼭 씹어라, 위벽 방어",
      mechanism: "연타 / 타이밍 맞추기",
      description: "대충 씹어 내려온 큰 음식물 덩어리가 위벽에 부딪히기 전 연타로 잘게 부수기. '오래 씹기' 아이템을 먹으면 음식물이 작은 상태로 내려옴."
    },
    {
      title: "소화 길 연결하기",
      mechanism: "선 연결하기 / 드래그",
      description: "음식물이 각 소화기관 순서대로 통과하도록 선을 겹치지 않게 연결. 맵고 짠 음식을 터치하면 길이 막히는 장애물 등장."
    }
  ],
  respiratory: [
    {
      title: "코털 가위바위보",
      mechanism: "드래그 & 소팅",
      description: "위에서 산소와 미세먼지가 섞여 내려옴. 산소는 드래그해서 폐로, 미세먼지는 터치해 터뜨리는 소팅 게임. 마스크 아이템으로 일정 시간 입구 차단."
    },
    {
      title: "폐포의 산소 배달",
      mechanism: "선 그리기 / 회피",
      description: "폐포에서 모세혈관으로 선을 그어 산소 방울 전달. 담배 연기 장애물이 선을 지나가면 산소 터지므로 타이밍 회피."
    },
    {
      title: "미세먼지 디펜스",
      mechanism: "터치 격퇴 / 디펜스",
      description: "코·폐로 들어오는 미세먼지·바이러스·담배 연기를 터치해 격퇴. '환기하기' 아이템으로 화면 전체 정화."
    }
  ],
  circulatory: [
    {
      title: "혈관 고속도로",
      mechanism: "러닝 / 장애물 파괴",
      description: "적혈구가 자동 전진하는 러닝 게임. 콜레스테롤·기름진 음식 장애물을 터치로 부숴 길을 열기."
    },
    {
      title: "백혈구 출동! 세균 격퇴",
      mechanism: "터치 슈팅",
      description: "상처로 침입하는 세균을 백혈구가 터치 슈팅으로 박멸. 예방접종 아이템으로 방어막."
    },
    {
      title: "심장 박자 맞추기",
      mechanism: "리듬 게임 / 리듬 터치",
      description: "박자에 맞춰 화면을 터치해 심장 박동 유지. 기름진 음식 먹으면 타이밍 어려워지고, 유산소 운동 아이템으로 회복."
    }
  ],
  musculoskeletal: [
    {
      title: "칼슘 충전! 뼈 튼튼 탑 쌓기",
      mechanism: "드래그 / 쌓기",
      description: "뼈 조각을 드래그해 차곡차곡 쌓기. 칼슘·비타민D로 단단해지고, 탄산음료 맞으면 무너짐."
    },
    {
      title: "근육 수축 오락실",
      mechanism: "순서대로 터치",
      description: "무작위로 나타나는 근육 세포를 순서대로 터치해 수축·이완. 굳어진 근육(붉은색)을 제때 안 터치하면 쥐가 나며 게임 오버."
    },
    {
      title: "척추 밸런스",
      mechanism: "균형 잡기 / 자이로 센서 또는 드래그",
      description: "척추 캐릭터가 좌우로 쓰러지지 않게 균형 잡기. '바른 자세' 아이템으로 쉬워지고, '엎드려 스마트폰' 장애물로 화면 흔들림."
    }
  ],
  excretory: [
    {
      title: "방광 탈출, 신호가 온다!",
      mechanism: "터치 비우기",
      description: "방광에 오줌 방울이 차오르기 전 화장실 아이콘을 터치해 비우기. 물은 점수 완만 상승, 카페인 음료는 3배 빠르게 차오름."
    },
    {
      title: "사구체 필터 스크린",
      mechanism: "터치 방어 / 디펜스",
      description: "거름망에 필요한 성분(단백질 등)은 터치로 막아 몸으로 되돌리고, 노폐물은 통과시키는 디펜스 게임."
    },
    {
      title: "노폐물 클리너",
      mechanism: "터치 지우기",
      description: "굴러오는 혈액 속 노폐물(짠 성분·독소)만 터치로 지우기. '물 마시기' 아이템으로 노폐물 한 번에 씻기."
    }
  ]
};
