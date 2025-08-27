function addition(){
    let a =  parseInt(document.getElementById("v1").value);
    let b =  parseInt(document.getElementById("v2").value) ;
    let result = a+b;
    document.getElementById("res").innerHTML =  "Addition Of Two Numbers : - " + result ;
}

function sub(){
    let a =  parseInt(document.getElementById("v1").value);
    let b =  parseInt(document.getElementById("v2").value) ;
    let result = a-b ;
    document.getElementById("res").innerHTML =  "Subtraction Of Two Numbers : - " + result;
}

function Multiplication(){
    let a =  parseInt(document.getElementById("v1").value);
    let b =  parseInt(document.getElementById("v2").value) ;
    let result = a*b ;
    document.getElementById("res").innerHTML =  "Multiplication Of Two Numbers : - " + result
}

function Divison(){
    let a = parseInt(document.getElementById("v1").value);
    let b = parseInt(document.getElementById("v2").value);
    let result = a/b ;
    document.getElementById("res").innerHTML =  "Division Of Two Numbers : - " + result ;
}