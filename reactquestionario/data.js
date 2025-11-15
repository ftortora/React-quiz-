const quizData = [
    {
        question: "Cos'è ReactJS?",
        userAnswer: "Una libreria JavaScript per costruire interfacce utente",
        options: ["Una libreria JavaScript per costruire interfacce utente"]
    },
    {
        question: "ReactJS è un framework, non una libreria.",
        userAnswer: "Falso",
        options: ["Vero", "Falso"]
    },
    {
        question: "Il file package.json contiene…",
        userAnswer: "Molte informazioni utili, come ad esempio l'elenco di tutte le dipendenze richieste dall'applicazione",
        options: [
            "Informazioni non essenziali, può essere tranquillamente eliminato",
            "Solamente il nome e la versione dell'applicazione",
            "Molte informazioni utili, come ad esempio l'elenco di tutte le dipendenze richieste dall'applicazione",
            "Il primo componente React caricato all'avvio"
        ]
    },
    {
        question: "create-react-app è l'unico modo possibile per creare un'applicazione React.",
        userAnswer: "Falso",
        options: ["Vero", "Falso"]
    },
    {
        question: "Qual è il comando da lanciare nel terminale per creare una nuova create-react-app con nome \"test\"?",
        userAnswer: "npx create-react-app test",
        options: [
            "npx create-react-app test",
            "npm create-react-app test",
            "npx create-react-app-test",
            "npx create-new-react-app test"
        ]
    },
    {
        question: "Cos'è un componente React?",
        userAnswer: "Un blocco di logica/contenuto riutilizzabile all'interno dell'applicazione",
        options: [
            "Una libreria che è necessario importare dentro l'applicazione",
            "Una pagina ben specifica all'interno dell'applicazione",
            "Un blocco di logica/contenuto riutilizzabile all'interno dell'applicazione",
            "Una landing page per l'applicazione"
        ]
    },
    {
        question: "Un componente React può venire creato in tre modi: come funzione, classe o interfaccia.",
        userAnswer: "Falso",
        options: ["Vero", "Falso"]
    },
    {
        question: "Le props sono frammenti di informazione assegnati all'invocazione di un componente React, utili al fine di rendere il componente dinamico e più riutilizzabile.",
        userAnswer: "Vero",
        options: ["Vero", "Falso"]
    },
    {
        question: "Le props possono essere passate solamente da un componente genitore ad un componente figlio, non è possibile fare il contrario",
        userAnswer: "Vero",
        options: ["Vero", "Falso"]
    },
    {
        question: "Da dove possono venire recuperate le props all'interno di un componente React creato come classe?",
        userAnswer: "Possono essere recuperate all'interno dello oggetto 'this', dentro un sotto-oggetto chiamato 'props'",
        options: [
            "Sono proprietà contenute in un oggetto accessibile attraverso i parametri della funzione",
            "Possono essere recuperate all'interno dello oggetto 'this', dentro un sotto-oggetto chiamato 'props'",
            "Vengono applicate come proprietà dell'oggetto globale 'window'",
            "Vengono applicate come proprietà dell'oggetto 'document'"
        ]
    }
];
