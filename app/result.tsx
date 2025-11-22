// app/result.tsx

import React from "react";
import { Text, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useLocalSearchParams, router } from "expo-router";

// Styles
import resultStyles from "../src/styles/resultStyles";

export default function ResultScreen() {
  // Receive params sent from QuizScreen
  const { score, total } = useLocalSearchParams();

  const numericScore = Number(score);
  const numericTotal = Number(total);

  // Generate a message based on score percentage
  const getMessage = () => {
    const percentage = (numericScore / numericTotal) * 100;

    if (percentage === 100) return "Perfect Score! 🎉";
    if (percentage >= 70) return "Great job! 🔥";
    if (percentage >= 40) return "Good effort! 👍";
    return "Keep practicing! 💪";
  };

  return (
    <SafeAreaView style={resultStyles.container}>
      {/* Title */}
      <Text style={resultStyles.title}>Quiz Completed!</Text>

      {/* Score */}
      <Text style={resultStyles.score}>
        You scored {numericScore} out of {numericTotal}
      </Text>

      {/* Dynamic message */}
      <Text style={resultStyles.message}>{getMessage()}</Text>

      {/* Try Again Button */}
      <TouchableOpacity
        style={resultStyles.buttonPrimary}
        onPress={() => router.push("/quiz")}
      >
        <Text style={resultStyles.buttonPrimaryText}>Try Again</Text>
      </TouchableOpacity>

      {/* Back to Home Button */}
      <TouchableOpacity
        style={resultStyles.buttonSecondary}
        onPress={() => router.push("/")}
      >
        <Text style={resultStyles.buttonSecondaryText}>Back to Home</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}
