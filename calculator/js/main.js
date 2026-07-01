let number_display = '0';
let number_string = '0'; //Número texto
let number_string2 = '0';
let number = '0'; //Número botão
let number2 = '0';
let number_real = 0; //Número valor

let sum_result;

let sum_active = false;
let sub_active = false;
let multi_active = false;
let divi_active = false;

var stop_function = false;
var stop_sum = false;
var stop_sub = false;
var stop_multi = false;
var stop_divi = false;

function numberFunc(){
    stringLimit();

    if(stop_function) return;

    algorithm();

    console.log(sum_active);

    document.getElementById('value').innerHTML = number_display;
    console.log(number_display)

    console.log(number_string);
    console.log(number_real);
}

function number_1(){
    number = '1';
    numberFunc();
}
function number_2(){
    number = '2';
    
    numberFunc();
}
function number_3(){
    number = '3';
    
    numberFunc();
}
function number_4(){
    number = '4';
    
    numberFunc();
}
function number_5(){
    number = '5';
    
    numberFunc();
}
function number_6(){
    number = '6';
    
    numberFunc();
}
function number_7(){
    number = '7';
    
    numberFunc();
}
function number_8(){
    number = '8';
    
    numberFunc();
}
function number_9(){
    number = '9';
    
    numberFunc();
}
function number_0(){
    number = '0';
    
    numberFunc();
}

function stringLimit(){
    if(number_string.length >= 16){
        stop_function = true;
    }
    else{
        stop_function = false;
    }

    if(number_string2.length >= 16){
        stop_function = true;
    }
    else{
        stop_function = false;
    }

    if(number_display.length >= 16){
        stop_function = true;
    }
    else{
        stop_function = false;
    }
}

function dot(){
    console.log(sum_active);
    console.log(sub_active);
    console.log(multi_active);
    console.log(divi_active);
    
    console.log("display: " + number_display);
    console.log("num str1: " + number_string);
    console.log("num str2: " + number_string2);
    console.log("num real: " + number_real);

    if(sum_active || sub_active || multi_active || divi_active){
        
        if(number_string2.includes(".")){
            return;
        }
        else{
            number_string2 = number_string2 + '.';

            number_display += '.';

            document.getElementById('value').innerHTML = number_display; 

            console.log(number_string2)
        }
    
    }
    else{

        if(number_display.includes(".")){
            return;
        }
        else{

            number_display = number_string += '.';

            document.getElementById('value').innerHTML = number_display;
        }
    
    }   

    console.log("num str1: " + number_string);
    console.log("num str2: " + number_string2);
    console.log("num real: " + number_real);
    console.log("display: " + number_display);
}

function reset_c(){
    number_string = '0';
    number_string2 = '0';
    number = '0';
    number_real = 0;
    number_display = '0';

    sum_active = false;
    sub_active = false;

    number_real = Number(number_string);
    document.getElementById('value').innerHTML = number_string;

    console.log(number_string);
    console.log(number_real);
}

function Sum(){
    if(stop_sum) return;

    number = '0';
    sum_active = true;
    sub_active = false;
    multi_active = false;
    divi_active = false;

    numberFunc();

}

function Sub(){
    if(stop_sub) return;

    number = '0';
    sub_active = true;
    sum_active = false;
    multi_active = false;
    divi_active = false;

    numberFunc();
}

function Multi(){
    if(stop_multi) return;

    number = '0';
    sub_active = false;
    sum_active = false;
    multi_active = true;
    divi_active = false;

    numberFunc();    
}

function Div(){
    if(stop_divi) return;

    number = '0';
    sub_active = false;
    sum_active = false;
    multi_active = false;
    divi_active = true;

    numberFunc();
}

function Result(){
    if(number_real == 'Infinity'){
        number_real = 0;
    }

    number_string2 = '0';
    number_string = number_real;

    number_display = number_string.toString();
    console.log(number_real)

    stop_sum = false;
    stop_sub = false;
    stop_multi = false;
    stop_divi = false; 
    sum_active = false;
    sub_active = false;
    multi_active = false;
    divi_active = false;

    document.getElementById('value').innerHTML = number_display;
}

function algorithm(){

    if(sum_active == true){
        if(number_string2 == '0'){
            number_string2 = number; 
            number_display = number_string + ' + ' + number_string2;

            number_real = Number(number_string) + Number(number_string2);

            console.log(number_real);
        }
        else{
            number_string2 = number_string2 + number;
            number_display = number_string + ' + ' + number_string2;

            number_real = Number(number_string) + Number(number_string2);
            
        }

        stop_sum = true;
        stop_sub = true;
        stop_multi = true;
        stop_divi = true;
    }
    else if(sub_active == true){
        if(number_string2 == '0'){
            number_string2 = number; 
            number_display = number_string + ' - ' + number_string2;

            number_real = Number(number_string) - Number(number_string2);

            console.log(number_real);
        }
        else{
            number_string2 = number_string2 + number;
            number_display = number_string + ' - ' + number_string2;

            number_real = Number(number_string) - Number(number_string2);
            
        }

        stop_sum = true;
        stop_sub = true;
        stop_multi = true;
        stop_divi = true;
    }
    else if(multi_active == true){
        if(number_string2 == '0'){
            number_string2 = number; 
            number_display = number_string + ' × ' + number_string2;

            number_real = Number(number_string) * Number(number_string2);

            console.log(number_real);
        }
        else{
            number_string2 = number_string2 + number;
            number_display = number_string + ' × ' + number_string2;

            number_real = Number(number_string) * Number(number_string2);
            
        }

        stop_sum = true;
        stop_sub = true;
        stop_multi = true;
        stop_divi = true;
    }
    else if(divi_active == true){
        if(number_string2 == '0'){
            number_string2 = number; 
            number_display = number_string + ' ÷ ' + number_string2;

            number_real = Number(number_string) / Number(number_string2);

            console.log(number_real);
        }
        else{
            number_string2 = number_string2 + number;
            number_display = number_string + ' ÷ ' + number_string2;

            number_real = Number(number_string) / Number(number_string2);
            
        }

        stop_sum = true;
        stop_sub = true;
        stop_multi = true;
        stop_divi = true;
    }
    else{
        if(number_string == '0'){
            number_string = number;
            number_display = number_string;
            number_real = Number(number_string);
        }
        else{
            number_string = number_string + number;
            number_display = number_string;
            number_real = Number(number_string);
        }

        stop_sum = false;
        stop_sub = false;
        stop_multi = false;
        stop_divi = false;
    }
}