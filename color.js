let btn = document.querySelector("button");

btn.addEventListener("click",function(){
    let h1 = document.querySelector("h1");
    let genColor = getRandomColor();
    h1.innerText = genColor;
    let div = document.querySelector("div");
    div.style.backgroundColor = genColor;

    console.log("color updated");
});

function getRandomColor(){
        let red = Math.floor(Math.random()*255);
        let green = Math.floor(Math.random()*255);
        let blue = Math.floor(Math.random()*255);
        let color = `rgb(${red},${green},${blue})`;
        return color;

}