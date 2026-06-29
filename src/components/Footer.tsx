"use client";

import { useState } from "react";
import Link from "next/link";
import { X, Shield, FileText, BookOpen } from "lucide-react";

export default function Footer() {
  const [modalType, setModalType] = useState<"privacy" | "terms" | null>(null);

  const openModal = (type: "privacy" | "terms") => {
    setModalType(type);
  };

  const closeModal = () => {
    setModalType(null);
  };

  return (
    <footer className="w-full bg-white border-t border-gray-200 py-6 px-4 text-center mt-auto" aria-label="바닥글">
      <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-500 font-medium">
        {/* Affiliation, Name, and Information Management Officer Copyright */}
        <div className="flex flex-col items-center md:items-start text-xs text-gray-400 gap-1 text-left">
          <div>
            <span>© 2026 </span>
            <span className="font-bold text-gray-600">서울염리초등학교 정영윤</span>
            <span>. All rights reserved.</span>
          </div>
          <div>
            <span>정보관리책임자(개인정보 보호책임자): 교사 정영윤</span>
          </div>
        </div>

        {/* Links */}
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/guide"
            className="hover:text-blue-600 hover:underline flex items-center gap-1 focus:outline-none focus:ring-2 focus:ring-blue-100 rounded px-1"
            aria-label="사용방법 안내 보기"
          >
            <BookOpen className="w-4 h-4 text-gray-400" />
            <span>사용방법</span>
          </Link>

          <span className="text-gray-300">|</span>

          <button
            onClick={() => openModal("privacy")}
            className="hover:text-blue-600 hover:underline flex items-center gap-1 focus:outline-none focus:ring-2 focus:ring-blue-100 rounded px-1"
            aria-label="개인정보처리방침 보기"
          >
            <Shield className="w-4 h-4 text-gray-400" />
            <span>개인정보처리방침</span>
          </button>
          
          <span className="text-gray-300">|</span>

          <button
            onClick={() => openModal("terms")}
            className="hover:text-blue-600 hover:underline flex items-center gap-1 focus:outline-none focus:ring-2 focus:ring-blue-100 rounded px-1"
            aria-label="서비스 이용약관 보기"
          >
            <FileText className="w-4 h-4 text-gray-400" />
            <span>이용약관</span>
          </button>

          <span className="text-gray-300">|</span>

          <a
            href="https://github.com/schoolove66/makinggame"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-blue-600 hover:underline flex items-center gap-1 focus:outline-none focus:ring-2 focus:ring-blue-100 rounded px-1"
            aria-label="GitHub 레포지토리 방문하기 (새 창)"
          >
            <svg className="w-4 h-4 text-gray-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
            </svg>
            <span>GitHub 저장소</span>
          </a>
        </div>
      </div>

      {/* Modals for Privacy Policy and Terms of Use */}
      {modalType && (
        <div
          className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
        >
          <div className="bg-white rounded-3xl max-w-2xl w-full shadow-2xl overflow-hidden border border-gray-100 flex flex-col max-h-[85vh] animate-in fade-in zoom-in duration-200">
            {/* Modal Header */}
            <div className="px-6 py-4 bg-gray-50 border-b border-gray-200 flex justify-between items-center">
              <h2 id="modal-title" className="text-lg font-extrabold text-gray-900 flex items-center gap-2">
                {modalType === "privacy" ? (
                  <>
                    <Shield className="w-5 h-5 text-blue-600" />
                    <span>개인정보처리방침</span>
                  </>
                ) : (
                  <>
                    <FileText className="w-5 h-5 text-blue-600" />
                    <span>이용약관</span>
                  </>
                )}
              </h2>
              <button
                onClick={closeModal}
                className="text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full p-2 focus:outline-none focus:ring-2 focus:ring-blue-200"
                aria-label="모달 닫기"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Content - exact complete full text of MD files */}
            <div className="p-6 overflow-y-auto text-left space-y-6 text-gray-600 text-sm leading-relaxed font-medium">
              {modalType === "privacy" ? (
                <>
                  <div className="border-b border-gray-100 pb-4">
                    <h3 className="font-extrabold text-gray-900 text-base mb-2">과학으로 세상밝히기, 건강게임 만들기 개인정보처리방침</h3>
                    <p className="text-gray-500">
                      {"**서울염리초등학교 정영윤 교사**가 개발한 '과학으로 세상밝히기, 건강게임 만들기'(이하 '본 서비스')은(는) 개인정보 보호법 제30조에 따라 이용자의 개인정보를 보호하고 이와 관련한 고충을 신속하고 원활하게 처리할 수 있도록 하기 위하여 다음과 같이 개인정보 처리방침을 수립·공개합니다."}
                    </p>
                    <p className="mt-2 text-gray-500">
                      {"본 서비스는 학생들의 게임 기획 활동을 지원하는 교육용 웹 애플리케이션으로, 별도의 회원가입이나 로그인 절차 없이 모든 기능을 무료로 이용할 수 있습니다."}
                    </p>
                  </div>
                  
                  <div>
                    <h4 className="font-bold text-gray-800 mb-1">제1조 (개인정보의 처리 목적)</h4>
                    <p className="mb-1">{"본 서비스는 다음의 목적을 위하여 최소한의 데이터만을 처리합니다. 처리하고 있는 데이터는 다음의 목적 이외의 용도로는 이용되지 않으며, 이용 목적이 변경되는 경우에는 개인정보 보호법 제18조에 따라 별도의 동의를 받는 등 필요한 조치를 이행할 예정입니다."}</p>
                    <ul className="list-decimal list-inside pl-2 space-y-1">
                      <li><strong>{"임시 기획 데이터 보존"}</strong>{": 이용자가 웹 브라우저를 새로고침하거나 창을 닫았을 때 입력 중이던 기획서 답변이 사라지지 않도록 브라우저의 로컬 스토리지(localStorage)를 통해 저장합니다."}</li>
                      <li><strong>{"AI 기획서 구조화 서비스 제공"}</strong>{": 입력된 게임 기획 답변 데이터를 Google Gemini API에 전송하여 구조화된 마크다운 PRD 기획서로 변환하는 서비스 제공을 위해서만 처리합니다."}</li>
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-bold text-gray-800 mb-1">제2조 (개인정보의 처리 및 보유기간)</h4>
                    <p className="mb-1">{"① 본 서비스는 서버 데이터베이스를 두지 않으므로, 서버에 개인정보나 학습 데이터를 영구 저장하거나 보유하지 않습니다."}</p>
                    <p>{"② 이용자의 기획 데이터 보유 기간은 다음과 같습니다."}</p>
                    <ul className="list-disc list-inside pl-2">
                      <li><strong>{"보유 기간"}</strong>{": 이용자의 개인 웹 브라우저 내 스토리지(localStorage)에 저장되며, 사용자가 브라우저 캐시를 삭제하거나 사이트의 '처음부터' 버튼을 클릭하는 즉시 영구 파기됩니다."}</li>
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-bold text-gray-800 mb-1">제3조 (처리하는 개인정보 항목)</h4>
                    <p className="mb-1">{"본 서비스는 회원가입이 없으므로 아이디, 비밀번호, 주소, 이메일, 전화번호 등의 신원 식별 정보는 일절 수집하지 않습니다."}</p>
                    <ul className="list-decimal list-inside pl-2 space-y-1">
                      <li><strong>{"임시 보존 항목"}</strong>{": 선택한 우리 몸 기관 정보, 14가지 게임 기획 질문에 대한 답변 텍스트"}</li>
                      <li><strong>{"비수집 항목"}</strong>{": 주민등록번호, 연락처, 주소 등 일체의 신원 확인 정보 및 민감 정보"}</li>
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-bold text-gray-800 mb-1">제4조 (만 14세 미만 아동의 개인정보 처리에 관한 사항)</h4>
                    <p className="mb-1">{"① 본 서비스는 별도의 개인 식별 정보를 수집하거나 서버에 저장하지 않으므로 아동의 프라이버시 침해 위험이 극히 낮습니다."}</p>
                    <p>{"② 단, 학교 수업 등 교육 활동의 일환으로 본 서비스를 이용할 경우, 교사는 학교 가정통신문(개인정보 수집·이용 동의서)을 통하여 법정대리인의 동의 여부를 확인한 후 학습을 진행할 것을 권장합니다."}</p>
                  </div>

                  <div>
                    <h4 className="font-bold text-gray-800 mb-1">제5조 (개인정보의 파기 절차 및 방법)</h4>
                    <p className="mb-1">{"① 본 서비스는 서버에 개인정보를 보관하지 않으므로 물리적인 서버 데이터 파기 절차는 존재하지 않습니다."}</p>
                    <p>{"② **사용자 직접 파기**: 이용자가 사이트 내의 [🗑️ 처음부터] 버튼을 클릭하면 브라우저에 임시 저장된 모든 기획 답변 데이터가 지체 없이 즉시 완전 삭제(파기)됩니다."}</p>
                  </div>

                  <div>
                    <h4 className="font-bold text-gray-800 mb-1">제6조 (개인정보의 안전성 확보조치)</h4>
                    <p className="mb-1">{"본 서비스는 개인정보 보호법 제29조에 따라 다음과 같이 안전성 확보에 필요한 기술적/관리적 및 물리적 조치를 하고 있습니다."}</p>
                    <ul className="list-decimal list-inside pl-2 space-y-1">
                      <li><strong>{"서버 미저장"}</strong>{": 어떠한 데이터도 외부 데이터베이스 서버에 보존하지 않아 원천적인 서버 해킹 위협을 방지합니다."}</li>
                      <li><strong>{"전 구간 보안 통신"}</strong>{": 웹 서비스와 Gemini API 간의 데이터 송수신은 보안 인증서가 적용된 암호화 통신(HTTPS)을 통해 안전하게 처리됩니다."}</li>
                      <li><strong>{"최소한의 접근 관리"}</strong>{": 서비스의 운영 및 유지보수는 서울염리초등학교 정영윤 교사 1인에 의해서만 관리됩니다."}</li>
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-bold text-gray-800 mb-1">제7조 (이용자 및 법정대리인의 권리·의무 및 행사방법)</h4>
                    <p className="mb-1">{"① 이용자 및 법정대리인은 언제든지 브라우저 캐시 삭제 또는 본 서비스의 [🗑️ 처음부터] 버튼 클릭을 통해 본인의 데이터를 즉시 삭제하고 이용을 정지할 수 있습니다."}</p>
                    <p>{"② 관련 문의사항은 아래 개인정보 보호책임자에게 서면 또는 유선으로 연락하시면 지체 없이 조치하겠습니다."}</p>
                  </div>

                  <div className="bg-gray-50 p-4 rounded-xl">
                    <h4 className="font-bold text-gray-800 mb-1">제8조 (개인정보 보호책임자)</h4>
                    <p className="mb-1">{"본 서비스는 개인정보 처리에 관한 업무를 총괄해서 책임지고, 관련한 이용자의 불만처리 및 피해구제 등을 위하여 아래와 같이 개인정보 보호책임자를 지정하고 있습니다."}</p>
                    <ul className="list-disc list-inside pl-2 space-y-1 text-xs text-gray-500">
                      <li><strong>{"성명"}</strong>{": 정영윤"}</li>
                      <li><strong>{"소속"}</strong>{": 서울염리초등학교"}</li>
                      <li><strong>{"직위"}</strong>{": 교사"}</li>
                      <li><strong>{"연락처"}</strong>{": 서울염리초등학교 교무실 (※ 개인정보보호를 위해 교사의 개인 휴대전화 번호는 기재하지 않습니다.)"}</li>
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-bold text-gray-800 mb-1">제9조 (개인정보 처리방침 변경)</h4>
                    <p>{"이 개인정보 처리방침은 2026년 6월 29일부터 적용됩니다."}</p>
                  </div>
                </>
              ) : (
                <>
                  <div className="border-b border-gray-100 pb-4">
                    <h3 className="font-extrabold text-gray-900 text-base mb-2">과학으로 세상밝히기, 건강게임 만들기 이용약관</h3>
                    <p className="text-gray-500">
                      {"본 이용약관(이하 '약관')은 서울염리초등학교 정영윤 교사(이하 '제공자')가 제공하는 교육용 웹 애플리케이션 '과학으로 세상밝히기, 건강게임 만들기'(이하 '본 서비스')를 이용함에 있어 제공자와 이용자의 권리·의무 및 책임사항을 규정함을 목적과 범위로 합니다."}
                    </p>
                  </div>

                  <div>
                    <h4 className="font-bold text-gray-800 mb-1">제1조 (목적)</h4>
                    <p>{"이 약관은 제공자가 제공하는 무료 교육용 웹 애플리케이션 서비스(이하 '서비스')를 이용함에 있어 서비스 제공자와 이용자의 권리·의무 및 책임사항을 규정함을 목적과 범위로 합니다."}</p>
                  </div>

                  <div>
                    <h4 className="font-bold text-gray-800 mb-1">제2조 (정의)</h4>
                    <ul className="list-decimal list-inside pl-2 space-y-1">
                      <li>{"'서비스'란 제공자가 개발하여 인터넷상에 공개한 '과학으로 세상밝히기, 건강게임 만들기' 웹 애플리케이션 및 관련 기능 일체를 말합니다."}</li>
                      <li>{"'이용자'란 본 서비스에 접속하여 이 약관에 동의하고 제공되는 기획서 작성 및 AI 정돈 서비스를 이용하는 학생, 교사, 일반인 등 모든 사용자를 말합니다."}</li>
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-bold text-gray-800 mb-1">제3조 (약관의 명시와 개정)</h4>
                    <ul className="list-decimal list-inside pl-2 space-y-1">
                      <li>{"① 제공자는 이 약관의 내용을 이용자가 쉽게 인지할 수 있도록 서비스 초기 화면 및 하단 영역에 링크 형태로 게시합니다."}</li>
                      <li>{"② 제공자는 관련 법령을 위배하지 않는 범위에서 이 약관을 개정할 수 있습니다."}</li>
                      <li>{"③ 약관이 개정될 경우에는 적용일자 및 개정사유를 명시하여 서비스 내에 공지합니다."}</li>
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-bold text-gray-800 mb-1">제4조 (서비스의 제공)</h4>
                    <ul className="list-decimal list-inside pl-2 space-y-1">
                      <li>{"1. 제공자는 우리 몸의 기관 특징을 살려 건강 게임을 구상하고 AI를 통해 PRD 기획서를 도출하는 교육 목적의 웹 서비스를 무료로 제공합니다."}</li>
                      <li>{"2. 본 서비스는 로그인이나 결제가 필요 없으며, 비상업적 목적의 교육 활동을 지원하기 위해 운영됩니다."}</li>
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-bold text-gray-800 mb-1">제5조 (서비스의 중단)</h4>
                    <ul className="list-decimal list-inside pl-2 space-y-1">
                      <li>{"① 제공자는 시스템 점검, 서버 이전, 오류 수정, 네트워크 두절 등의 사유가 발생한 경우에는 서비스 제공을 일시적으로 중단할 수 있습니다."}</li>
                      <li>{"② 본 서비스는 무료로 제공되는 교육용 서비스이므로, 서비스 일시 중단이나 지연으로 인한 손해에 대해 별도의 보상이나 책임을 지지 않습니다."}</li>
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-bold text-gray-800 mb-1">제6조 (이용자의 자격 및 제한)</h4>
                    <ul className="list-decimal list-inside pl-2 space-y-1">
                      <li>{"① 본 서비스는 별도의 회원가입 절차가 존재하지 않으며, 접속한 모든 이용자가 회원가입 없이 비회원 상태로 즉시 이용할 수 있습니다."}</li>
                      <li>{"② 만 14세 미만의 학생 이용자는 학교 수업 시간 중 교사의 안내에 따라 이용하거나 가정통신문 등을 통한 보호자(법정대리인)의 사전 지도를 거쳐 이용할 것을 권장합니다."}</li>
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-bold text-gray-800 mb-1">제7조 (이용자의 의무)</h4>
                    <p className="mb-1">{"이용자는 본 서비스를 이용할 때 다음 각 호의 행위를 하여서는 안 됩니다."}</p>
                    <ul className="list-decimal list-inside pl-2 space-y-1">
                      <li>{"1. 기획서 입력 폼에 허위 정보나 타인의 실제 개인정보(실명, 전화번호 등)를 무단 등록하는 행위"}</li>
                      <li>{"2. 서비스의 정상적인 운영을 방해하거나 인위적으로 트래픽을 과도하게 발생시키는 행위"}</li>
                      <li>{"3. 본 서비스의 코드를 무단 도용하거나 악의적으로 변조하여 유포하는 행위"}</li>
                      <li>{"4. 공공질서 및 미풍양속에 반하는 유해하거나 비하적인 텍스트를 기획서 폼에 입력하는 행위"}</li>
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-bold text-gray-800 mb-1">제8조 (저작권)</h4>
                    <ul className="list-decimal list-inside pl-2 space-y-1">
                      <li>{"① 본 서비스의 소스코드, 디자인, 탑재된 힌트 문구 등 제공자가 작성한 저작물에 대한 저작권은 제공자에게 귀속됩니다."}</li>
                      <li>{"② 이용자가 서비스를 이용해 작성하고 AI를 통해 정돈해 얻은 '마크다운 PRD 기획서' 결과물에 대한 활용 권한은 작성한 이용자 본인에게 있습니다. 다만, 이를 학습 목적으로 외부(패들렛 등)에 공유하는 경우 본 서비스의 명칭이나 출처를 표시할 것을 권장합니다."}</li>
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-bold text-gray-800 mb-1">제9조 (면책조항)</h4>
                    <ul className="list-decimal list-inside pl-2 space-y-1">
                      <li>{"① 제공자는 무료 교육용 서비스인 본 서비스의 이용 중 발생하는 기술적 오류, 브라우저 스토리지 초기화로 인한 데이터 유실에 대해 법적 책임을 지지 않습니다."}</li>
                      <li>{"② AI(Gemini) API를 통해 변환·정돈되어 출력된 기획서 내용의 오류, 과장, 부적합성에 대해 제공자는 보증하지 않으며, 최종적인 기획서 검토 및 활용에 대한 책임은 이용자 본인에게 있습니다."}</li>
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-bold text-gray-800 mb-1">제10조 (분쟁해결)</h4>
                    <p>{"본 서비스 이용과 관련하여 제공자와 이용자 간에 발생한 분쟁에 대해서는 대한민국 법률을 적용하며, 소송이 제기되는 경우 제공자의 소재지를 관할하는 법원을 합의 관할법원으로 합니다."}</p>
                  </div>

                  <div className="border-t border-gray-100 pt-4">
                    <h4 className="font-bold text-gray-800 mb-1">부칙</h4>
                    <p>{"이 약관은 2026년 6월 29일부터 시행됩니다."}</p>
                  </div>
                </>
              )}
            </div>

            {/* Modal Footer */}
            <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 flex justify-end">
              <button
                onClick={closeModal}
                className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-base px-6 py-2 rounded-xl transition-all focus:outline-none focus:ring-2 focus:ring-blue-200"
              >
                닫기
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}
