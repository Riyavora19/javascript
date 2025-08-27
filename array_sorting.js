const array = [];

function sorting(){
    let num = document.getElementById("v1").value;
    array.push(num);
    document.getElementById("list").innerHTML ="numbers are = " + array;

    let ascending = array.sort(function(a,b){return a-b});
    document.getElementById("ascending").innerHTML = " ascending numbers are =" + ascending;
    let descending = array.sort(function(a,b){return b-a});
    document.getElementById("descending").innerHTML = " descending numbers are =" + descending;

}