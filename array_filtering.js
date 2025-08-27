// const array=[];

// function even(){
//     let num = document.getElementById("v1").value;
//     array.push(num);
//     document.getElementById("list").innerHTML = "numbers are =" + JSON.stringify(array);

//     let even = array.filter((x) => x % 2 == 0);
//     document.getElementById("even").innerHTML = "even numbers are= " + JSON.stringify(even);
//     let odd = array.filter((x) => x % 2 !== 0);
//     document.getElementById("odd").innerHTML = "odd numbers are= " + JSON.stringify(odd);


// }

const array=[];
const eve = [];
const odd = [];

function even(){
    let num = document.getElementById("v1").value;
    array.push(num);
    document.getElementById("list").innerHTML = "numbers are =" + JSON.stringify(array);
  
    if(num % 2 == 0){
        eve.push(num);
    }else{
        odd.push(num);
    }

    document.getElementById("even").innerHTML = "even numbers are= " + JSON.stringify(eve);

    document.getElementById("odd").innerHTML = "odd numbers are= " + JSON.stringify(odd);


}