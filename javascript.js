const main = document.querySelector("#container");




let defRows = 16
let defColumns = 16

function createDivs(rows,columns){
    main.innerText ='';
     let size = 900/columns; //i used a bit of ai for this
for(let i=0;i < rows;i++){
    for(let j=0;j < columns;j++){
        let side = document.createElement("div")
        side.classList.add("smol");
        side.style.width = `${size}px`;
        side.style.height = `${size}px`; 
        main.appendChild(side);
        side.addEventListener("mouseover", ()=>{
        side.style.backgroundColor = `rgb(${Math.floor(Math.random()*256)},${Math.floor(Math.random()*256)},${Math.floor(Math.random()*256)})`;
            })
    }

}

}

createDivs(defRows, defColumns);


function createGrid(){
    main.innerText =``;
    let grid = prompt("Enter the Grid Size(16-100)");
    grid = Number(grid);
    if(grid >= 16 && grid <= 100){
        createDivs(grid,grid);

    }

        else{
            createGrid();
        }
}


const reset = document.querySelector("#reset");

    reset.addEventListener('click', ()=>{
        createGrid();
    })






const erase = document.querySelector("#erase");  //Eraser Mode

    erase.addEventListener('click', eraseMode);


    function eraseMode(){
        const squares = document.querySelectorAll('.smol');

        squares.forEach(side =>{
          side.addEventListener('mouseover',()=>{
            side.style.backgroundColor = `white`;
        })
    })
}


 function colorMode(){
    const squares = document.querySelectorAll('.smol');

     squares.forEach(side =>{
          side.addEventListener('mouseover',()=>{
            side.style.backgroundColor = `rgb(${Math.floor(Math.random()*256)},${Math.floor(Math.random()*256)},${Math.floor(Math.random()*256)})` ;
        })
    })

 }

const colorFull = document.querySelector('#color');
    
colorFull.addEventListener('click', colorMode);