import { cn } from "~/lib/utils";
import {
  Accordion,
  AccordionContent,
  AccordionHeader,
  AccordionItem,
} from "./Accordion";

interface Tip {
  type: "good" | "improve";
  tip: string;
  explanation: string;
}

interface FeedbackCategory {
  score: number;
  tips?: Tip[]; // Make tips optional
}

interface Feedback {
  toneAndStyle: FeedbackCategory;
  content: FeedbackCategory;
  structure: FeedbackCategory;
  skills: FeedbackCategory;
  [key: string]: FeedbackCategory; // Index signature for dynamic access
}

// AI-generated score analysis
const generateScoreAnalysis = (score: number, category: string) => {
  if (score >= 80) {
    return `Excellent ${category}! This section demonstrates professional quality.`;
  } else if (score >= 65) {
    return `Good ${category}, but could benefit from refinements.`;
  } else if (score >= 50) {
    return `Adequate ${category}, needs improvements.`;
  } else {
    return `Requires substantial revision.`;
  }
};

const ScoreBadge = ({ score, category }: { score: number; category: string }) => {
  return (
    <div className="flex flex-col items-start gap-1">
      <div
        className={cn(
          "flex flex-row gap-1 items-center px-2 py-0.5 rounded-[96px]",
          score > 69
            ? "bg-badge-green"
            : score > 39
            ? "bg-badge-yellow"
            : "bg-badge-red"
        )}
      >
        <img
          src={score > 69 ? "/icons/check.svg" : "/icons/warning.svg"}
          alt="score"
          className="size-4"
        />
        <p
          className={cn(
            "text-sm font-medium",
            score > 69
              ? "text-badge-green-text"
              : score > 39
              ? "text-badge-yellow-text"
              : "text-badge-red-text"
          )}
        >
          {score}/100
        </p>
      </div>
      <p className="text-xs text-gray-500 max-w-[120px]">
        {generateScoreAnalysis(score, category)}
      </p>
    </div>
  );
};

const CategoryHeader = ({
  title,
  categoryScore,
}: {
  title: string;
  categoryScore: number;
}) => {
  return (
    <div className="flex flex-row gap-4 items-center py-2">
      <p className="text-2xl font-semibold">{title}</p>
      <ScoreBadge score={categoryScore} category={title.toLowerCase()} />
    </div>
  );
};

const CategoryContent = ({
  tips = [], // Provide default empty array
}: {
  tips?: Tip[]; // Make prop optional
}) => {
  if (!tips || tips.length === 0) {
    return (
      <div className="bg-gray-50 rounded-lg p-4 text-center text-gray-500">
        No feedback available for this category
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4 w-full">
      <div className="bg-gray-50 w-full rounded-lg px-5 py-4">
        {tips.map((tip, index) => (
          <div className="flex flex-row gap-2 items-start mb-3" key={index}>
            <img
              src={tip.type === "good" ? "/icons/check.svg" : "/icons/warning.svg"}
              alt="score"
              className="size-5 mt-1 flex-shrink-0"
            />
            <div>
              <p className="text-lg font-medium text-gray-800">{tip.tip}</p>
              <p className="text-gray-600 mt-1">{tip.explanation}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const Details = ({ feedback }: { feedback: Feedback }) => {
  const categories = [
    { id: "toneAndStyle", name: "Tone & Style" },
    { id: "content", name: "Content" },
    { id: "structure", name: "Structure" },
    { id: "skills", name: "Skills" },
  ];

  return (
    <div className="flex flex-col gap-4 w-full">
      <Accordion>
        {categories.map((category) => (
          <AccordionItem key={category.id} id={category.id}>
            <AccordionHeader itemId={category.id}>
              <CategoryHeader
                title={category.name}
                categoryScore={feedback[category.id]?.score || 0}
              />
            </AccordionHeader>
            <AccordionContent itemId={category.id}>
              <CategoryContent tips={feedback[category.id]?.tips} />
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
};

export default Details;