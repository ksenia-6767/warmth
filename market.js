async function loadmarket() {

    let response = await fetch("market.json");

    let data = await response.json();

    let container = document.getElementById("market");

    for (let item of data) {

        container.innerHTML += `
            <div class="market-card">

                <span class="market-number">${item.number}</span>

                <h3>${item.title}</h3>

                <p>Эмоция: ${item.emotion}</p>

                <p>Продукт: ${item.product}</p>

                <p>${item.description}</p>

            </div>
        `;

    }
}

loadmarket();