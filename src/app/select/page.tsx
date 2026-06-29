"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import ProgressBar from "@/components/ProgressBar";
import { organs } from "@/data/organs";
import { saveOrgan, loadOrgan } from "@/lib/storage";

export default function SelectOrgan() {
  const router = useRouter();
  const [selectedOrganId, setSelectedOrganId] = useState<string>("");

  // Load selection from storage on mount
  useEffect(() => {
    const saved = loadOrgan();
    if (saved) {
      setSelectedOrganId(saved);
    }
  }, []);

  const handleSelect = (id: string) => {
    setSelectedOrganId(id);
    saveOrgan(id);
  };

  const handleNext = () => {
    if (!selectedOrganId) return;
    router.push("/write");
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <ProgressBar currentStep={2} />

      <div className="flex-grow max-w-4xl w-full mx-auto px-4 py-12 flex flex-col justify-between">
        <div>
          <div className="text-center mb-10">
            <h1 className="text-3xl font-extrabold text-gray-900 mb-3">
              어떤 기관을 탐험할까요?
            </h1>
            <p className="text-lg text-gray-600 font-medium">
              기획하고 싶은 게임의 주제가 될 기관을 하나 선택하세요.
            </p>
          </div>

          <div
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6"
            role="radiogroup"
            aria-label="몸의 기관 선택"
          >
            {organs.map((organ) => {
              const isSelected = selectedOrganId === organ.id;
              return (
                <button
                  key={organ.id}
                  onClick={() => handleSelect(organ.id)}
                  className={`flex flex-col p-6 rounded-2xl border-2 text-left transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-blue-100 ${
                    isSelected
                      ? "border-blue-600 bg-blue-50/50 shadow-md transform -translate-y-1"
                      : "border-gray-200 bg-white hover:border-blue-300 hover:shadow-sm"
                  }`}
                  role="radio"
                  aria-checked={isSelected}
                  aria-label={`${organ.name} 선택`}
                >
                  <div className="text-4xl mb-4" aria-hidden="true">
                    {organ.emoji}
                  </div>
                  <h2 className="text-xl font-bold text-gray-900 mb-2">
                    {organ.name}
                  </h2>
                  <p className="text-sm text-gray-500 mb-4 leading-relaxed flex-grow">
                    {organ.description}
                  </p>
                  <div className="mt-auto">
                    <span className="text-xs font-semibold text-gray-400 block mb-1">
                      포함된 기관:
                    </span>
                    <div className="flex flex-wrap gap-1">
                      {organ.parts.map((part) => (
                        <span
                          key={part}
                          className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                            isSelected
                              ? "bg-blue-100 text-blue-800"
                              : "bg-gray-100 text-gray-600"
                          }`}
                        >
                          {part}
                        </span>
                      ))}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-12 flex justify-center">
          <button
            onClick={handleNext}
            disabled={!selectedOrganId}
            className={`w-full sm:w-auto font-bold text-lg px-12 py-4 rounded-xl shadow-md transition-all duration-200 ${
              selectedOrganId
                ? "bg-blue-600 hover:bg-blue-700 text-white hover:shadow-lg active:scale-98"
                : "bg-gray-200 text-gray-400 cursor-not-allowed"
            }`}
            aria-label="기획 작성 페이지로 이동"
          >
            다음으로
          </button>
        </div>
      </div>
    </div>
  );
}
