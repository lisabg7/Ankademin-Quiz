// geography-questions.js
    // Array med frågor och svar för geografiquizet:

const questions = [
    {
        question: "Är Nilen den längsta floden i Europa?",
        answers: [
            { text: "Ja", isCorrect: false },
            { text: "Nej", isCorrect: true },
        ]
    },
    {
        question: "Är Afrika ett land?",
        answers: [
            { text: "Ja", isCorrect: false },
            { text: "Nej", isCorrect: true },
        ]
    },
    {
        question: "Är Grönland världens största ö (som inte räknas som en kontinent)?",
        answers: [
            { text: "Ja", isCorrect: true },
            { text: "Nej", isCorrect: false },
        ]
    },
    {
        question: "Rinner floden Amazonfloden huvudsakligen genom Brasilien?",
        answers: [
            { text: "Nej", isCorrect: false },
            { text: "Ja", isCorrect: true },
        ]
    },
    {
        question: "Har Norge landgräns mot Ryssland?",
        answers: [
            { text: "Ja", isCorrect: true },
            { text: "Nej", isCorrect: false },
        ]
    },
    {
        question: "Vilken är Australiens huvudstad?",
        answers: [
            { text: "Sydney", isCorrect: false },
            { text: "Melbourne", isCorrect: false },
            { text: "Canberra", isCorrect: true },
            { text: "Perth", isCorrect: false },
        ]
    },
    {
        question: "Vilken världsdel har flest länder?",
        answers: [
            { text: "Asien", isCorrect: false },
            { text: "Afrika", isCorrect: true },
            { text: "Europa", isCorrect: false },
            { text: "Sydamerika", isCorrect: false },
        ]
    },
    {
        question: "Vilket land har störst befolkning i Sydamerika?",
        answers: [
            { text: "Argentina", isCorrect: false },
            { text: "Colombia", isCorrect: false },
            { text: "Brasilien", isCorrect: true },
            { text: "Peru", isCorrect: false },
        ]
    },
    {
        question: "Vilken är Turkiet's huvudstad?",
        answers: [
            { text: "Izmir", isCorrect: false },
            { text: "Ankara", isCorrect: true },
            { text: "Istanbul", isCorrect: false },
            { text: "Sofia", isCorrect: false },
        ]
    },
    {
        question: "Vilka av följande städer är huvudstäder? (Välj alla som gäller)",
        multiple: true,
        answers: [
            { text: "Madrid", isCorrect: true },
            { text: "Toronto", isCorrect: false },
            { text: "Marrakech", isCorrect: false },
            { text: "Bern", isCorrect: true },
        ]
    },
];