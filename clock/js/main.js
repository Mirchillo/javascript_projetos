const zeroFill = n => {
    return ('0' + n).slice(-2);
}


const clock = setInterval(() => {
    const d = new Date();

    let hours = d.getHours();
    let minutes = d.getMinutes();
    let seconds = d.getSeconds();


    document.getElementById('clock').innerHTML = zeroFill(hours) + ":" + zeroFill(minutes) + ":" + zeroFill(seconds);
}, 1000);


