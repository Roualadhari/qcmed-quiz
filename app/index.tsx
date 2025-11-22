import React from "react";
import { View, Text, TouchableOpacity, FlatList } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Link } from "expo-router";

import homeStyles  from "../src/styles/homeStyles";

type Quiz = {
  id: string;
  title: string;
  category: string;
};

const MOCK_QUIZZES: Quiz[] = [
  { id: "1", title: "General Knowledge Quiz", category: "General Knowledge" },
  { id: "2", title: "Science & Nature Quiz", category: "Science" },
  { id: "3", title: "Sports Quiz", category: "Sports" },
];

export default function HomeScreen() {
  return (
    <SafeAreaView style={homeStyles.container}>
      <View style={homeStyles.header}>
        <Text style={homeStyles.title}>QCMed Quiz</Text>
        <Text style={homeStyles.subtitle}>
          Choose a quiz to start practicing your knowledge.
        </Text>
      </View>

      <FlatList
        data={MOCK_QUIZZES}
        keyExtractor={(item) => item.id}
        contentContainerStyle={homeStyles.quizzesList}
        renderItem={({ item }) => (
          <View style={homeStyles.quizCard}>
            <Text style={homeStyles.quizTitle}>{item.title}</Text>
            <Text style={homeStyles.quizCategory}>{item.category}</Text>

            {/* Link = navigation in Expo Router */}
            <Link href="/quiz" style={homeStyles.startButton}>
              <Text style={homeStyles.startButtonText}>Start Quiz</Text>
            </Link>
          </View>
        )}
      />
    </SafeAreaView>
  );
}
