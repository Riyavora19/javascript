function indtousd(){
    let india = document.getElementById("india").value;
    let  usa = india * 87;
    document.getElementById("usd").value = usa;
}

function usdtoind(){
    let usa = document.getElementById("usd").value;
    let india = usa / 87;
    document.getElementById("india").value = india;
}