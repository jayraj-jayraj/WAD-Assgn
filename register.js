document.getElementById("registerForm").addEventListener("submit",function(e){

e.preventDefault();

let name=document.getElementById("name").value.trim();
let phone=document.getElementById("phone").value.trim();
let email=document.getElementById("email").value.trim();
let password=document.getElementById("password").value;
let confirmPassword=document.getElementById("confirmPassword").value;
let address=document.getElementById("address").value.trim();
let dob=document.getElementById("dob").value;
let terms=document.getElementById("terms").checked;

let genderElement=document.querySelector('input[name="gender"]:checked');
let gender=genderElement?genderElement.value:"";

let valid=true;

document.querySelectorAll("span").forEach(e=>e.innerText="");

if(name.length<3){
document.getElementById("nameError").innerText="Enter valid name";
valid=false;
}

if(!/^[0-9]{10}$/.test(phone)){
document.getElementById("phoneError").innerText="Enter 10 digit phone";
valid=false;
}

if(!/^[^ ]+@[^ ]+\.[a-z]{2,3}$/.test(email)){
document.getElementById("emailError").innerText="Invalid email";
valid=false;
}

if(password.length<6){
document.getElementById("passwordError").innerText="Min 6 characters";
valid=false;
}

if(password!==confirmPassword){
document.getElementById("confirmError").innerText="Passwords do not match";
valid=false;
}

if(address.length<5){
document.getElementById("addressError").innerText="Enter address";
valid=false;
}

if(gender===""){
document.getElementById("genderError").innerText="Select gender";
valid=false;
}

if(dob===""){
document.getElementById("dobError").innerText="Select DOB";
valid=false;
}

if(!terms){
document.getElementById("termsError").innerText="Accept terms";
valid=false;
}

if(valid){

let user={
name,
phone,
email,
address,
gender,
dob
};

localStorage.setItem("user",JSON.stringify(user));

window.location.href="success.html";

}

});
