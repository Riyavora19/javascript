function appendValue(val){
    document.getElementById("display").value += val ;
}

function clearDisplay(){
    document.getElementById("display").value = "" ;
}

function calculateResult(){
  let x =  document.getElementById("display").value;
  let y = eval(x)  
  document.getElementById("display").value = y;
}

