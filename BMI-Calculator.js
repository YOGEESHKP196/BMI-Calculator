let outputw = document.getElementById("output-w");
let outputh = document.getElementById("output-h");

let inputw = document.getElementById("input-w");
let inputh = document.getElementById("input-h");

let rstBtn = document.getElementById("rstBtn");

let weight = 40;
let height = 40;
result();

inputw.addEventListener("mousedown",(event)=>{
    updatew(event);
    inputw.addEventListener("mousemove",updatew);
    })


inputh.addEventListener("mousedown",(event)=>{
    updateh(event);
    inputh.addEventListener("mousemove",
    updateh);
})

inputw.addEventListener("mouseup",()=>{
    inputw.removeEventListener("mousemove", updatew);
    })
inputh.addEventListener("mouseup",()=>{
    inputh.removeEventListener("mousemove", updateh);
    })

function updatew(event){
    let w = event.target.value;
    weight = w;
    outputw.innerText = `${w} kg`;
    result();
}
function updateh(event){
    let h = event.target.value;
    height = h;
    outputh.innerText = `${h} cm`;
    result();
}

function result(){
    let bmi = Math.floor(weight/((height/100)*(height/100)));
    rstBtn.innerText=`BMI : ${bmi}`;
}
