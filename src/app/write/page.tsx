"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Lightbulb, CheckCircle2, Loader2, X } from "lucide-react";
import ProgressBar from "@/components/ProgressBar";
import { organs } from "@/data/organs";
import { hints, HintItem } from "@/data/hints";
import { questionSections } from "@/data/questions";
import { saveAnswers, loadAnswers, loadOrgan } from "@/lib/storage";

export default function WritePRD() {
  const router = useRouter();
  const [organId, setOrganId] = useState<string>("");
  const [organName, setOrganName] = useState<string>("");
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [activeSection, setActiveSection] = useState<string>("section1");
  const [saveStatus, setSaveStatus] = useState<string>("저장 완료");
  const [showHintModal, setShowHintModal] = useState<boolean>(false);
  const [generating, setGenerating] = useState<boolean>(false);
  const [apiError, setApiError] = useState<string>("");

  const debounceTimer = useRef<NodeJS.Timeout | null>(null);

  // Mount logic: redirect if no organ is selected
  useEffect(() => {
    const savedOrganId = loadOrgan();
    if (!savedOrganId) {
      router.push("/select");
      return;
    }
    setOrganId(savedOrganId);

    const organ = organs.find((o) => o.id === savedOrganId);
    if (organ) {
      setOrganName(organ.name);
    }

    const savedAnswers = loadAnswers();
    // Q2 should be read-only and contain the organ name
    const updatedAnswers = {
      ...savedAnswers,
      q2: organ ? organ.name : "",
    };
    setAnswers(updatedAnswers);
  }, [router]);

  // Save answers to local storage with debounce
  const handleInputChange = (questionId: string, value: string) => {
    const newAnswers = { ...answers, [questionId]: value };
    setAnswers(newAnswers);
    setSaveStatus("저장 중...");

    if (debounceTimer.current) {
      clearTimeout(debounceTimer.current);
    }

    debounceTimer.current = setTimeout(() => {
      saveAnswers(newAnswers);
      setSaveStatus("자동 저장됨 ✓");
    }, 500);
  };

  const handleSectionToggle = (sectionId: string) => {
    setActiveSection(activeSection === sectionId ? "" : sectionId);
  };

  const handleGenerate = async () => {
    setGenerating(true);
    setApiError("");
    try {
      const response = await fetch("/api/generate-prd", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          organ: organName,
          answers,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "오류가 발생했습니다.");
      }

      // Save generated markdown to sessionStorage/localStorage to render in /result
      const result = await response.json();
      localStorage.setItem("generatedPRD", result.markdown);
      router.push("/result");
    } catch (err: unknown) {
      const errMsg = err instanceof Error ? err.message : "AI 선생님이 잠시 쉬는 중이에요. 다시 시도해 보세요!";
      setApiError(errMsg);
    } finally {
      setGenerating(false);
    }
  };

  // Get hints for the selected organ
  const organHints = hints[organId] || [];

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <ProgressBar currentStep={3} />

      {/* Toolbar / Header */}
      <div className="bg-white border-b border-gray-200 py-3 px-4 shadow-sm sticky top-0 z-10">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <button
            onClick={() => router.push("/select")}
            className="flex items-center text-gray-600 hover:text-gray-900 font-semibold focus:outline-none focus:ring-2 focus:ring-blue-100 rounded-lg p-1"
            aria-label="이전 단계로 돌아가기"
          >
            <ArrowLeft className="w-5 h-5 mr-1" />
            <span>이전으로</span>
          </button>
          
          <div className="flex items-center space-x-2 text-sm font-semibold text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
            <CheckCircle2 className="w-4 h-4 text-green-500" />
            <span>{saveStatus}</span>
          </div>
        </div>
      </div>

      <div className="flex-grow max-w-4xl w-full mx-auto px-4 py-8 flex flex-col justify-between">
        <div>
          {/* Main Title & Hint Button */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8 gap-4">
            <div>
              <h1 className="text-3xl font-extrabold text-gray-900 mb-2">
                게임 기획서 작성하기
              </h1>
              <p className="text-base text-gray-600 font-medium">
                각 질문에 답하여 자신만의 건강 게임 기획을 구체화해 보세요.
              </p>
            </div>
            <button
              onClick={() => setShowHintModal(true)}
              className="inline-flex items-center justify-center bg-yellow-50 hover:bg-yellow-100 border border-yellow-200 text-yellow-800 font-bold px-5 py-3 rounded-xl shadow-sm transition-all focus:outline-none focus:ring-4 focus:ring-yellow-50 active:scale-98"
              aria-label="선생님이 검수한 아이디어 힌트 보기"
            >
              <Lightbulb className="w-5 h-5 mr-2 text-yellow-600 animate-pulse" />
              <span>💡 {organName} 힌트 보기</span>
            </button>
          </div>

          {apiError && (
            <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-r-xl mb-6" role="alert">
              <p className="text-red-800 font-bold text-base">{apiError}</p>
            </div>
          )}

          {/* Accordion form */}
          <div className="space-y-4">
            {questionSections.map((section) => {
              const isOpen = activeSection === section.id;
              return (
                <div key={section.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                  <button
                    onClick={() => handleSectionToggle(section.id)}
                    className="w-full flex items-center justify-between px-6 py-5 bg-white hover:bg-gray-50/50 transition-colors text-left focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-500"
                    aria-expanded={isOpen}
                    aria-label={`${section.title} 열기/닫기`}
                  >
                    <span className="text-lg font-bold text-gray-900">{section.title}</span>
                    <span className="text-2xl text-gray-400 font-light select-none">
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="px-6 pb-6 pt-2 border-t border-gray-50 space-y-6">
                      {section.questions.map((q) => {
                        const isReadonly = q.type === "readonly";
                        const val = answers[q.id] || "";

                        return (
                          <div key={q.id} className="flex flex-col space-y-2">
                            <label htmlFor={q.id} className="text-base font-bold text-gray-800">
                              {q.question}
                            </label>
                            
                            {isReadonly ? (
                              <input
                                type="text"
                                id={q.id}
                                value={organName}
                                readOnly
                                className="w-full bg-gray-100 border border-gray-200 text-gray-700 px-4 py-3 rounded-xl cursor-not-allowed font-medium text-base focus:outline-none"
                              />
                            ) : q.type === "textarea" ? (
                              <textarea
                                id={q.id}
                                value={val}
                                onChange={(e) => handleInputChange(q.id, e.target.value)}
                                placeholder={q.placeholder}
                                rows={3}
                                className="w-full border border-gray-200 hover:border-gray-300 focus:border-blue-500 px-4 py-3 rounded-xl text-base leading-relaxed transition-all focus:outline-none focus:ring-2 focus:ring-blue-100 placeholder:text-gray-400 font-medium"
                              />
                            ) : (
                              <input
                                type="text"
                                id={q.id}
                                value={val}
                                onChange={(e) => handleInputChange(q.id, e.target.value)}
                                placeholder={q.placeholder}
                                className="w-full border border-gray-200 hover:border-gray-300 focus:border-blue-500 px-4 py-3 rounded-xl text-base transition-all focus:outline-none focus:ring-2 focus:ring-blue-100 placeholder:text-gray-400 font-medium"
                              />
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Generate Button */}
        <div className="mt-12 flex flex-col items-center">
          <button
            onClick={handleGenerate}
            disabled={generating}
            className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-xl px-16 py-4 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-200 disabled:opacity-50 flex items-center justify-center space-x-2 focus:outline-none focus:ring-4 focus:ring-blue-100 active:scale-98"
            aria-label="기획서 생성하기"
          >
            {generating ? (
              <>
                <Loader2 className="w-6 h-6 animate-spin mr-2" />
                <span>AI 선생님이 기획서를 다듬는 중...</span>
              </>
            ) : (
              <span>PRD 만들기</span>
            )}
          </button>
        </div>
      </div>

      {/* Hints Modal */}
      {showHintModal && (
        <div
          className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
        >
          <div className="bg-white rounded-3xl max-w-2xl w-full shadow-2xl overflow-hidden border border-gray-100 flex flex-col max-h-[85vh] animate-in fade-in zoom-in duration-200">
            {/* Modal Header */}
            <div className="px-6 py-5 bg-yellow-50 border-b border-yellow-100 flex justify-between items-center">
              <h2 id="modal-title" className="text-xl font-extrabold text-yellow-900 flex items-center">
                <Lightbulb className="w-5 h-5 mr-2 text-yellow-600" />
                <span>💡 {organName} 게임 아이디어 힌트</span>
              </h2>
              <button
                onClick={() => setShowHintModal(false)}
                className="text-yellow-800 hover:bg-yellow-100 rounded-full p-2 focus:outline-none focus:ring-2 focus:ring-yellow-300"
                aria-label="모달 닫기"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-6 overflow-y-auto space-y-6">
              <p className="text-sm text-gray-500 font-medium">
                아래 예시들은 교사선생님이 검수한 아이디어 예시들입니다. 학생 기획을 전개하는 데 참고해보세요!
              </p>
              
              <div className="space-y-4">
                {organHints.map((hint: HintItem, idx: number) => (
                  <div key={idx} className="border border-gray-100 bg-gray-50/50 p-5 rounded-2xl">
                    <h3 className="text-lg font-bold text-gray-900 mb-1 flex items-center">
                      <span className="w-6 h-6 rounded-full bg-blue-100 text-blue-800 text-xs flex items-center justify-center font-bold mr-2">
                        {idx + 1}
                      </span>
                      {hint.title}
                    </h3>
                    <div className="text-sm font-semibold text-blue-600 mb-2">
                      주요 방식: {hint.mechanism}
                    </div>
                    <p className="text-base text-gray-600 leading-relaxed font-medium">
                      {hint.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Modal Footer */}
            <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 flex justify-end">
              <button
                onClick={() => setShowHintModal(false)}
                className="bg-gray-900 hover:bg-gray-800 text-white font-bold text-base px-6 py-2.5 rounded-xl transition-all focus:outline-none focus:ring-2 focus:ring-gray-300"
              >
                확인
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
