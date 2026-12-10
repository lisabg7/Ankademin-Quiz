// movie-questions.js
    // Array med frågor och svar för filmquizet:

const questions = [
    {
        question: "Är skådespelaren Mads Mikkelsen från Sverige?",
        answers: [
            { text: "Ja", isCorrect: false },
            { text: "Nej", isCorrect: true },
        ]
    },
    {
        question: "Spelade Leonardo DiCaprio huvudrollen i filmen American Psycho från år 2000?",
        answers: [
            { text: "Ja", isCorrect: false },
            { text: "Nej", isCorrect: true },
        ]
    },
    {
        question: "Vilken klassisk filmduo är Rick och Morty ursprungligen en parodi på?",
        answers: [
            { text: "Sherlock Holmes och Dr. Watson", isCorrect: false },
            { text: "Han Solo och Luke Skywalker (Star Wars)", isCorrect: false },
            { text: "Doc Brown och Marty McFly (Back to the Future)", isCorrect: true },
            { text: "Walter White och Jesse Pinkman (Breaking Bad)", isCorrect: false },
        ]
    },
    {
        question: "Vann Renate Reinsve priset för bästa kvinnliga skådespelare vid filmfestivalen i Cannes för sin huvudroll i Joachim Triers film Världens värsta människa?",
        answers: [
            { text: "Ja", isCorrect: true },
            { text: "Nej", isCorrect: false },
        ]
    },
    {
        question: "Vilken skådespelare samarbetade David Lynch med i huvudrollen i bland annat Blue Velvet, Twin Peaks och Dune (1984)?",
        answers: [
            { text: "Willem Dafoe", isCorrect: false },
            { text: "Dennis Hopper", isCorrect: false },
            { text: "Nicholas Cage", isCorrect: false },
            { text: "Kyle MacLachlan", isCorrect: true },
        ]
    },
    {
        question: "Vilken skådespelare spelar huvudrollen som Walter White i Breaking Bad?",
        answers: [
            { text: "Bryan Cranston", isCorrect: true },
            { text: "Aaron Paul", isCorrect: false },
            { text: "Bob Odenkirk", isCorrect: false },
            { text: "Dean Norris", isCorrect: false },
        ]
    },
    {
        question: "Vilka av följande filmer är regisserade av Wes Anderson? (Välj alla som gäller)",
        multiple: true,
        answers: [
            { text: "The Grand Budapest Hotel", isCorrect: true },
            { text: "Donnie Darko", isCorrect: false },
            { text: "Moonrise Kingdom", isCorrect: true },
            { text: "Eternal Sunshine of the Spotless Mind", isCorrect: false },
        ]
    },
    {
        question: "Vilka av följande TV-serier är animerade? (Välj alla som gäller)",
        multiple: true,
        answers: [
            { text: "Family Guy", isCorrect: true },
            { text: "South Park", isCorrect: true },
            { text: "The Office", isCorrect: false },
            { text: "BoJack Horseman", isCorrect: true },
        ]
    },
    {
        question: "Vilken koreansk film vann både Guldpalmen i Cannes och Oscarn för bästa film år 2019/2020?",
        answers: [
            { text: "Oldboy", isCorrect: false },
            { text: "Parasite", isCorrect: true },
            { text: "Train to Busan", isCorrect: false },
            { text: "Minari", isCorrect: false },
        ]
    },
    {
        question: "Vilka av följande filmer är regisserade av Quentin Tarantino? (Välj alla som gäller)",
        multiple: true,
        answers: [
            { text: "Pulp Fiction", isCorrect: true },
            { text: "Inglourious Bastards", isCorrect: true },
            { text: "The Dark Knight", isCorrect: false },
            { text: "Kill Bill", isCorrect: true },
        ]
    }
];