document.getElementById("message").textContent = "Welcome Developer";

const skill = document.getElementsByClassName("skill");

skill[1].textContent = "JavaScript";


const skills = document.getElementsByTagName("li");

skills[2].textContent = "JavaScript";

document.querySelector(".course").textContent = "React";


const statuses = document.querySelectorAll(".stock");

statuses.forEach((status => { status.textContent = "Sold Out" }));

document.getElementById("profile").innerHTML = "<h2>Full Stack Developer</h2> <p>Learning JavaScript</p>";


const noti = document.getElementById("notification");

noti.style.color = "green";
noti.style.backgroundColor = "lightgreen";
noti.style.fontSize = "24px";
noti.style.padding = "10px";
noti.style.borderRadius = "8px";



const mess = document.getElementById("warning");

mess.classList.add("error");


const upts = document.getElementById("account");

upts.classList.remove("error");

const them = document.getElementById("theme");

them.classList.toggle("dark");


/*
const veri = document.getElementById("user");

if (veri.classList.contains("verified")) {
    alert("Verified User");
}
else {
    alert("Unverified User");
}*/


const content = document.getElementById("productImage");

console.log(content.getAttribute("src"), "\n", content.getAttribute("alt"));


const link = document.getElementById("banner");

link.setAttribute("src", "new.jpg");
link.setAttribute("alt", "New banner");
link.setAttribute("width", "300");


const edit = document.getElementById("username");

edit.removeAttribute("readonly");


const salary = document.getElementById("salary");

console.log(salary.value);

let updated = Number(salary.value) + (Number(salary.value) * 10) / 100;
salary.value = updated;
console.log(salary.value)


const newel = document.createElement("h2");

newel.textContent = "Employee Dashboard";

console.log(newel);


/*
const container=document.getElementById("dashboard");

container.appendChild(newel);*/


document.getElementById("dashboard").appendChild(newel);


document.getElementById("item2").remove();


document.getElementById("connect").addEventListener("click", () => {
    document.getElementById("heading").textContent = "Online";
    document.getElementById("heading").style.color = "green";
});


const wel = document.getElementById("greeting").textContent;
document.getElementById("usernameInput").addEventListener("input", () => {
    const greet = wel + " " + document.getElementById("usernameInput").value;
    document.getElementById("greeting").textContent = greet;
});



document.getElementById("themeSelector").addEventListener("change", (e) => {
    document.body.style.backgroundColor = e.target.value;

});

document.getElementById("loginForm").addEventListener("submit", (e) => {
    e.preventDefault();
    document.getElementById("loginResult").textContent = document.getElementById("emailInput").value;
});



document.getElementById("feedbackForm").addEventListener("submit", (e) => {
    e.preventDefault();
    if (document.getElementById("feedbackInput").value.trim() === "") {

        document.getElementById("feedbackResult").textContent = "Feedback is required";

    }
    else {
        document.getElementById("feedbackInput").value = "";
        document.getElementById("feedbackResult").textContent = "Feedback submitted successfully";

    }
});



document.getElementById("taskInput").addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        document.getElementById("taskResult").textContent = document.getElementById("taskInput").value;
        document.getElementById("taskInput").value = "";
    }

});





document.getElementById("card").addEventListener("click", (e) => {
    e.currentTarget.style.backgroundColor = "lightgreen";

});



document.getElementById("productCard").addEventListener("click",(e)=>{
    console.log("Product selected")
});

document.getElementById("buyBtn").addEventListener("click",(e)=>{
    e.stopPropagation();
    console.log("Purchase initiated");
});


document.getElementById("subjects").addEventListener("click",(e)=>{
    if(e.target.tagName==="LI"){
        e.target.style.color="green";
    }

});

