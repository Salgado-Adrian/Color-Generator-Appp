
const mode = document.getElementById("drop-color");
const btnClick = document.getElementById("btn-generate");
const colorPicker = document.getElementById("colorPicker");
let colorVal = "";
console.log(colorVal)
console.log(mode.value)
let modeVal = ""
const boxes =[
  document.getElementById("box1"),
  document.getElementById("box2"),
  document.getElementById("box3"),
  document.getElementById("box4"),
  document.getElementById("box5"),
]
const txtHex =[
  document.getElementById("txt1"),
  document.getElementById("txt2"),
  document.getElementById("txt3"),
  document.getElementById("txt4"),
  document.getElementById("txt5"),
]

  btnClick.addEventListener("click", function(){
    colorVal = colorPicker.value.replace("#", "");
    modeVal = mode.value;
    fetch(`https://www.thecolorapi.com/scheme?hex=${colorVal}&mode=${mode.value}&count=5`)
      .then(res => res.json())
      .then(data => {
        for(let i=0; i<boxes.length; i++){
          boxes[i].style.background = data.colors[i].hex.value;
          console.log(data.colors[i].value);
          txtHex[i].innerText = data.colors[i].hex.value;
        }
        console.log(data);
      })
  })




