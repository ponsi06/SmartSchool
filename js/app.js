
// APPLICAZIONE SMARTSCHOOL

const sistema = window.SmartSchool;

const modulo = document.getElementById("formPrenotazione");
const selettoreRisorsa = document.getElementById("risorsa");
const tabella = document.getElementById("tabellaPrenotazioni");
const messaggio = document.getElementById("messaggioPrenotazione");

// Popola il menu delle risorse
function caricaRisorse() {

    sistema.risorse.forEach(risorsa => {

        const opzione = document.createElement("option");

        opzione.value = risorsa.id;
        opzione.textContent = risorsa.nome;

        selettoreRisorsa.appendChild(opzione);
    });
}

// Imposta come data minima quella di oggi
function impostaDataMinima() {

    const oggi = new Date();
    const anno = oggi.getFullYear();
    const mese = String(oggi.getMonth() + 1).padStart(2, "0");
    const giorno = String(oggi.getDate()).padStart(2, "0");

    document.getElementById("data").min =
        `${anno}-${mese}-${giorno}`;
}

// Evita che i dati inseriti vengano interpretati come HTML
function proteggiTesto(testo) {

    return String(testo).replace(/[&<>"']/g, carattere => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[carattere]);
}

// Aggiorna la tabella delle prenotazioni
function aggiornaTabella() {

    const prenotazioni = sistema.recuperaPrenotazioni();

    const elenco = [...prenotazioni].sort((a, b) => {
        return a.data.localeCompare(b.data) ||
            a.inizio.localeCompare(b.inizio);
    });

    if (elenco.length === 0) {

        tabella.innerHTML = `
            <tr>
                <td colspan="6">
                    Nessuna prenotazione registrata.
                </td>
            </tr>
        `;

        return;
    }

    tabella.innerHTML = elenco.map(p => {

        const risorsa = sistema.risorse.find(
            r => r.id === p.risorsaId
        );

        const nomeRisorsa = risorsa
            ? risorsa.nome
            : "Risorsa non trovata";

        const dataFormattata = p.data.split("-").reverse().join("/");

        const statoClasse = p.stato === "Confermata"
            ? "confirmed"
            : "occupied";

        const azione = p.stato === "Confermata"
            ? `<button class="cancel-button" data-id="${p.id}">
                Annulla
               </button>`
            : "—";

        return `
            <tr>
                <td>${proteggiTesto(nomeRisorsa)}</td>
                <td>${proteggiTesto(p.nome)}</td>
                <td>${dataFormattata}</td>
                <td>${p.inizio} - ${p.fine}</td>
                <td>
                    <span class="badge ${statoClasse}">
                        ${proteggiTesto(p.stato)}
                    </span>
                </td>
                <td>${azione}</td>
            </tr>
        `;

    }).join("");
}

// Aggiorna le statistiche della dashboard
function aggiornaStatistiche() {

    const risorse = sistema.risorse;
    const prenotazioni = sistema.recuperaPrenotazioni();

    const oggi = new Date();
    const dataOggi = [
        oggi.getFullYear(),
        String(oggi.getMonth() + 1).padStart(2, "0"),
        String(oggi.getDate()).padStart(2, "0")
    ].join("-");

    const oraAttuale = [
        String(oggi.getHours()).padStart(2, "0"),
        String(oggi.getMinutes()).padStart(2, "0")
    ].join(":");

    const occupateAdesso = new Set(
        prenotazioni
            .filter(p =>
                p.data === dataOggi &&
                p.stato === "Confermata" &&
                p.inizio <= oraAttuale &&
                p.fine > oraAttuale
            )
            .map(p => p.risorsaId)
    );

    const attive = prenotazioni.filter(
        p => p.stato === "Confermata"
    );

    document.getElementById("totaleRisorse").textContent =
        risorse.length;

    document.getElementById("risorseDisponibili").textContent =
        risorse.length - occupateAdesso.size;

    document.getElementById("prenotazioniAttive").textContent =
        attive.length;
}

// Gestione invio del modulo
modulo.addEventListener("submit", function(evento) {

    evento.preventDefault();

    const dati = {
        risorsaId: selettoreRisorsa.value,
        nome: document.getElementById("nome").value,
        data: document.getElementById("data").value,
        inizio: document.getElementById("inizio").value,
        fine: document.getElementById("fine").value
    };

    const risultato = sistema.aggiungiPrenotazione(dati);

    messaggio.textContent = risultato.messaggio;

    messaggio.style.color = risultato.successo
        ? "#23945f"
        : "#d34b4b";

    if (risultato.successo) {

        modulo.reset();

        aggiornaTabella();
        aggiornaStatistiche();
    }

});

// Gestione cancellazione prenotazioni
tabella.addEventListener("click", function(evento) {

    const pulsante = evento.target.closest(".cancel-button");

    if (!pulsante) return;

    const id = pulsante.dataset.id;

    const conferma = confirm(
        "Vuoi davvero annullare questa prenotazione?"
    );

    if (!conferma) return;

    sistema.annullaPrenotazione(id);

    aggiornaTabella();
    aggiornaStatistiche();
});

// AVVIO DELL'APPLICAZIONE

caricaRisorse();
impostaDataMinima();
aggiornaTabella();
aggiornaStatistiche();
