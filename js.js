   const  containar = document.getElementById("container");
 const  displayArea = document.getElementById("displayArea");
 containar.addEventListener("click" ,  (e) => {
    if (e.target.nodeName === "BUTTON" ) {
        switch (e.target.textContent) {
             case "C":   
            clear(); 
            break; 
            case "DEL":  
            deleteOneValue();
            break;
            case "=": 
            evaluate();
            break;
            default:
                addTodisplayArea(e.target.textContent);
        } 
    }
 } )
 function clear( ) {
  displayArea.textContent = "";
 }
 function   addTodisplayArea(value) {
  displayArea.textContent =  displayArea.textContent + value; 
 }
 function  deleteOneValue( ) {
     displayArea.textContent =  displayArea.textContent.slice(0, -1) ; 
 }
 function   evaluate( ) {
  try { displayArea.textContent = eval(displayArea.textContent); }
  catch { displayArea.textContent ="ERROR"}
 }