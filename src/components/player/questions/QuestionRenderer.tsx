import type { Question } from "../../../types/curriculum";
import { CircuitQuestion } from "./CircuitQuestion";
import { MatchQuestion } from "./MatchQuestion";
import { MultipleChoiceQuestion } from "./MultipleChoiceQuestion";
import { NumericQuestion } from "./NumericQuestion";
import { OrderQuestion } from "./OrderQuestion";
import { TrueFalseQuestion } from "./TrueFalseQuestion";
import { TruthTableQuestion } from "./TruthTableQuestion";
import { VennQuestion } from "./VennQuestion";

interface QuestionRendererProps {
  question: Question;
  locked: boolean;
  onAnswerChange: (isCorrect: boolean | null) => void;
}

export function QuestionRenderer({
  question,
  locked,
  onAnswerChange,
}: QuestionRendererProps) {
  switch (question.type) {
    case "mc":
      return (
        <MultipleChoiceQuestion
          question={question}
          locked={locked}
          onAnswerChange={onAnswerChange}
        />
      );
    case "tf":
      return (
        <TrueFalseQuestion
          question={question}
          locked={locked}
          onAnswerChange={onAnswerChange}
        />
      );
    case "num":
      return (
        <NumericQuestion
          question={question}
          locked={locked}
          onAnswerChange={onAnswerChange}
        />
      );
    case "order":
      return (
        <OrderQuestion
          question={question}
          locked={locked}
          onAnswerChange={onAnswerChange}
        />
      );
    case "match":
      return (
        <MatchQuestion
          question={question}
          locked={locked}
          onAnswerChange={onAnswerChange}
        />
      );
    case "circuit":
      return (
        <CircuitQuestion
          question={question}
          locked={locked}
          onAnswerChange={onAnswerChange}
        />
      );
    case "truth":
      return (
        <TruthTableQuestion
          question={question}
          locked={locked}
          onAnswerChange={onAnswerChange}
        />
      );
    case "venn":
      return (
        <VennQuestion
          question={question}
          locked={locked}
          onAnswerChange={onAnswerChange}
        />
      );
  }
}
