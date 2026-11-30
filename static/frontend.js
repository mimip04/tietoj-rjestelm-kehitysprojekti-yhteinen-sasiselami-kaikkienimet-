
let allMps = [];

// Haetaan kansanedustajat backendiltä
async function loadMps() {
    const container = document.getElementById("mps-container");

    try {
        const response = await fetch("/api/mps");

        if (!response.ok) {
            throw new Error("Tietojen hakeminen epäonnistui");
        }

        allMps = await response.json();

        // Näytetään kaikki kansanedustajat
        showMps(allMps);

    } catch (error) {
        console.error("Virhe:", error);
        container.textContent =
            "Tietojen lataaminen epäonnistui.";
    }
}

// Näytetään kansanedustajat verkkosivulla
function showMps(mps) {
    const container = document.getElementById("mps-container");
    const count = document.getElementById("resultCount");

    container.innerHTML = "";

    if (count) {
        count.textContent = `Tuloksia: ${mps.length}`;
    }

    if (mps.length === 0) {
        container.textContent = "Kansanedustajia ei löytynyt.";
        return;
    }

    mps.forEach(mp => {
        const person = document.createElement("div");
        person.className = "mp-card";

        const name = document.createElement("h3");
        name.textContent = `${mp.first} ${mp.last}`;

        const party = document.createElement("p");
        party.textContent = `Puolue: ${mp.party ?? "-"}`;

        const constituency = document.createElement("p");
        constituency.textContent =
            `Vaalipiiri: ${mp.constituency ?? "-"}`;

        person.appendChild(name);
        person.appendChild(party);
        person.appendChild(constituency);

        container.appendChild(person);
    });
}

// Hakutoiminto
function setupSearch() {
    const searchInput = document.getElementById("searchInput");

    if (!searchInput) {
        console.error("Hakukenttää ei löytynyt!");
        return;
    }

    searchInput.addEventListener("input", function () {
        const searchText = this.value.toLowerCase().trim();

        const filteredMps = allMps.filter(mp => {
            const fullName =
                `${mp.first} ${mp.last}`.toLowerCase();

            return fullName.includes(searchText);
        });

        showMps(filteredMps);
    });
}

// Käynnistetään sovellus
document.addEventListener("DOMContentLoaded", function () {
    setupSearch();
    loadMps();
});
