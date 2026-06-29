"use client";

import { useRouter } from "next/navigation";
import { ArrowLeft, BookOpen, Sparkles, AlertTriangle, Save } from "lucide-react";
import ProgressBar from "@/components/ProgressBar";

export default function GuidePage() {
  const router = useRouter();

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      {/* ProgressBar or standard header */}
      <ProgressBar currentStep={1} />

      <div className="flex-grow max-w-3xl w-full mx-auto px-4 py-12 flex flex-col justify-between">
        <div>
          {/* Header */}
          <div className="flex items-center space-x-3 mb-8">
            <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center">
              <BookOpen className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-3xl font-extrabold text-gray-900">사용방법 안내</h1>
              <p className="text-sm text-gray-500 font-semibold">처음 오신 분들을 위한 가이드와 주의사항</p>
            </div>
          </div>

          {/* Core Features */}
          <section className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-gray-100 mb-6">
            <h2 className="text-xl font-extrabold text-gray-900 mb-6 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-blue-500" />
              <span>웹앱 주요 기능</span>
            </h2>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="flex gap-4">
                <div className="w-8 h-8 rounded-full bg-blue-50 text-blue-600 font-bold text-sm flex items-center justify-center shrink-0">
                  1
                </div>
                <div>
                  <h3 className="font-bold text-gray-800 text-base mb-1">우리 몸 기관 선택</h3>
                  <p className="text-sm text-gray-500 leading-relaxed font-medium">소화기관, 호흡기관 등 게임의 주제가 될 5가지 주요 기관 중 하나를 고릅니다.</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-8 h-8 rounded-full bg-blue-50 text-blue-600 font-bold text-sm flex items-center justify-center shrink-0">
                  2
                </div>
                <div>
                  <h3 className="font-bold text-gray-800 text-base mb-1">교사 검수 힌트 💡</h3>
                  <p className="text-sm text-gray-500 leading-relaxed font-medium">기획 아이디어가 막힐 때는 각 기관의 특성을 살린 재미있는 예시 게임 아이디어를 모달로 볼 수 있습니다.</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-8 h-8 rounded-full bg-blue-50 text-blue-600 font-bold text-sm flex items-center justify-center shrink-0">
                  3
                </div>
                <div>
                  <h3 className="font-bold text-gray-800 text-base mb-1">질문 답변 & 자동 저장</h3>
                  <p className="text-sm text-gray-500 leading-relaxed font-medium">기획서의 각 질문에 답하면 브라우저에 임시로 자동 저장되어 날아가지 않습니다.</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-8 h-8 rounded-full bg-blue-50 text-blue-600 font-bold text-sm flex items-center justify-center shrink-0">
                  4
                </div>
                <div>
                  <h3 className="font-bold text-gray-800 text-base mb-1">AI PRD 생성 및 다운로드</h3>
                  <p className="text-sm text-gray-500 leading-relaxed font-medium">작성된 답변을 AI 선생님이 구조화된 마크다운 기획서로 정돈해 주며, 이를 복사하거나 파일로 내려받을 수 있습니다.</p>
                </div>
              </div>
            </div>
          </section>

          {/* Important Warnings */}
          <section className="bg-red-50/50 rounded-3xl p-6 sm:p-8 border border-red-100 mb-8">
            <h2 className="text-xl font-extrabold text-red-900 mb-6 flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-red-500 animate-bounce" />
              <span>꼭 확인해야 할 주의사항!</span>
            </h2>

            <div className="space-y-4">
              <div className="bg-white p-4 rounded-2xl border border-red-100 flex gap-4">
                <div className="w-10 h-10 rounded-xl bg-red-50 text-red-600 flex items-center justify-center shrink-0">
                  <TrashIcon />
                </div>
                <div>
                  <h3 className="font-bold text-gray-800 text-base mb-1">[처음부터] 버튼 클릭 시 데이터 완전 소멸</h3>
                  <p className="text-sm text-gray-500 leading-relaxed font-medium">
                    결과 화면이나 폼 작성 페이지에서 <strong className="text-red-600 font-semibold">[처음부터]</strong> 버튼을 누르면, 지금까지 공들여 입력한 모든 기획 데이터가 완전히 지워지며 복구가 불가합니다.
                  </p>
                </div>
              </div>

              <div className="bg-white p-4 rounded-2xl border border-red-100 flex gap-4">
                <div className="w-10 h-10 rounded-xl bg-red-50 text-red-600 flex items-center justify-center shrink-0">
                  <Save className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-800 text-base mb-1">다음 시간에 다른 기기에서 이어서 하기 불가</h3>
                  <p className="text-sm text-gray-500 leading-relaxed font-medium">
                    본 웹앱은 개인정보를 서버에 저장하지 않는 <strong>로그인 없는 서비스</strong>입니다. 브라우저 캐시를 지우거나, 다른 기기 및 브라우저에서 접속하는 경우 이전에 쓰던 기획 내용을 이어서 작업할 수 없습니다.
                  </p>
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button
            onClick={() => router.back()}
            className="w-full sm:w-auto bg-white hover:bg-gray-50 text-gray-800 border border-gray-200 font-bold text-lg px-8 py-3.5 rounded-xl shadow-sm transition-all focus:outline-none focus:ring-2 focus:ring-gray-200"
            aria-label="이전 화면으로 돌아가기"
          >
            <span className="flex items-center justify-center gap-1">
              <ArrowLeft className="w-5 h-5" />
              <span>이전으로</span>
            </span>
          </button>
          
          <button
            onClick={() => router.push("/select")}
            className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white font-bold text-lg px-12 py-3.5 rounded-xl shadow-md hover:shadow transition-all focus:outline-none focus:ring-2 focus:ring-blue-100"
            aria-label="기획 기획하기 시작화면으로 이동"
          >
            기획 시작하기
          </button>
        </div>
      </div>
    </div>
  );
}

// Simple Trash Icon helper
function TrashIcon() {
  return (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
    </svg>
  );
}
