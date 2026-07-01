let key;

document.addEventListener('keydown', keys => {
    key = keys;

    console.log(key.key)
    switch(key.key){
        case 'e':
            document.getElementById('crash').currentTime = 0.1;
            document.getElementById('crash').play();
            break;
        case 'r':
            document.getElementById('ride').currentTime = 0.6;
            document.getElementById('ride').play();
            break;
    }

}) 
