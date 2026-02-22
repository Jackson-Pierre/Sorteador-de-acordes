const velocidade = document.getElementById('velocidade');
const comecar = document.getElementById('start');
const acorde = document.querySelector('.acorde');

function iniciarSorteioDeAcodes(){
    const parar = document.getElementById('stop');
    let velocidadeFinal = velocidade.value*1000;
    let acordes = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];

    let sorteio = setInterval(() => {
        let acordeAtual = 0;
        acordeAtual = Math.floor(Math.random() * acordes.length)
        acorde.innerHTML = acordes[acordeAtual];
    }, velocidadeFinal);

    function pararSorteioDeAcodes(){
        clearInterval(sorteio);
    }

    parar.addEventListener("click", pararSorteioDeAcodes)
}

comecar.addEventListener("click", iniciarSorteioDeAcodes)