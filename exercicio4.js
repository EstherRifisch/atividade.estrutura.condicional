let SistemaSemafaro = 'Vermelho'
switch (SistemaSemafaro) {
    case 'vermelho':
    case 'amarelo':
    console.log ("Parar o carro")
    break;
    case 'verde': 
     console.log("Acelerar")
    break;
default:
    console.log("Invalido")
}