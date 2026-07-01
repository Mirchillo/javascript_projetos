var hex = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 'A', 'B', 'C', 'D', 'E', 'F']

function changeColor() {

    let randoms = [ Math.floor(Math.random() * hex.length),
                    Math.floor(Math.random() * hex.length),
                    Math.floor(Math.random() * hex.length),
                    Math.floor(Math.random() * hex.length),
                    Math.floor(Math.random() * hex.length),
                    Math.floor(Math.random() * hex.length)];

    let color = "#" + hex[randoms[0]]
                    + hex[randoms[1]]
                    + hex[randoms[2]]
                    + hex[randoms[3]]
                    + hex[randoms[4]]
                    + hex[randoms[5]];

    document.body.style.backgroundColor = color;
}
