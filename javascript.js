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
setInterval(getDate, 1000);



let registros = JSON.parse(localStorage.getItem('epidemias') || '[]');

if (registros.length === 0) {
    registros = [
        { doenca: 'COVID', pais: 'Australia', data: '2024-01-01' },
        { doenca: 'COVID', pais: 'Australia', data: '2024-01-01' },
        { doenca: 'COVID', pais: 'Australia', data: '2024-01-01' },
        { doenca: 'COVID', pais: 'Australia', data: '2024-01-01' },
        { doenca: 'COVID', pais: 'Brasil',    data: '2024-01-01' },
        { doenca: 'COVID', pais: 'Brasil',    data: '2024-01-01' },
        { doenca: 'COVID', pais: 'Brasil',    data: '2024-01-01' },
    ];
    localStorage.setItem('epidemias', JSON.stringify(registros));
}

function contarCasos(doenca, pais = null) {
    return registros.reduce((soma, r) => {
        if (r.doenca === doenca && (!pais || r.pais === pais)) return soma + 1;
        return soma;
    }, 0);
}
const paises = ['Australia', 'Brasil', 'China', 'EUA', 'Russia'];

const ctx = document.getElementById('grafico').getContext('2d');

document.getElementById('grafico').width = 800;
document.getElementById('grafico').height = 600;

new Chart(ctx, {
    type: 'bar',
    data: {
        labels: paises,
        datasets: [
            { label: 'COVID', data: paises.map(p => contarCasos('COVID', p)), backgroundColor: '#4caf50', borderColor: '#2e7d32', borderWidth: 1 },
            { label: 'MPOX',  data: paises.map(p => contarCasos('MPOX',  p)), backgroundColor: '#9c27b0', borderColor: '#6a0080', borderWidth: 1 },
            { label: 'EBOLA', data: paises.map(p => contarCasos('EBOLA', p)), backgroundColor: '#e53935', borderColor: '#b71c1c', borderWidth: 1 },
        ]
    },
options: {
    responsive: false,
    indexAxis: 'y',
    plugins: {
        legend: {
            position: 'right',
            labels: { color: 'gray', font: { family: 'monospace', size: 12 }, boxWidth: 20, padding: 15     }
        }
    },
    scales: {
        x: {
            min: 0,
            max: 6,
            ticks: { stepSize: 2 },
        },
        y: {
            grid: { display: false },
            title: { display: true, text: 'Pais' }
        }
    }
}
});
