"use client";

import { useQuizStore } from "../quiz/store/quiz-store";
import { useResult } from "./hooks/useResult";
import content from "@/src/lib/content.json";

const getBackground = (x: number, y: number) => {
  if (x > 0 && y > 0) return "/images/right-authoritarian.png";
  if (x > 0 && y < 0) return "/images/right-libertarian.png";

  if (x < 0 && y > 0) return "/images/left-authoritarian.png";
  if (x < 0 && y < 0) return "/images/left-libertarian.png";
};

const getResultContent = (x: number, y: number) => {
  if (x > 0 && y > 0) return content.result.authoritarian_right.html;
  if (x > 0 && y < 0) return content.result.libertarian_right.html;

  if (x < 0 && y > 0) return content.result.authoritarian_left.html;
  if (x < 0 && y < 0) return content.result.libertarian_left.html;

  return "";
};

const ResultPage = () => {
  const { hasHydrate, getAnswers } = useQuizStore();
  const answers = getAnswers();
  const result = useResult(answers);

  if (!hasHydrate || !result) return "loading...";

  const resultContent = getResultContent(result.x, result.y);

  return (
    <div className="prose h-screen max-h-full">
      <div
        className="fixed -inset-2 z-0 blur-[2px] bg-cover bg-center"
        style={{ backgroundImage: `url(${getBackground(result.x, result.y)})` }}
      ></div>
      <div className="relative prose-headings:text-gray-200 prose-p:text-gray-300 prose-ul:text-gray-300 pb-3">
        <div className="p-4 rounded-xl bg-black/50">
          <h2 className="text-2xl p-0 m-0!">نتیجه آزمون</h2>
        </div>
        <div className="bg-gray-400/40 rounded-xl">
          <div className="w-full aspect-square relative overflow-hidden mt-6">
            <svg className="w-full" viewBox="0 0 500 500">
              <defs>
                <marker
                  id="arrow"
                  markerWidth="10"
                  markerHeight="10"
                  refX="6"
                  refY="3"
                  orient="auto"
                >
                  <path d="M0,0 L6,3 L0,6 Z" fill="black" />
                </marker>
                <marker
                  id="arrow-neg"
                  markerWidth="10"
                  markerHeight="10"
                  refX="0"
                  refY="3"
                  orient="auto"
                >
                  <path d="M6,0 L0,3 L6,6 Z" fill="black" />
                </marker>
              </defs>

              <circle
                id="point"
                cx={(result.x + 3) * 50 + 100}
                cy={500 - ((result.y + 3) * 50 + 100)}
                r="8"
                fill="red"
              />
              <g stroke="#ddd" strokeDasharray="4,4">
                <line x1="100" y1="65" x2="100" y2="435" />
                <line x1="150" y1="65" x2="150" y2="435" />
                <line x1="200" y1="65" x2="200" y2="435" />
                <line x1="300" y1="65" x2="300" y2="435" />
                <line x1="350" y1="65" x2="350" y2="435" />
                <line x1="400" y1="65" x2="400" y2="435" />
                <line x1="65" y1="100" x2="435" y2="100" />
                <line x1="65" y1="150" x2="435" y2="150" />
                <line x1="65" y1="200" x2="435" y2="200" />
                <line x1="65" y1="300" x2="435" y2="300" />
                <line x1="65" y1="350" x2="435" y2="350" />
                <line x1="65" y1="400" x2="435" y2="400" />
              </g>

              <line
                x1="50"
                y1="250"
                x2="450"
                y2="250"
                stroke="black"
                strokeWidth="2"
                markerStart="url(#arrow-neg)"
                markerEnd="url(#arrow)"
              />
              <text
                x={25}
                y={251}
                textAnchor="middle"
                fontSize="16"
                fill="#333"
              >
                چپ
              </text>
              <text
                x={475}
                y={251}
                textAnchor="middle"
                fontSize="16"
                fill="#333"
              >
                راست
              </text>

              <line
                x1="250"
                y1="40"
                x2="250"
                y2="460"
                stroke="black"
                strokeWidth="2"
                markerStart="url(#arrow-neg)"
                markerEnd="url(#arrow)"
              />
              <text
                x={250}
                y={23}
                textAnchor="middle"
                fontSize="16"
                fill="#333"
              >
                اقتدارگرا
              </text>
              <text
                x={250}
                y={480}
                textAnchor="middle"
                fontSize="16"
                fill="#333"
              >
                آزادی خواه
              </text>
              <g stroke="black">
                <line x1="100" y1="245" x2="100" y2="255" />
                <line x1="150" y1="245" x2="150" y2="255" />
                <line x1="200" y1="245" x2="200" y2="255" />
                <line x1="300" y1="245" x2="300" y2="255" />
                <line x1="350" y1="245" x2="350" y2="255" />
                <line x1="400" y1="245" x2="400" y2="255" />
              </g>

              <g stroke="black">
                <line x1="245" y1="100" x2="255" y2="100" />
                <line x1="245" y1="150" x2="255" y2="150" />
                <line x1="245" y1="200" x2="255" y2="200" />
                <line x1="245" y1="300" x2="255" y2="300" />
                <line x1="245" y1="350" x2="255" y2="350" />
                <line x1="245" y1="400" x2="255" y2="400" />
              </g>
            </svg>
          </div>
        </div>
        <section
          className="result-block mt-6 bg-black/50 rounded-xl p-4"
          dangerouslySetInnerHTML={{ __html: resultContent }}
        ></section>
      </div>
    </div>
  );
};

export default ResultPage;
