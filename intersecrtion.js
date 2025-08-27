const array0 = ["Apple","banana","grapes","chikoo","kiwi","watermelon"];
const array1 = ["grapes","berry","sweetmelon","Apple","pineapple","banana"];

function intersection(){
    let result = array0.filter((value)=> array1.includes(value));
    document.getElementById("result").innerHTML = "intersections value =" + result;
}

