display=document.getElementById('sam');
meke=document.querySelectorAll(".mok");
espace=document.getElementById("space");
efface=document.getElementById('eff');
display.style.fontSize="28px";
meke.forEach(button =>{
    button.addEventListener("click",()=>{
        display.value+=button.textContent;
    })
})
espace.addEventListener("click",()=>{
    display.value+=" ";
})
efface.addEventListener("click",()=>{
    display.value=display.value.slice(0,-1);
})
