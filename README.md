# Interactive Quiz App

## Overview
The **Interactive Quiz App** is a web-based application built using **pure JavaScript, HTML, and CSS**. It allows users to take multiple-choice quizzes, track their score in real-time, and view results at the end. The app is fully responsive and easy to extend with new questions.

---

## Features
- Multiple-choice questions with instant feedback  
- Progress bar showing the current question number  
- Final results page with score display  
- Optional timer for each question  
- Save high scores using `localStorage`  
- Fully responsive for mobile and desktop  

---

## Folder Structure
```
quiz-app/
│
├── index.html             # Main quiz page
├── results.html           # Results page
├── README.md              # Project documentation
│
├── css/
│   ├── style.css          # Main stylesheet
│   ├── components.css     # Buttons, cards, modals
│   └── responsive.css     # Media queries
│
├── js/
│   ├── main.js            # App initialization & event listeners
│   ├── quiz.js            # Quiz logic & score calculation
│   ├── ui.js              # DOM manipulation functions
│   ├── storage.js         # localStorage functions
│   └── utils.js           # Helper functions (shuffle, timer)
│
├── assets/
│   ├── images/            # Icons, illustrations
│   └── fonts/             # Optional fonts
│
├── data/
│   └── questions.json     # JSON file containing quiz questions
│
└── lib/
    └── moment.min.js      # Optional library for timers
```

---

## Technologies Used
- **HTML5** – Structure and markup  
- **CSS3** – Styling, responsive design, and animations  
- **JavaScript (ES6+)** – DOM manipulation, quiz logic, and events  
- **localStorage** – Optional high-score storage  
- **JSON** – Storing quiz questions  

---

## Getting Started

1. **Clone the repository**
```bash
git clone <your-repo-url>
```

2. **Open the project**
- Open `index.html` in your browser to start the quiz.

3. **Add Questions**
- Edit `data/questions.json` to add more quiz questions.

---

## How It Works
1. The app loads questions from `questions.json`.  
2. Users select answers and click **Next**.  
3. The app checks correctness and updates the score.  
4. After the last question, the **Results page** displays the final score.  
5. Optional: Scores can be saved in `localStorage` for high-score tracking.

---

## Future Enhancements
- Timer countdown for each question  
- Categories and difficulty levels  
- Animations and sounds for correct/wrong answers  
- Sharing results on social media  

---

## License
Open-source and free to use for learning purposes.  
