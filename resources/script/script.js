var lista = document.getElementById("lista");
async function buscarSeries(){
    var respostas = await fetch("https://api.tvmaze.com/shows")
    var series = await respostas.json();

    for (var i=0; i<240; i++) {
        lista.innerHTML +=
        '<div class="card">' +
        '<img src="'+ series[i].image.medium +'">' +
        '<h3>'+ series [i].name + '</h3>' +
        '<p>' + series [i].premiered + '</p>' +
        series[i].summary +
        '</div>';
    }
}
buscarSeries();
