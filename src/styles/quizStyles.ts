import { StyleSheet } from "react-native";

const quizStyles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },

  counter: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 12,
  },

  questionText: {
    fontSize: 18,
    marginBottom: 24,
  },

  answerButton: {
    backgroundColor: "#fff",
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#ddd",
    marginBottom: 12,
  },

  answerText: {
    fontSize: 16,
  },

  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});

export default quizStyles;
