 const key = "4d640c0313be88d14dff7f2be98225f4"


function colocarDadosNaTela(dados) {
    console.log(dados)
    document.querySelector(".cidade").innerHTML = "Tempo em " + dados.name
    document.querySelector(".temp") .innerHTML = Math.floor(dados.main.temp) + "°C"
    document.querySelector(".texto-prev") .innerHTML = dados.weather [0].description
    document.querySelector(".umidade").innerHTML = dados.main.humidity + "%"
    document.querySelector(".img-prev").src = `https://openweathermap.org/img/wn/${dados.weather [0].icon}.png`
}



 async function BuscarCidade (cidade) {
    const dados = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${cidade}&appid=${key}&lang=pt_br&units=metric`).then(resposta => resposta.json())
    

    colocarDadosNaTela(dados)
}




 function CliqueinoBotao () {
    const cidade = document.querySelector(".input-cidade").value

    BuscarCidade(cidade)
 }