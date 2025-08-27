function palindrome(){
    let name = document.getElementById("v1").value;
    let reversed = name.split("").reverse().join("");
    if (name == reversed) {
        document.getElementById("result").innerHTML = "The word is a palindrome";
        } else {
            document.getElementById("result").innerHTML = "The word is not a palindrome";
            }

}
