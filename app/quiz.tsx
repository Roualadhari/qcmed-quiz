import React, { useEffect, useState } from "react";
import { Text, TouchableOpacity, ActivityIndicator } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { router } from "expo-router";

import quizStyles from "../src/styles/quizStyles";

import { fetchQuestions } from "./api/opentdb";

export default function QuizScreen() {
  const [questions, setQuestions] = useState<any[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [score, setScore] = useState(0);

  // NEW: Track selected answer + disable buttons
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isDisabled, setIsDisabled] = useState(false);

  useEffect(() => {
    const loadQuestions = async () => {
      const data = await fetchQuestions(10);

      const formatted = data.map((q: any) => {
        const answers = [...q.incorrect_answers, q.correct_answer];
        answers.sort(() => Math.random() - 0.5);

        return {
          question: q.question,
          correct_answer: q.correct_answer,
          answers,
        };
      });

      setQuestions(formatted);
      setLoading(false);
    };

    loadQuestions();
  }, []);

  // NEW: Handle answer selection with feedback colors
  const handleAnswer = (selected: string) => {
    if (isDisabled) return;

    setSelectedAnswer(selected);
    setIsDisabled(true);

    const question = questions[currentIndex];
    const isCorrect = selected === question.correct_answer;

    if (isCorrect) {
      setScore((prev) => prev + 1);
    }

    // Wait for feedback animation
    setTimeout(() => {
      setSelectedAnswer(null);
      setIsDisabled(false);

      if (currentIndex + 1 < questions.length) {
        setCurrentIndex(currentIndex + 1);
      } else {
        router.push({
          pathname: "/result",
          params: {
            score: score + (isCorrect ? 1 : 0),
            total: questions.length,
          },
        });
      }
    }, 800); // delay for effect
  };

  if (loading) {
    return (
      <SafeAreaView style={quizStyles.loadingContainer}>
        <ActivityIndicator size="large" color="#4f46e5" />
        <Text>Loading questions...</Text>
      </SafeAreaView>
    );
  }

  const q = questions[currentIndex];

  return (
    <SafeAreaView style={quizStyles.container}>
      {/* Question Counter */}
      <Text style={quizStyles.counter}>
        Question {currentIndex + 1} / {questions.length}
      </Text>

      {/* Question Text */}
      <Text style={quizStyles.questionText}>{q.question}</Text>

      {/* Render Answer Choices */}
      {q.answers.map((answer: string, index: number) => {
        const isCorrect = answer === q.correct_answer;
        const isSelected = selectedAnswer === answer;

        // NEW: Color logic
        let backgroundColor = "#fff";

        if (selectedAnswer) {
          if (isCorrect) backgroundColor = "#4CAF50";        // green correct
          else if (isSelected) backgroundColor = "#F44336";  // red wrong
        }

        return (
          <TouchableOpacity
            key={index}
            onPress={() => handleAnswer(answer)}
            disabled={isDisabled}
            style={[
              quizStyles.answerButton,
              { backgroundColor: backgroundColor },
            ]}
          >
            <Text style={quizStyles.answerText}>{answer}</Text>
          </TouchableOpacity>
        );
      })}
    </SafeAreaView>
  );
}