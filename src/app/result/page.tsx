"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Download, Copy, Edit2, Trash2, Check } from "lucide-react";
import ProgressBar from "@/components/ProgressBar";
import { clearAll } from "@/lib/storage";

export default function ResultPRD() {
  const router = useRouter();
  const [markdown, setMarkdown] = useState<string>("");
  const [copied, setCopied] = useState<boolean>(false);

  useEffect(() => {
    const saved = localStorage.getItem("generatedPRD");
    if (!saved) {
      router.push("/write");
      return;
    }
    setMarkdown(saved);
  }, [router]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(markdown);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      alert("클립보드 복사에 실패했습니다.");
    }
  };

  const handleDownload = () => {
    // Attempt to extract game name from the markdown
    // First heading usually has the game name: `# 게임이름`
    const lines = markdown.split("\n");
    const h1Line = lines.find((line) => line.startsWith("# "));
    let gameName = "건강게임";
    if (h1Line) {
      gameName = h1Line.replace("# ", "").trim();
    }
    
    // Clean file name
    const fileName = `${gameName.replace(/[/\\?%*:|"<>\s]/g, "_")}_PRD.md`;

    const blob = new Blob([markdown], { type: "text/markdown;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", fileName);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleRestart = () => {
    if (confirm("모든 데이터를 초기화하고 처음부터 다시 작성하시겠습니까?")) {
      clearAll();
      localStorage.removeItem("generatedPRD");
      router.push("/");
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <ProgressBar currentStep={4} />

      <div className="flex-grow max-w-4xl w-full mx-auto px-4 py-8 flex flex-col justify-between">
        <div>
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 text-green-600 rounded-full mb-4 text-3xl">
              🎉
            </div>
            <h1 className="text-3xl font-extrabold text-gray-900 mb-2">
              PRD가 완성되었어요!
            </h1>
            <p className="text-base text-gray-600 font-medium">
              아래 작성된 기획서를 검토해 보세요. 직접 수정도 가능합니다.
            </p>
          </div>

          {/* Textarea Markdown Editor */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden flex flex-col">
            <div className="bg-gray-50 border-b border-gray-200 px-6 py-3 flex items-center justify-between">
              <span className="text-sm font-semibold text-gray-500">마크다운 기획서 편집기</span>
              <span className="text-xs text-gray-400">내용을 자유롭게 수정해 보세요.</span>
            </div>
            <textarea
              value={markdown}
              onChange={(e) => setMarkdown(e.target.value)}
              className="w-full h-[450px] p-6 text-base font-mono leading-relaxed border-none focus:outline-none focus:ring-0 resize-none font-medium text-gray-800 bg-white"
              aria-label="기획서 마크다운 원본"
              placeholder="여기에 기획서가 나타납니다."
            />
          </div>
        </div>

        {/* Action Buttons Grid */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          <button
            onClick={handleDownload}
            className="flex items-center justify-center bg-blue-600 hover:bg-blue-700 text-white font-bold text-base py-4 px-4 rounded-xl shadow-sm hover:shadow transition-all focus:outline-none focus:ring-4 focus:ring-blue-100 active:scale-98"
            aria-label="기획서 마크다운 파일 다운로드"
          >
            <Download className="w-5 h-5 mr-2" />
            <span>📥 MD 파일 다운로드</span>
          </button>

          <button
            onClick={handleCopy}
            className="flex items-center justify-center bg-white hover:bg-gray-50 border border-gray-200 text-gray-800 font-bold text-base py-4 px-4 rounded-xl shadow-sm hover:shadow transition-all focus:outline-none focus:ring-4 focus:ring-gray-100 active:scale-98"
            aria-label="기획서 클립보드 복사"
          >
            {copied ? (
              <>
                <Check className="w-5 h-5 mr-2 text-green-500" />
                <span className="text-green-600">복사 완료!</span>
              </>
            ) : (
              <>
                <Copy className="w-5 h-5 mr-2 text-gray-500" />
                <span>📋 클립보드 복사</span>
              </>
            )}
          </button>

          <button
            onClick={() => router.push("/write")}
            className="flex items-center justify-center bg-white hover:bg-gray-50 border border-gray-200 text-gray-800 font-bold text-base py-4 px-4 rounded-xl shadow-sm hover:shadow transition-all focus:outline-none focus:ring-4 focus:ring-gray-100 active:scale-98"
            aria-label="작성 화면으로 돌아가 기획 수정하기"
          >
            <Edit2 className="w-5 h-5 mr-2 text-gray-500" />
            <span>✏️ 다시 작성하기</span>
          </button>

          <button
            onClick={handleRestart}
            className="flex items-center justify-center bg-red-50 hover:bg-red-100 border border-red-100 text-red-700 font-bold text-base py-4 px-4 rounded-xl shadow-sm hover:shadow transition-all focus:outline-none focus:ring-4 focus:ring-red-50 active:scale-98"
            aria-label="모든 데이터를 지우고 처음 화면으로 돌아가기"
          >
            <Trash2 className="w-5 h-5 mr-2 text-red-500" />
            <span>🗑️ 처음부터</span>
          </button>
        </div>
      </div>
    </div>
  );
}
