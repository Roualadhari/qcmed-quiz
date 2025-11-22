export const fetchQuestions = async (amount: number = 10) => {
  const url = `https://opentdb.com/api.php?amount=${amount}&type=multiple`;

  try {
    const response = await fetch(url);
    const json = await response.json();

    // The API returns the questions inside "results"
    return json.results || [];
  } catch (error) {
    console.error("Error fetching questions:", error);
    return [];
  }
};