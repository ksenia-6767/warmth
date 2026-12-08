async function loadAbout() {

    let response = await fetch("about.json");

    let data = await response.json();

    let program = document.getElementById("program");

    program.innerHTML = `
        <h2>${data.program.title}</h2>

        <p>${data.program.university}</p>

        <p>${data.program.description}</p>

        <a href="${data.program.website}">
            Сайт образовательной программы
        </a>
    `;

    let container = document.getElementById("people");

    for (let person of data.people) {

        container.innerHTML += `
            <div class="person-card">

                <img class="person-photo"
                     src="${person.photo}"
                     alt="${person.name}">

                <p class="person-role">${person.role}</p>

                <h3>${person.name}</h3>

                <p>${person.email}</p>

                <a href="${person.link}">
                    ${person.linkText}
                </a>

            </div>
        `;
    }
}

loadAbout();