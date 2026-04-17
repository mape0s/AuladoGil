function getHour() {
let hora = new Date();
let h = hora.getHours();
let m = hora.getMinutes();
let s = hora.getSeconds();
console.log(`${h}:${m}:${s}`);
}
getHour();
document.getElementById('horaDisplay').innerText = horaFormatada;