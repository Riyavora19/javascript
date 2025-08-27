const arra = ["apple","banana","orange","banana","banana", "apple", "orange" , "grapes", "apple", "grapes" , "orange"];

function remove(){ 
let remove = [... new Set(arra)]
document.getElementById("newset").innerHTML = "After the remove Set are = " + remove;

 }