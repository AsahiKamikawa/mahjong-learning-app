import { useState, useEffect } from 'react';
import { MahjongQuestion, QuizState } from './types/mahjong';
import { mahjongQuestions } from './data/questions';
import { QuizQuestion } from './components/QuizQuestion';
import { ResultsView } from './components/ResultsView';
import { Button } from './components/ui/button';
import { Card } from './components/ui/card';
import { Progress } from './components/ui/progress';
import { Badge } from './components/ui/badge';
import { ImageWithFallback } from './components/figma/ImageWithFallback';

function shuffleArray<T>(array: T[]): T[] {
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
}

function App() {
  const [quizState, setQuizState] = useState<QuizState>({
    currentQuestionIndex: 0,
    selectedQuestions: [],
    userAnswers: [],
    incorrectQuestions: [],
    isComplete: false
  });

  const [isStarted, setIsStarted] = useState(false);
  const [reviewMode, setReviewMode] = useState(false);

  const startQuiz = (reviewIncorrect: boolean = false) => {
    let questionsToUse: MahjongQuestion[];
    
    if (reviewIncorrect && quizState.incorrectQuestions.length > 0) {
      // 間違えた問題のみを復習
      questionsToUse = quizState.incorrectQuestions.map(index => 
        quizState.selectedQuestions[index]
      );
      setReviewMode(true);
    } else {
      // 30問からランダムに10問選択
      questionsToUse = shuffleArray(mahjongQuestions).slice(0, 10);
      setReviewMode(false);
    }

    setQuizState({
      currentQuestionIndex: 0,
      selectedQuestions: questionsToUse,
      userAnswers: new Array(questionsToUse.length).fill(null),
      incorrectQuestions: [],
      isComplete: false
    });
    setIsStarted(true);
  };

  const handleAnswerSelect = (answer: number) => {
    const newAnswers = [...quizState.userAnswers];
    newAnswers[quizState.currentQuestionIndex] = answer;
    setQuizState({ ...quizState, userAnswers: newAnswers });
  };

  const handleNext = () => {
    if (quizState.currentQuestionIndex < quizState.selectedQuestions.length - 1) {
      setQuizState({
        ...quizState,
        currentQuestionIndex: quizState.currentQuestionIndex + 1
      });
    }
  };

  const handlePrevious = () => {
    if (quizState.currentQuestionIndex > 0) {
      setQuizState({
        ...quizState,
        currentQuestionIndex: quizState.currentQuestionIndex - 1
      });
    }
  };

  const handleSubmit = () => {
    const incorrect: number[] = [];
    quizState.selectedQuestions.forEach((question, index) => {
      if (quizState.userAnswers[index] !== question.correctAnswer) {
        incorrect.push(index);
      }
    });

    setQuizState({
      ...quizState,
      incorrectQuestions: incorrect,
      isComplete: true
    });
  };

  const handleRestart = () => {
    setIsStarted(false);
    setReviewMode(false);
  };

  const currentQuestion = quizState.selectedQuestions[quizState.currentQuestionIndex];
  const currentAnswer = quizState.userAnswers[quizState.currentQuestionIndex];
  const progress = ((quizState.currentQuestionIndex + 1) / quizState.selectedQuestions.length) * 100;
  const answeredCount = quizState.userAnswers.filter(a => a !== null).length;

  if (!isStarted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 p-4">
        <div className="max-w-2xl mx-auto pt-12">
          <Card className="p-8 text-center space-y-6">
            <div className="space-y-2">
              <h1 className="text-4xl">🀄 麻雀役クイズ</h1>
              <p className="text-gray-600">
                麻雀のあがり役を学習しましょう
              </p>
            </div>

            <div className="rounded-lg overflow-hidden">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1643508522364-2724681026eb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYWhqb25nJTIwdGlsZXN8ZW58MXx8fHwxNzYyNTQzMjAyfDA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="麻雀牌"
                className="w-full h-64 object-cover"
              />
            </div>

            <div className="bg-blue-50 p-4 rounded-lg space-y-2 text-sm">
              <p>📋 30問の問題から10問をランダムに出題</p>
              <p>📊 間違えた問題を追跡して復習可能</p>
              <p>🎯 各問題には詳しい解説付き</p>
            </div>

            <Button 
              onClick={() => startQuiz(false)}
              className="w-full py-6 text-lg"
            >
              クイズを始める
            </Button>

            {quizState.selectedQuestions.length > 0 && quizState.incorrectQuestions.length > 0 && (
              <div className="pt-4 border-t">
                <p className="text-sm text-gray-600 mb-3">
                  前回のクイズで間違えた問題: {quizState.incorrectQuestions.length}問
                </p>
                <Button 
                  onClick={() => startQuiz(true)}
                  variant="outline"
                  className="w-full"
                >
                  間違えた問題を復習する
                </Button>
              </div>
            )}
          </Card>
        </div>
      </div>
    );
  }

  if (quizState.isComplete) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 p-4">
        <div className="max-w-3xl mx-auto py-8">
          {reviewMode && (
            <Badge className="mb-4 bg-purple-500">
              復習モード
            </Badge>
          )}
          <ResultsView
            questions={quizState.selectedQuestions}
            userAnswers={quizState.userAnswers}
            incorrectQuestions={quizState.incorrectQuestions}
            onRestart={handleRestart}
            onReviewIncorrect={() => startQuiz(true)}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 p-4">
      <div className="max-w-3xl mx-auto py-8">
        {reviewMode && (
          <Badge className="mb-4 bg-purple-500">
            復習モード
          </Badge>
        )}
        
        <div className="mb-6 space-y-3">
          <div className="flex justify-between items-center text-sm text-gray-600">
            <span>進捗状況</span>
            <span>{quizState.currentQuestionIndex + 1} / {quizState.selectedQuestions.length}</span>
          </div>
          <Progress value={progress} className="h-2" />
          <div className="text-sm text-gray-600 text-right">
            回答済み: {answeredCount} / {quizState.selectedQuestions.length}
          </div>
        </div>

        <QuizQuestion
          question={currentQuestion}
          questionNumber={quizState.currentQuestionIndex + 1}
          totalQuestions={quizState.selectedQuestions.length}
          selectedAnswer={currentAnswer}
          onSelectAnswer={handleAnswerSelect}
          showExplanation={currentAnswer !== null}
        />

        <div className="mt-6 flex justify-between gap-3">
          <Button
            variant="outline"
            onClick={handlePrevious}
            disabled={quizState.currentQuestionIndex === 0}
          >
            前の問題
          </Button>

          <div className="flex gap-3">
            {quizState.currentQuestionIndex === quizState.selectedQuestions.length - 1 ? (
              <Button
                onClick={handleSubmit}
                disabled={currentAnswer === null}
              >
                結果を見る
              </Button>
            ) : (
              <Button
                onClick={handleNext}
                disabled={currentAnswer === null}
              >
                次の問題
              </Button>
            )}
          </div>
        </div>

        <div className="mt-4 text-center">
          <Button
            variant="ghost"
            onClick={handleRestart}
            className="text-sm"
          >
            クイズを中断
          </Button>
        </div>
      </div>
    </div>
  );
}

export default App;
