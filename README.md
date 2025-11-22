#  QCMed Quiz App  
A simple quiz application built with **React Native (Expo)** as part of the QCMed technical test.  
The project demonstrates clean architecture, state management, navigation, API integration, and UI organization.

---

## Features

### ✔ 1. Home Screen
- Displays a list of quiz categories (static for demo)
- Start button to launch the quiz

### ✔ 2. Quiz Screen
- Fetches questions from **OpenTDB API**
- Shows questions one by one
- Displays shuffled multiple-choice answers
- Green/Red feedback:
  - Green → correct answer  
  - Red → wrong selected answer
- Automatic transition to the next question
- Score tracking

### ✔ 3. Result Screen
- Shows final score and performance message
- Buttons to:
  - Restart quiz
  - Return to Home screen

### ✔ 4. UI & UX
- Modern UI with SafeArea support
- Fully separated styles (`src/styles`)
- Clean code structure
- Smooth user flow

---

##  Project Structure

