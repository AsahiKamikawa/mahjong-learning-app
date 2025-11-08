import { MahjongQuestion } from '../types/mahjong';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';

interface QuizQuestionProps {
  question: MahjongQuestion;
  questionNumber: number;
  totalQuestions: number;
  selectedAnswer: number | null;
  onSelectAnswer: (answer: number) => void;
  showExplanation?: boolean;
}

export function QuizQuestion({
  question,
  questionNumber,
  totalQuestions,
  selectedAnswer,
  onSelectAnswer,
  showExplanation = false
}: QuizQuestionProps) {
  const isCorrect = selectedAnswer === question.correctAnswer;

  return (
    <Card className="p-6 space-y-4">
      <div className="flex items-center justify-between">
        <Badge variant="outline">
          問題 {questionNumber} / {totalQuestions}
        </Badge>
        <Badge>{question.hanValue}</Badge>
      </div>

      <div className="space-y-4">
        <h2 className="text-lg">{question.question}</h2>

        <div className="space-y-2">
          {question.options.map((option, index) => {
            const isSelected = selectedAnswer === index;
            const isCorrectOption = index === question.correctAnswer;
            
            let variant: "default" | "outline" | "secondary" = "outline";
            let className = "";

            if (showExplanation) {
              if (isCorrectOption) {
                className = "border-green-500 bg-green-50 hover:bg-green-50";
              } else if (isSelected && !isCorrect) {
                className = "border-red-500 bg-red-50 hover:bg-red-50";
              }
            } else if (isSelected) {
              variant = "default";
            }

            return (
              <Button
                key={index}
                variant={variant}
                className={`w-full justify-start text-left h-auto py-3 px-4 ${className}`}
                onClick={() => !showExplanation && onSelectAnswer(index)}
                disabled={showExplanation}
              >
                <span className="mr-3 font-bold">{String.fromCharCode(65 + index)}.</span>
                {option}
              </Button>
            );
          })}
        </div>

        {showExplanation && (
          <div className={`p-4 rounded-lg ${isCorrect ? 'bg-green-50 border border-green-200' : 'bg-red-50 border border-red-200'}`}>
            <p className={`mb-2 ${isCorrect ? 'text-green-800' : 'text-red-800'}`}>
              {isCorrect ? '✓ 正解です！' : '✗ 不正解です'}
            </p>
            <p className="text-sm">{question.explanation}</p>
          </div>
        )}
      </div>
    </Card>
  );
}
