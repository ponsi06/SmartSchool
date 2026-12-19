
// GESTIONE DELLE PRENOTAZIONI

const CHIAVE_PRENOTAZIONI = "smartschool_prenotazioni";

// Recupera le prenotazioni salvate
function recuperaPrenotazioni() {
    const dati = localStorage.getItem(CHIAVE_PRENOTAZIONI);

    return dati ? JSON.parse(dati) : [];
}

// Salva le prenotazioni nel browser
function salvaPrenotazioni(prenotazioni) {
    localStorage.setItem(
        CHIAVE_PRENOTAZIONI,
        JSON.stringify(prenotazioni)
    );
}

// Controlla se una risorsa è già occupata
function verificaDisponibilita(nuova) {
    const prenotazioni = recuperaPrenotazioni();

    return !prenotazioni.some(p => {
        if (p.risorsaId !== nuova.risorsaId) {
            return false;
        }

        if (p.data !== nuova.data || p.stato === "Annullata") {
            return false;
        }

        // Controllo sovrapposizione degli orari
        return nuova.inizio < p.fine && nuova.fine > p.inizio;
    });
}

// Aggiunge una nuova prenotazione
function aggiungiPrenotazione(dati) {

    if (!dati.risorsaId || !dati.nome || !dati.data ||
        !dati.inizio || !dati.fine) {
        return {
            successo: false,
            messaggio: "Compila tutti i campi."
        };
    }

    if (dati.inizio >= dati.fine) {
        return {
            successo: false,
            messaggio: "L'orario di fine deve essere successivo all'inizio."
        };
    }

    const prenotazione = {
        id: Date.now(),
        risorsaId: Number(dati.risorsaId),
        nome: dati.nome.trim(),
        data: dati.data,
        inizio: dati.inizio,
        fine: dati.fine,
        stato: "Confermata"
    };

    if (!verificaDisponibilita(prenotazione)) {
        return {
            successo: false,
            messaggio: "Questa risorsa è già prenotata nell'orario selezionato!"
        };
    }

    const prenotazioni = recuperaPrenotazioni();
    prenotazioni.push(prenotazione);
    salvaPrenotazioni(prenotazioni);

    return {
        successo: true,
        messaggio: "Prenotazione creata correttamente!"
    };
}

// Cancella una prenotazione
function annullaPrenotazione(id) {

    const prenotazioni = recuperaPrenotazioni();

    const prenotazione = prenotazioni.find(p => p.id === Number(id));

    if (!prenotazione) {
        return false;
    }

    prenotazione.stato = "Annullata";
    salvaPrenotazioni(prenotazioni);

    return true;
}

// Rende disponibili le funzioni agli altri file
window.SmartSchool.recuperaPrenotazioni = recuperaPrenotazioni;
window.SmartSchool.aggiungiPrenotazione = aggiungiPrenotazione;
window.SmartSchool.annullaPrenotazione = annullaPrenotazione;
