function primenumber(){
    let Number = document.getElementById("v1").value;
    let num = true;
    for(let i=2; i<Number; i++){
        if(Number % i == 0){
            num = false;
    }
}

if(num==true){
    document.getElementById("result").innerHTML = "it is a prime number";
} else{
    document.getElementById("result").innerHTML = "it is not a prime number";
}
}
