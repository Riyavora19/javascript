const array0 = [3 ,2 ,7 , 10 , 6, 9 ,8];
const array1 = [10 , 14, 11, 12, 17, 15, 18];

function merging(){
    let mergedArray = array0.concat(array1);
    document.getElementById("result").innerHTML = "Merging Array are = " + mergedArray;

    let ascending = mergedArray.sort(function(a,b){return a-b});
    document.getElementById("ascending").innerHTML = " ascending numbers are =" + ascending;
    let descending = mergedArray.sort(function(a,b){return b-a});
    document.getElementById("descending").innerHTML = " descending numbers are =" + descending;
}