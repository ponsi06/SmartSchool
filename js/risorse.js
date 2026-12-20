
// GESTIONE DELLE RISORSE SCOLASTICHE

const CHIAVE_RISORSE = "smartschool_risorse";

const risorseIniziali = [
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

// Caricamento delle risorse dal browser
function recuperaRisorse() {
    const dati = localStorage.getItem(CHIAVE_RISORSE);

    if (dati) {
        try {
            return JSON.parse(dati);
        } catch {
            console.error("Errore nella lettura delle risorse.");
        }
    }

    localStorage.setItem(
        CHIAVE_RISORSE,
        JSON.stringify(risorseIniziali)
    );

    return [...risorseIniziali];
}

// Salvataggio delle risorse
function salvaRisorse(risorse) {
    localStorage.setItem(
        CHIAVE_RISORSE,
        JSON.stringify(risorse)
    );
}

// Aggiunta di una risorsa
function aggiungiRisorsa(dati) {
    const risorse = recuperaRisorse();

    if (!dati.nome.trim() || !dati.descrizione.trim()) {
        return {
            successo: false,
            messaggio: "Compila tutti i campi."
        };
    }

    if (risorse.some(r =>
        r.nome.toLowerCase() === dati.nome.trim().toLowerCase()
    )) {
        return {
            successo: false,
            messaggio: "Esiste già una risorsa con questo nome."
        };
    }

    const nuovaRisorsa = {
        id: Date.now(),
        nome: dati.nome.trim(),
        tipo: dati.tipo,
        descrizione: dati.descrizione.trim(),
        capacita: Number(dati.capacita)
    };

    risorse.push(nuovaRisorsa);
    salvaRisorse(risorse);

    return {
        successo: true,
        messaggio: "Risorsa aggiunta correttamente!"
    };
}

// Eliminazione di una risorsa
function eliminaRisorsa(id) {
    const risorse = recuperaRisorse();
    const prenotazioni = window.SmartSchool.recuperaPrenotazioni();

    const utilizzata = prenotazioni.some(p =>
        p.risorsaId === Number(id) &&
        p.stato === "Confermata"
    );

    if (utilizzata) {
        return {
            successo: false,
            messaggio: "Impossibile eliminare: la risorsa ha prenotazioni attive."
        };
    }

    const aggiornate = risorse.filter(
        r => r.id !== Number(id)
    );

    if (aggiornate.length === risorse.length) {
        return {
            successo: false,
            messaggio: "Risorsa non trovata."
        };
    }

    salvaRisorse(aggiornate);

    return {
        successo: true,
        messaggio: "Risorsa eliminata correttamente."
    };
}

// Oggetto condiviso con gli altri file
window.SmartSchool = window.SmartSchool || {};

Object.defineProperty(window.SmartSchool, "risorse", {
    get: recuperaRisorse
});

window.SmartSchool.aggiungiRisorsa = aggiungiRisorsa;
window.SmartSchool.eliminaRisorsa = eliminaRisorsa;
window.SmartSchool.recuperaRisorse = recuperaRisorse;
