import Link from "next/link";
import ProgressBar from "@/components/ProgressBar";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <ProgressBar currentStep={1} />
      
      <div className="flex-grow flex items-center justify-center px-4 py-12">
        <div className="max-w-xl w-full bg-white rounded-3xl shadow-lg border border-gray-100 p-8 sm:p-12 text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-blue-100 text-blue-600 rounded-full mb-8 text-4xl">
            🎮
          </div>
          
          <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight mb-4 leading-normal">
            과학으로 세상밝히기,<br/>건강게임 만들기
          </h1>
          
          <p className="text-lg sm:text-xl text-gray-600 mb-10 leading-relaxed font-medium">
            우리 몸 기관의 특징을 살린 건강 게임을 직접 기획해 봐요!
            AI 선생님과 함께 차근차근 멋진 기획서를 완성해볼까요?
          </p>
          
          <Link
            href="/select"
            className="inline-block w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white font-bold text-lg sm:text-xl px-12 py-4 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-200 transform hover:-translate-y-0.5 active:translate-y-0"
            aria-label="게임 기획 시작하기"
          >
            시작하기
          </Link>
        </div>
      </div>
    </div>
  );
}
