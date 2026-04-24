function getHour() {
    let hora = new Date();

    let h = hora.getHours();
    let m = hora.getMinutes();
    let s = hora.getSeconds();

    if (h < 10) h = "0" + h;
    if (m < 10) m = "0" + m;
    if (s < 10) s = "0" + s;

    let horaFormatada = h + ":" + m + ":" + s;

    document.getElementById("hour").innerText = horaFormatada;
}
setInterval(getHour, 1000);

function getDate() {
    let data = new Date();
    let dia = data.getDate();
    let mes = data.getMonth() + 1;
    let ano = data.getFullYear();

    if (dia < 10) dia = "0" + dia;
    if (mes < 10) mes = "0" + mes;

    let dataFormatada = dia + "/" + mes + "/" + ano;

    document.getElementById("date").innerText = dataFormatada;
}
