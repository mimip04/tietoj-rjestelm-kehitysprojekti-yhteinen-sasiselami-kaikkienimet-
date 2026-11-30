
async function loadMps() {

    const container = document.getElementById("mps-container");

    try {
        const response = await fetch("/api/mps");

        if (!response.ok) {
            throw new Error("Tietojen hakeminen epäonnistui");
        }

        const mps = await response.json();

        container.innerHTML = "";

        mps.forEach(mp => {

            const person = document.createElement("div");
            person.className = "mp-card";

            const name = document.createElement("h3");
            name.textContent = mp.first + " " + mp.last;

            const party = document.createElement("p");
            party.textContent = "Puolue: " + mp.party;

            const constituency = document.createElement("p");
            constituency.textContent = "Vaalipiiri: " + mp.constituency;

            person.appendChild(name);
            person.appendChild(party);
            person.appendChild(constituency);

            container.appendChild(person);
        });

    } catch (error) {
        container.textContent = "Tietojen lataaminen epäonnistui.";
        console.error(error);
    }
}

loadMps();

let allMps = [];

// Haetaan kansanedustajat backendiltä
async function loadMps() {
    try {
        const response = await fetch("/api/mps");

        if (!response.ok) {
            throw new Error("Tietojen hakeminen epäonnistui");
        }

        allMps = await response.json();

        showMps(allMps);

    } catch (error) {
        console.error("Virhe:", error);
        document.getElementById("results").textContent =
            "Kansanedustajien lataaminen epäonnistui.";
    }
}

// Näytetään kansanedustajat
function showMps(mps) {
    const results = document.getElementById("results");
    const count = document.getElementById("resultCount");

    results.innerHTML = "";
    count.textContent = `Tuloksia: ${mps.length}`;

    if (mps.length === 0) {
        results.textContent = "Kansanedustajia ei löytynyt.";
        return;
    }

    mps.forEach(mp => {
        const card = document.createElement("div");
        card.className = "mp-card";

        const name = document.createElement("h3");
        name.textContent = `${mp.first} ${mp.last}`;

        const party = document.createElement("p");
        party.textContent = `Puolue: ${mp.party ?? "-"}`;

        card.appendChild(name);
        card.appendChild(party);
        results.appendChild(card);
    });
}

// Hakutoiminto
document.getElementById("searchInput")
    .addEventListener("input", function () {

        const searchText = this.value.toLowerCase().trim();

        const filteredMps = allMps.filter(mp => {
            const fullName =
                `${mp.first} ${mp.last}`.toLowerCase();

            return fullName.includes(searchText);
        });

        showMps(filteredMps);
    });

// Ladataan tiedot sivun avautuessa
loadMps();
