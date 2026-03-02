// src/data/questions.js
export const questionsByCategory = {
  country: [
    { question: "🇫🇷 What is the capital of France?", options: ["Berlin", "Madrid", "Paris", "Rome"], correctAnswer: "Paris" },
    { question: "🇯🇵 What is the capital of Japan?", options: ["Seoul", "Beijing", "Tokyo", "Bangkok"], correctAnswer: "Tokyo" },
    { question: "🇦🇺 What is the capital of Australia?", options: ["Sydney", "Melbourne", "Canberra", "Brisbane"], correctAnswer: "Canberra" },
    { question: "🇨🇦 What is the capital of Canada?", options: ["Toronto", "Ottawa", "Vancouver", "Montreal"], correctAnswer: "Ottawa" },
    { question: "🇧🇷 What is the capital of Brazil?", options: ["São Paulo", "Brasília", "Rio de Janeiro", "Salvador"], correctAnswer: "Brasília" },
    { question: "🇪🇬 What is the capital of Egypt?", options: ["Cairo", "Alexandria", "Giza", "Luxor"], correctAnswer: "Cairo" },
    { question: "🇮🇳 What is the capital of India?", options: ["Mumbai", "New Delhi", "Bangalore", "Kolkata"], correctAnswer: "New Delhi" },
    { question: "🇺🇸 What is the capital of the United States?", options: ["New York", "Los Angeles", "Washington, D.C.", "Chicago"], correctAnswer: "Washington, D.C." },
    { question: "🇩🇪 What is the capital of Germany?", options: ["Munich", "Berlin", "Hamburg", "Frankfurt"], correctAnswer: "Berlin" },
    { question: "🇿🇦 What is one of the capitals of South Africa?", options: ["Cape Town", "Johannesburg", "Durban", "Pretoria"], correctAnswer: "Pretoria" },
  ],

  math: [
    { question: "What is 5 + 5?", options: ["8", "9", "10", "11"], correctAnswer: "10" },
    { question: "What is the square root of 64?", options: ["6", "7", "8", "9"], correctAnswer: "8" },
    { question: "What is 12 × 3?", options: ["36", "33", "30", "39"], correctAnswer: "36" },
    { question: "What is 100 ÷ 4?", options: ["20", "25", "30", "40"], correctAnswer: "25" },
    { question: "What is 15 - 7?", options: ["9", "8", "7", "6"], correctAnswer: "8" },
    { question: "What is the value of π (pi) rounded to two decimal places?", options: ["3.12", "3.14", "3.16", "3.18"], correctAnswer: "3.14" },
    { question: "What is 2 to the power of 5?", options: ["32", "16", "25", "64"], correctAnswer: "32" },
    { question: "What is the result of 7 × 6?", options: ["42", "36", "48", "40"], correctAnswer: "42" },
    { question: "What is the perimeter of a square with side length 4?", options: ["8", "12", "16", "20"], correctAnswer: "16" },
    { question: "What is the area of a triangle with base 10 and height 5?", options: ["25", "50", "30", "40"], correctAnswer: "25" },
  ],

  computing: [
    { question: "Which language is primarily used for web development?", options: ["Python", "C#", "JavaScript", "Java"], correctAnswer: "JavaScript" },
    { question: "Which language is primarily used for mobile app development?", options: ["Swift", "JavaScript", "C++", "Ruby"], correctAnswer: "Swift" },
    { question: "Which language is known for its use in data science?", options: ["C++", "Java", "Python", "PHP"], correctAnswer: "Python" },
    { question: "Which markup language is used to structure content on the web?", options: ["CSS", "HTML", "JavaScript", "XML"], correctAnswer: "HTML" },
    { question: "Which language runs in the browser and allows interactivity on websites?", options: ["PHP", "Java", "JavaScript", "Ruby"], correctAnswer: "JavaScript" },
    { question: "Which language is commonly used to style websites?", options: ["HTML", "CSS", "JavaScript", "SQL"], correctAnswer: "CSS" },
    { question: "Which programming language is developed by Microsoft and used in .NET?", options: ["C#", "Python", "Ruby", "Go"], correctAnswer: "C#" },
    { question: "Which language is used for querying databases?", options: ["NoSQL", "SQL", "HTML", "CSS"], correctAnswer: "SQL" },
    { question: "Which of the following is a version control system?", options: ["Git", "Java", "Linux", "Node.js"], correctAnswer: "Git" },
    { question: "Which language is primarily used for Android app development?", options: ["Swift", "Kotlin", "JavaScript", "PHP"], correctAnswer: "Kotlin" },
  ],

  quoteoftheday: [
    {
      question: "Who said, 'The only limit to our realization of tomorrow is our doubts of today'?",
      options: ["Winston Churchill", "Franklin D. Roosevelt", "Barack Obama", "Albert Einstein"],
      correctAnswer: "Franklin D. Roosevelt",
    },
    { question: "Who said, 'Be yourself; everyone else is already taken'?", options: ["Oscar Wilde", "Mark Twain", "Dr. Seuss", "Shakespeare"], correctAnswer: "Oscar Wilde" },
    {
      question: "Who said, 'That's one small step for man, one giant leap for mankind'?",
      options: ["Buzz Aldrin", "Neil Armstrong", "Yuri Gagarin", "John F. Kennedy"],
      correctAnswer: "Neil Armstrong",
    },
    { question: "Who said, 'I think, therefore I am'?", options: ["Socrates", "Plato", "René Descartes", "Immanuel Kant"], correctAnswer: "René Descartes" },
    { question: "Who said, 'In the middle of every difficulty lies opportunity'?", options: ["Albert Einstein", "Napoleon Hill", "Steve Jobs", "Winston Churchill"], correctAnswer: "Albert Einstein" },
    { question: "Who said, 'Give me liberty, or give me death!'?", options: ["Thomas Jefferson", "Patrick Henry", "George Washington", "John Adams"], correctAnswer: "Patrick Henry" },
    { question: "Who said, 'The unexamined life is not worth living'?", options: ["Aristotle", "Socrates", "Plato", "Confucius"], correctAnswer: "Socrates" },
    { question: "Who said, 'Imagination is more important than knowledge'?", options: ["Isaac Newton", "Albert Einstein", "Stephen Hawking", "Carl Sagan"], correctAnswer: "Albert Einstein" },
    { question: "Who said, 'To be, or not to be, that is the question'?", options: ["Shakespeare", "Homer", "Edgar Allan Poe", "Jane Austen"], correctAnswer: "Shakespeare" },
    {
      question: "Who said, 'The future belongs to those who believe in the beauty of their dreams'?",
      options: ["Eleanor Roosevelt", "Maya Angelou", "Mother Teresa", "Michelle Obama"],
      correctAnswer: "Eleanor Roosevelt",
    },
  ],

  wordoftheday: [
    { question: "What does 'ephemeral' mean?", options: ["Eternal", "Temporary", "Delightful", "Unchanging"], correctAnswer: "Temporary" },
    { question: "What is the meaning of 'gregarious'?", options: ["Loner", "Shy", "Sociable", "Aggressive"], correctAnswer: "Sociable" },
    { question: "What does 'ambiguous' mean?", options: ["Clear", "Confusing", "Definite", "Unknown"], correctAnswer: "Confusing" },
    { question: "What is the meaning of 'benevolent'?", options: ["Evil", "Kind", "Greedy", "Silent"], correctAnswer: "Kind" },
    { question: "What does 'meticulous' mean?", options: ["Careless", "Precise", "Lazy", "Messy"], correctAnswer: "Precise" },
    { question: "What is the meaning of 'obsolete'?", options: ["Modern", "Rare", "Outdated", "In demand"], correctAnswer: "Outdated" },
    { question: "What does 'candid' mean?", options: ["Deceptive", "Honest", "Formal", "Funny"], correctAnswer: "Honest" },
    { question: "What is the meaning of 'resilient'?", options: ["Rigid", "Brittle", "Flexible", "Strong and adaptable"], correctAnswer: "Strong and adaptable" },
    { question: "What does 'lucid' mean?", options: ["Clear", "Dark", "Fuzzy", "Sleepy"], correctAnswer: "Clear" },
    { question: "What is the meaning of 'novice'?", options: ["Expert", "Beginner", "Leader", "Instructor"], correctAnswer: "Beginner" },
  ],
};

export const quizMeta = [
  { key: "country", title: "Country Quiz" },
  { key: "math", title: "Math Quiz" },
  { key: "computing", title: "Computing Quiz" },
  { key: "quoteoftheday", title: "Quote of the Day" },
  { key: "wordoftheday", title: "Word of the Day" },
];
