function getHour() {
    let hora = new Date();
    let h = hora.getHours();
    let m = hora.getMinutes();
    let s = hora.getSeconds();

    if (h < 10) h = "0" + h;
    if (m < 10) m = "0" + m;
    if (s < 10) s = "0" + s;

    document.getElementById("hour").innerText = h + ":" + m + ":" + s;
}
setInterval(getHour, 1000);

function getDate() {
    let data = new Date();
    let dia = data.getDate();
    let mes = data.getMonth() + 1;
    let ano = data.getFullYear();

    if (dia < 10) dia = "0" + dia;
    if (mes < 10) mes = "0" + mes;

    document.getElementById("date").innerText = dia + "/" + mes + "/" + ano;
}
setInterval(getDate, 1000);


let registros = JSON.parse(localStorage.getItem('epidemias') || '[]');

if (registros.length === 0) {
    registros = [
        { doenca: 'COVID', pais: 'Australia', data: '2024-01-01' },
        { doenca: 'COVID', pais: 'Australia', data: '2024-01-01' },
        { doenca: 'COVID', pais: 'Australia', data: '2024-01-01' },
        { doenca: 'MPOX',  pais: 'Australia', data: '2024-01-01' },
        { doenca: 'COVID', pais: 'Brasil',    data: '2024-01-01' },
        { doenca: 'MPOX',  pais: 'Brasil',    data: '2024-01-01' },
        { doenca: 'MPOX',  pais: 'Brasil',    data: '2024-01-01' },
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

const chartInstance = new Chart(ctx, {
    type: 'bar',
    data: {
        labels: paises,
        datasets: [
            { label: 'COVID', data: paises.map(p => contarCasos('COVID', p)), backgroundColor: '#4caf50', borderColor: '#2e7d32', borderWidth: 1 },
            { label: 'MPOX',  data: paises.map(p => contarCasos('MPOX',  p)), backgroundColor: '#fa0808', borderColor: '#f70c0c', borderWidth: 1 },
            { label: 'EBOLA', data: paises.map(p => contarCasos('EBOLA', p)), backgroundColor: '#a000eb', borderColor: '#eb1498', borderWidth: 1 },
        ]
    },
    options: {
        responsive: false,
        indexAxis: 'y',
        plugins: {
            legend: {
                position: 'right',
                labels: { color: 'gray', font: { family: 'monospace', size: 12 }, boxWidth: 20, padding: 15 }
            }
        },
        scales: {
            x: { min: 0, ticks: { stepSize: 2 } },
            y: { grid: { display: false }, title: { display: true, text: 'Pais' } }
        }
    }
});

document.getElementById("btnCovid").onclick = () => {
    document.getElementById("menuCovid").classList.add("abrirD");
};

document.getElementById("fecharCovid").onclick = () => {
    document.getElementById("menuCovid").classList.remove("abrirD");
};

document.getElementById("btnRegistrarCovid").onclick = () => {
    const pais = document.querySelector("#menuCovid select").value;

    registros.push({ doenca: 'COVID', pais: pais, data: new Date().toISOString().split('T')[0] });
    localStorage.setItem('epidemias', JSON.stringify(registros));

    chartInstance.data.datasets[0].data = paises.map(p => contarCasos('COVID', p));
    chartInstance.update();
};

google.charts.load('current', { 'packages': ['geochart'] });
google.charts.setOnLoadCallback(drawRegionsMap);

function drawRegionsMap() {
    var data = google.visualization.arrayToDataTable([
        ['Country',       'Casos COVID'],
        ['Brazil',        contarCasos('COVID', 'Brasil')],
        ['Australia',     contarCasos('COVID', 'Australia')],
        ['China',         contarCasos('COVID', 'China')],
        ['United States', contarCasos('COVID', 'EUA')],
        ['Russia',        contarCasos('COVID', 'Russia')],
    ]);

    var chart = new google.visualization.GeoChart(document.getElementById('graficoCovid'));
    chart.draw(data, {});
}



document.getElementById("btnMpox").onclick = () => {
    document.getElementById("menuMpox").classList.add("abrirE");
};

document.getElementById("fecharMpox").onclick = () => {
    document.getElementById("menuMpox").classList.remove("abrirE");
};

document.getElementById("btnRegistrarMpox").onclick = () => {
    const pais = document.querySelector("#menuMpox select").value;

    registros.push({ doenca: 'MPOX', pais: pais, data: new Date().toISOString().split('T')[0] });
    localStorage.setItem('epidemias', JSON.stringify(registros));

    chartInstance.data.datasets[1].data = paises.map(p => contarCasos('MPOX', p));
    chartInstance.update();
};

google.charts.load('current', { 'packages': ['geochart'] });
google.charts.setOnLoadCallback(drawRegionsMapMpox);

function drawRegionsMapMpox() {
    var data = google.visualization.arrayToDataTable([
        ['Country',       'Casos MPOX'],
        ['Brazil',        contarCasos('MPOX', 'Brasil')],
        ['Australia',     contarCasos('MPOX', 'Australia')],
        ['China',         contarCasos('MPOX', 'China')],
        ['United States', contarCasos('MPOX', 'EUA')],
        ['Russia',        contarCasos('MPOX', 'Russia')],
    ]);

    var chart = new google.visualization.GeoChart(document.getElementById('graficoMpox'));
    chart.draw(data, {
    colorAxis: { colors: ['#f8bbd0', '#b71c1c'] }
});




}




document.getElementById("Ebola").onclick = () => {
    document.getElementById("menuEbola").classList.add("abrirCima");

    document.getElementById("totalEbola").innerText = contarCasos('EBOLA');
    atualizarTabelaEbola();
    drawPizzaEbola();
};

document.getElementById("fecharEbola").onclick = () => {
    document.getElementById("menuEbola").classList.remove("abrirCima");
};

document.getElementById("btnRegistrarEbola").onclick = () => {
    const pais = document.getElementById("selectEbola").value;

    registros.push({
        doenca: 'EBOLA',
        pais: pais,
        data: new Date().toISOString().split('T')[0]
    });

    localStorage.setItem('epidemias', JSON.stringify(registros));

    document.getElementById("totalEbola").innerText = contarCasos('EBOLA');

    chartInstance.data.datasets[2].data = paises.map(p => contarCasos('EBOLA', p));
    chartInstance.update();
a
    atualizarTabelaEbola();
    drawPizzaEbola();
};

function atualizarTabelaEbola() {
    const tbody = document.getElementById("tabelaEbola");
    tbody.innerHTML = '';

    paises.forEach(pais => {
        const casos = contarCasos('EBOLA', pais);

        const tr = document.createElement('tr');
        tr.innerHTML = "<td>" + pais + "</td><td>" + casos + "</td>";

        tbody.appendChild(tr);
    });
}
function drawPizzaEbola() {
    var data = google.visualization.arrayToDataTable([
        ['País', 'Casos'],
        ['Australia', contarCasos('EBOLA', 'Australia')],
        ['Brasil',    contarCasos('EBOLA', 'Brasil')],
        ['China',     contarCasos('EBOLA', 'China')],
        ['EUA',       contarCasos('EBOLA', 'EUA')],
        ['Russia',    contarCasos('EBOLA', 'Russia')],
    ]);

    var options = {
        title: 'Distribuição dos Casos',
        colors: ['#e53935', '#b71c1c', '#ef5350', '#c62828', '#ffcdd2'],
        backgroundColor: 'transparent',
        legend: { textStyle: { color: 'white' } },
        titleTextStyle: { color: 'white' }
    };

    var chart = new google.visualization.PieChart(
        document.getElementById('graficoPizzaEbola')
    );

    chart.draw(data, options);
}