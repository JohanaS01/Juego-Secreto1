let numeroSecreto = 0;
let intentos =0;
let numerosSorteados = [];
let numeroMaximo = 10;
function asignarTextoElemento(elemento, texto) {
    let elementoHTML = document.querySelector (elemento); 
     elementoHTML.innerHTML = texto;
      return;
}

function verificarIntento(){
    let numeroUsuario = parseInt(document.getElementById ('valorUsuario').value);
    
   console.log (intentos);
    if (numeroUsuario === numeroSecreto)
         {asignarTextoElemento ('p', `Acertaste El Número En ${intentos} ${(intentos === 1) ? 'Vez' : 'Veces'}`);
    document.getElementById ('reiniciar').removeAttribute ('disabled');
    } else {
        if (numeroUsuario > numeroSecreto) {
            asignarTextoElemento ('p' , 'El Número Secreto Es Menor');
        } else {
                asignarTextoElemento ('p' , 'El Número Secreto Es Mayor');
            }
        limpiarCaja();
        intentos++;
    }
    return;
 }

 function limpiarCaja() {
    document.querySelector ('#valorUsuario').value = '';
    
    
 }
function condicionesIniciales() {
asignarTextoElemento ('h1', 'Juego Del Número Secreto');
asignarTextoElemento ('p', `Indica Un Número Del 1 Al ${numeroMaximo}`);
numeroSecreto = generarNumeroSecreto();
intentos = 1;

}
function generarNumeroSecreto() {
    let numeroGenerado = Math.floor(Math.random()*numeroMaximo)+1;

    console.log (numeroGenerado);
    console.log (numerosSorteados);
    if (numerosSorteados.length == numeroMaximo){
        asignarTextoElemento ('p' , 'Ya Se Sortearon Todos Los Números Posibles');

    } else {
    if (numerosSorteados.includes(numeroGenerado)) {

    return generarNumeroSecreto();
    } else { 
        numerosSorteados.push(numeroGenerado);
        return numeroGenerado;
    }
}   
} 

function reiniciarJuego(params) {
    //Limpiar la caja
    limpiarCaja();
    //Indicar Mensaje de intervalo de números
    condicionesIniciales ();
    document.querySelector ('#reiniciar').setAttribute('disabled', 'true');

    
}
condicionesIniciales();