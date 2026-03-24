const container= document.querySelector("#container");
container.setAttribute ("style", " width: 500px; height: 500px; display: flex; flex-wrap: wrap;");


const buttontop= document.createElement("button");
const body= document.querySelector("body");
buttontop.setAttribute("style", "margin-top: 20px; padding: 10px; font-size: 16px; background-color: #4CAF50; color: white; border: none; border-radius: 5px; cursor: pointer;");
buttontop.textContent="Add new Grid";
body.insertBefore(buttontop, container);

function createGrid(n){

for(let i=0; i<n*n; i++){
     
  let size= 500/n;
const div= document.createElement("div");

div.setAttribute("style", `width: ${size}px; height: ${size}px; box-sizing: border-box; border: 1px solid #ccc;`);
  
div.addEventListener("mouseover", function(){
    div.style.backgroundColor="rgb(" + Math.floor(Math.random() * 256) + "," + Math.floor(Math.random() * 256) + "," + Math.floor(Math.random() * 256) + ")";
    div.style.opacity=Math.floor(Math.random() * 0.5) + 0.5;
   
});
container.appendChild(div);
}}


const div2= document.createElement("div");
body.insertBefore(div2, container);
div2.setAttribute("style", "margin-top: 20px; font-size: 16px; color: #333;");
createGrid(16);
div2.textContent="16 x 16";

buttontop.addEventListener("click",function(){
    container.innerHTML = "";
    let newNumber= prompt("Enter the number of squares per side for the new grid (max 100):");
    newNumber= parseInt(newNumber);
    if (isNaN(newNumber) || newNumber < 1 || newNumber > 100) {
        alert("Please enter a valid number between 1 and 100.");
        return;
    }
    createGrid(newNumber);

div2.textContent=newNumber + " x " + newNumber ;
});

