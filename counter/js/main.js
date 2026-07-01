var number = 0;

function decrease(){
    if(number == 0){
        return 0;
    }
    else{
        number--;
    }

    document.getElementById('number').innerHTML = number;
}

function reset(){
    number = 0;

    document.getElementById('number').innerHTML = number;
}

function increase(){
    number++

    console.log(number)

    document.getElementById('number').innerHTML = number;
}


