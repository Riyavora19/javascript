const array=[]
function sorting(){
    let num = document.getElementById("v1").value;
    array.push(num);
    document.getElementById("list").innerHTML="number = " + array;

    let ascending = array.sort(function(a,b){return a-b});
    document.getElementById("ascending").innerHTML= "List of ascending =" + ascending;
    let descending = array.sort(function(a,b){return b-a});
    document.getElementById("descending").innerHTML= "List of descending =" + descending;
}