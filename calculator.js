function calculate() {

    let coffee = Number(document.getElementById("coffee").value);

    let decor = Number(document.getElementById("decor").value);

    let care = Number(document.getElementById("care").value);

    let subscriptions = Number(document.getElementById("subscriptions").value);

    let impulse = Number(document.getElementById("impulse").value);

    if (coffee < 0 || decor < 0 || care < 0 || subscriptions < 0 || impulse < 0) {
        alert("Расходы не могут быть отрицательными");
        return;
    }

    let month = coffee + decor + care + subscriptions + impulse;

    let year = month * 12;

   document.getElementById("month").textContent = (month / 1000).toFixed(3) + " тыс. ₽";
   document.getElementById("year").textContent = (year / 1000).toFixed(3) + " тыс. ₽";
}ы