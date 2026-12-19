
// RISORSE SCOLASTICHE

const risorse = [
    {
        id: 1,
        nome: "Laboratorio Informatica",
        tipo: "Laboratorio",
        descrizione: "Aula con computer e attrezzature digitali.",
        capacita: 25
    },
    {
        id: 2,
        nome: "Laboratorio Scienze",
        tipo: "Laboratorio",
        descrizione: "Aula dedicata agli esperimenti scientifici.",
        capacita: 20
    },
    {
        id: 3,
        nome: "Aula Magna",
        tipo: "Aula speciale",
        descrizione: "Spazio per conferenze e riunioni.",
        capacita: 100
    },
    {
        id: 4,
        nome: "Laboratorio Linguistico",
        tipo: "Laboratorio",
        descrizione: "Aula per esercitazioni linguistiche.",
        capacita: 22
    },
    {
        id: 5,
        nome: "Aula Video",
        tipo: "Aula speciale",
        descrizione: "Aula con proiettore e impianto audio.",
        capacita: 30
    },
    {
        id: 6,
        nome: "Carrello Computer",
        tipo: "Attrezzatura",
        descrizione: "Carrello con computer portatili.",
        capacita: 15
    }
];

// Rende le risorse accessibili agli altri file
window.SmartSchool = window.SmartSchool || {};
window.SmartSchool.risorse = risorse;
