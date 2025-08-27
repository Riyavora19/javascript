const arra = []

function mapping(){
    let num = document.getElementById("v1").value;
    arra.push(num);
    document.getElementById("triple").innerHTML = "Values are =" + arra;

    let newnum = arra.map((nextvalue) => nextvalue * 2);
    document.getElementById("double").innerHTML = "double values are =" + newnum;
}