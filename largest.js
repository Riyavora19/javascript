const array = []

function largest(){
    let num = document.getElementById("v1").value ;
    array.push(num);
    document.getElementById("list").innerHTML="number =" + array;

    let ascending = array.sort(function(a,b){return a-b});
    document.getElementById("ascending").innerHTML="list of ascending =" + ascending;

    let small=ascending[0];
    document.getElementById("small").innerHTML="smallest number =" + small;
    let large=ascending[ascending.length-1];
    document.getElementById("large").innerHTML="largest number =" + large;
}