import { StyleSheet } from "react-native";

const homeStyles = StyleSheet.create({
	container: {
		flex: 1,
		backgroundColor: "#ffffff",
		paddingHorizontal: 16,
		paddingTop: 20,
	},
	header: {
		marginBottom: 16,
		alignItems: "flex-start",
	},
	title: {
		fontSize: 28,
		fontWeight: "700",
		color: "#0f172a",
	},
	subtitle: {
		marginTop: 6,
		fontSize: 14,
		color: "#475569",
	},
	quizzesList: {
		paddingBottom: 24,
	},
	quizCard: {
		backgroundColor: "#f8fafc",
		borderRadius: 8,
		padding: 12,
		marginBottom: 12,
		shadowColor: "#000",
		shadowOffset: { width: 0, height: 1 },
		shadowOpacity: 0.06,
		shadowRadius: 3,
		elevation: 1,
	},
	quizTitle: {
		fontSize: 16,
		fontWeight: "600",
		color: "#0f172a",
	},
	quizCategory: {
		marginTop: 4,
		fontSize: 12,
		color: "#64748b",
	},
	startButton: {
		marginTop: 10,
		alignSelf: "flex-start",
		backgroundColor: "#2563eb",
		paddingVertical: 8,
		paddingHorizontal: 12,
		borderRadius: 6,
	},
	startButtonText: {
		color: "#fff",
		fontWeight: "600",
	},
});

export default homeStyles;
