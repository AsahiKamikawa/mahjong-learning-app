import { MahjongQuestion } from '../types/mahjong';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { QuizQuestion } from './QuizQuestion';

interface ResultsViewProps {
  questions: MahjongQuestion[];
  userAnswers: (number | null)[];
  incorrectQuestions: number[];
  onRestart: () => void;
  onReviewIncorrect: () => void;
}

export function ResultsView({
  questions,
  userAnswers,
  incorrectQuestions,
  onRestart,
  onReviewIncorrect
}: ResultsViewProps) {
  const correctCount = questions.length - incorrectQuestions.length;
  const score = Math.round((correctCount / questions.length) * 100);

  return (
    <div className="space-y-6">
      <Card className="p-6">
        <div className="text-center space-y-4">
          <h2 className="text-2xl">クイズ結果</h2>
          
          <div className="flex justify-center items-baseline gap-2">
            <span className="text-6xl">{score}</span>
            <span className="text-2xl">点</span>
          </div>

          <div className="flex justify-center gap-4 text-sm">
            <div className="flex items-center gap-2">
              <Badge className="bg-green-500">正解</Badge>
              <span>{correctCount}問</span>
            </div>
            <div className="flex items-center gap-2">
              <Badge className="bg-red-500">不正解</Badge>
              <span>{incorrectQuestions.length}問</span>
            </div>
          </div>

          <div className="flex gap-3 justify-center pt-4">
            <Button onClick={onRestart}>
              新しいクイズに挑戦
            </Button>
            {incorrectQuestions.length > 0 && (
              <Button variant="outline" onClick={onReviewIncorrect}>
                間違えた問題を復習
              </Button>
            )}
          </div>
        </div>
      </Card>

      <div className="space-y-4">
        <h3 className="text-lg">解答一覧</h3>
        {questions.map((question, index) => (
          <QuizQuestion
            key={question.id}
            question={question}
            questionNumber={index + 1}
            totalQuestions={questions.length}
            selectedAnswer={userAnswers[index]}
            onSelectAnswer={() => {}}
            showExplanation={true}
          />
        ))}
      </div>
    </div>
  );
}
