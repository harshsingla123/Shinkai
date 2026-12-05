"use client";
import { generateQuiz, saveQuizResult } from "@/actions/interview";
import useFetch from "@/hooks/use-fetch";
import React, { useEffect, useState } from "react";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { ArrowRight, Brain, Lightbulb, Loader2 } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import QuizResult from "./QuizResult";

const Quiz = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answer, setAnswer] = useState([]);
  const [showExplanation, setShowExplanation] = useState(false);

  const {
    loading: generatingQuiz,
    fn: generateQuizFn,
    data: quizData,
  } = useFetch(generateQuiz);
  const {
    loading: savingResult,
    fn: savingResultFn,
    data: resultData,
    setData: setResultData,
  } = useFetch(saveQuizResult);

  useEffect(() => {
    if (quizData) {
      setAnswer(new Array(quizData.length).fill(null));
      setCurrentQuestion(0);
      setShowExplanation(false);
    }
  }, [quizData]);

  const handleAnswer = (selectedValue) => {
    setAnswer((prevAnswer) => {
      const newAnswer = [...prevAnswer];
      newAnswer[currentQuestion] = selectedValue;
      return newAnswer;
    });
  };

  const handleNext = () => {
    if (currentQuestion < quizData.length - 1) {
      setCurrentQuestion((prevQuestion) => prevQuestion + 1);
      setShowExplanation(false);
    } else {
      finishQuiz();
    }
  };

  const finishQuiz = async () => {
    const score = calculateScore();
    // useFetch shows its own error toast and resolves to undefined on failure
    const result = await savingResultFn(quizData, answer, score);
    if (result) toast.success("Quiz Completed!");
  };

  const calculateScore = () => {
    let score = 0;
    answer.forEach((userAnswer, index) => {
      if (userAnswer === quizData[index].correctAnswer) {
        score += 1;
      }
    });
    return (score / quizData.length) * 100;
  };

  const startNewQuiz = () => {
    setResultData(null); // clear previous result
    generateQuizFn(); // generate a new quiz
  };

  // show result if quiz is completed
  if (resultData) {
    return <QuizResult result={resultData} onStartNew={startNewQuiz} />;
  }

  if (generatingQuiz) {
    return (
      <Card className="items-center py-16 text-center">
        <Loader2 className="size-8 animate-spin text-primary" />
        <div>
          <p className="font-semibold">Generating your quiz...</p>
          <p className="text-sm text-muted-foreground">
            Crafting questions for your industry and skills
          </p>
        </div>
      </Card>
    );
  }
  if (!quizData)
    return (
      <Card>
        <CardHeader className="justify-items-center text-center">
          <span className="icon-tile size-12">
            <Brain className="size-5" />
          </span>
          <CardTitle className="mt-3 text-xl">
            Ready to test your knowledge?
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="mx-auto max-w-md text-center text-muted-foreground">
            This quiz contains 10 questions specific to your industry and
            skills. Take your time and choose the best answer for each question.
          </p>
        </CardContent>
        <CardFooter>
          <Button onClick={generateQuizFn} className="w-full" size="lg">
            Start Quiz
          </Button>
        </CardFooter>
      </Card>
    );
  const question = quizData[currentQuestion];
  const progress = ((currentQuestion + 1) / quizData.length) * 100;

  return (
    <Card>
      <CardHeader className="gap-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-sm font-medium text-muted-foreground">
            Question {currentQuestion + 1} of {quizData.length}
          </CardTitle>
          <span className="text-xs text-muted-foreground">
            {Math.round(progress)}%
          </span>
        </div>
        <Progress value={progress} />
      </CardHeader>
      <CardContent className="space-y-5">
        <p className="text-lg font-semibold leading-snug md:text-xl">
          {question.question}
        </p>
        <RadioGroup
          className="gap-3"
          value={answer[currentQuestion]}
          onValueChange={handleAnswer}
        >
          {question.options.map((option, index) => (
            <label
              key={index}
              htmlFor={`option-${index}`}
              className="flex cursor-pointer items-center gap-3 rounded-xl border bg-background/40 p-4 transition-colors hover:border-primary/40 hover:bg-accent/40 has-[[data-state=checked]]:border-primary has-[[data-state=checked]]:bg-primary/10"
            >
              <RadioGroupItem value={option} id={`option-${index}`} />
              <span className="text-sm md:text-base">{option}</span>
            </label>
          ))}
        </RadioGroup>
        {showExplanation && (
          <div className="flex gap-3 rounded-xl border border-primary/20 bg-primary/5 p-4">
            <Lightbulb className="mt-0.5 size-5 shrink-0 text-primary" />
            <div>
              <p className="font-medium">Explanation</p>
              <p className="mt-1 text-sm text-muted-foreground">
                {quizData[currentQuestion].explanation}
              </p>
            </div>
          </div>
        )}
      </CardContent>
      <CardFooter className="gap-3 border-t">
        <Button
          variant="outline"
          onClick={() => setShowExplanation((prev) => !prev)}
          disabled={!answer[currentQuestion]}
        >
          {showExplanation ? "Hide Explanation" : "Show Explanation"}
        </Button>

        <Button
          disabled={!answer[currentQuestion] || savingResult}
          className="ml-auto"
          onClick={handleNext}
        >
          {currentQuestion < quizData.length - 1 ? (
            <>
              Next Question <ArrowRight />
            </>
          ) : savingResult ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Saving...</span>
            </>
          ) : (
            "Finish Quiz"
          )}
        </Button>
      </CardFooter>
    </Card>
  );
};

export default Quiz;
