# Quiz App

A simple, responsive quiz application built with HTML, CSS, and JavaScript. It presents multiple-choice questions, highlights correct and incorrect answers, tracks the score, and allows users to restart the quiz.

## Features

- Four general-knowledge questions
- Multiple-choice answers
- Live score and question progress
- Correct-answer and incorrect-answer highlighting
- Final score summary
- Quiz restart option
- Responsive layout for mobile devices

## Preview

![Quiz app screenshot](./images/sample.png)

## Getting Started

No build tools or dependencies are required.

1. Clone the repository:

   ```bash
   git clone https://github.com/FazinKDY/quiz-app.git
   cd quiz-app
   ```

2. Open `index.html` in a web browser.

You can also serve the project locally:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Project Structure

```text
quiz-app/
├── index.html    # Application markup
├── script.js     # Quiz data and interaction logic
├── style.css     # Layout and visual styles
└── images/
    ├── sample.png   # README preview image
    └── sample.tiff  # Original sample image
```

## Customizing Questions

Add or edit questions in the `questions` array in [`script.js`](./script.js).

```javascript
{
    question: "What is the capital of France?",
    options: ["Berlin", "Madrid", "Paris", "Rome"],
    answer: "Paris"
}
```

Each question must include a question string, an array of answer options, and the exact text of the correct answer.
