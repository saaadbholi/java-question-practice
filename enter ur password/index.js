var pass = prompt("enter Ur password");
var correctPass = "anypas";
if (pass === "") {
    console.log("Please enter your password");
}
else if (pass === correctPass) {
    console.log("Correct!");
}
else {
    console.log("Incorrect password");
}

