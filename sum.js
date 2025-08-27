const array = [];

function sum(){
    let num = document.getElementById("v1").value;
    array.push(num);
    document.getElementById("list").innerHTML = "Values are =" + array;

    let sum = 0;
    for(let i=0; i<array.length; i++){
        sum += parseInt(array[i]);
        
    }
        document.getElementById("sum").innerHTML = "sum of =" + sum;

        let ave = sum/array.length;
        document.getElementById("ave").innerHTML = "average of =" + ave;
}