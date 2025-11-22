import { StyleSheet } from "react-native";

const resultStyles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    justifyContent: "center",
    alignItems: "center",
  },

  title: {
    fontSize: 26,
    fontWeight: "700",
    marginBottom: 10,
  },

  score: {
    fontSize: 18,
    marginBottom: 20,
  },

  message: {
    fontSize: 20,
    fontWeight: "600",
    color: "#4f46e5",
    marginBottom: 40,
  },

  buttonPrimary: {
    width: "80%",
    backgroundColor: "#4f46e5",
    padding: 14,
    borderRadius: 12,
    alignItems: "center",
    marginBottom: 15,
  },

  buttonPrimaryText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },

  buttonSecondary: {
    width: "80%",
    backgroundColor: "#fff",
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#ddd",
    alignItems: "center",
  },

  buttonSecondaryText: {
    color: "#333",
    fontSize: 16,
    fontWeight: "600",
  },
});

export default resultStyles;
