document.addEventListener("DOMContentLoaded",function(){
  
    
const Colors = ["blue", "red", "black", "yellow", "purple"]
let colorindex = 0

setInterval(function(){
    document.body.style.setProperty("background-color", Colors[colorindex], "important")
    colorindex = (colorindex + 1) % Colors.length
},3000) 

setInterval(function(){
    showPopUp("Don't Mind Me")
},5000)
  function showPopUp(message){
    let popup = document.createElement("div")
    popup.textContent = message
    popup.style.backgroundColor = "white"
    popup.style.opacity = "0"
    popup.style.padding = "15px"
    popup.style.borderRadius = "10px"
    popup.style.zIndex = "999"
    popup.style.transition = "opacity 0.5s ease"
    popup.style.color = "black"
    popup.style.position = "fixed";
    popup.style.top = "50%";
    popup.style.left = "50%";
    popup.style.transform = "translate(-50%, -50%)";

    document.body.appendChild(popup)

    setTimeout(() => popup.style.opacity = "1", 10)

    setTimeout(()=> {
        popup.style.opacity = "0";
            setTimeout(() => popup.remove(), 500);
    },3000)

  }
})