function diaDaSemana(){
    var dia = new Date().getDay();

    console.log(dia);
    
    
    switch (dia){
        case 0:  // 
            document.getElementById('teste').innerHTML = 'Hoje é Domingo'; // o que acontece
            break;
        case 1:
            document.getElementById('teste').innerHTML = 'Hoje é Segunda-feira'; // o que acontece
            break;
        case 2:
            document.getElementById('teste').innerHTML = 'Hoje é Terça-feira'; // o que acontece
            break;
        case 3:
            document.getElementById('teste').innerHTML = 'Hoje é Quarta-feira'; // o que acontece
            break;
        case 4:
            document.getElementById('teste').innerHTML = 'Hoje é Quinta-feira'; // o que acontece
            break;
        case 5:
            document.getElementById('teste').innerHTML = 'Hoje é Sexta-feira'; // o que acontece
            break;
        case 6:
            document.getElementById('teste').innerHTML = 'Hoje é Sabado'; // o que acontece
            break;

        default: // o que acontece 
            document.getElementById('teste').innerHTML = 'Nao sei que dia é...';
            break;










    }











}