// =========================
// SIGNUP
// =========================

let signupForm = document.getElementById("signupForm");

if (signupForm) {

    signupForm.addEventListener("submit", function(event) {

        event.preventDefault();

        let name = document.getElementById("name").value;
        let email = document.getElementById("email").value;
        let password = document.getElementById("password").value;

        let pattern =
        /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[@#$&!?]).{8,}$/;

        if (name === "") {

            alert("Name cannot be empty");

            return;
        }

        if (!email.includes("@")) {

            alert("Enter valid email");

            return;
        }

        if (!pattern.test(password)) {

            alert(
                "Password must contain:\n" +
                "- 1 uppercase\n" +
                "- 1 lowercase\n" +
                "- 1 number\n" +
                "- 1 special character\n" +
                "- minimum 8 characters"
            );

            return;
        }

        let user = {

            name: name,
            email: email,
            password: password
        };

        localStorage.setItem(
            "user",
            JSON.stringify(user)
        );

        alert("Signed Up Successfully ✅");

        signupForm.reset();

        window.location.href = "login.html";
    });
}



// =========================
// LOGIN
// =========================

let loginForm =
document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", function(event) {

        event.preventDefault();

        let email =
        document.getElementById("loginEmail").value;

        let password =
        document.getElementById("loginPassword").value;

        let user =
        JSON.parse(localStorage.getItem("user"));

        if (
            user &&
            email === user.email &&
            password === user.password
        ) {

            alert("Login Successful 🎉");

            localStorage.setItem(
                "isLoggedIn",
                "true"
            );

            window.location.href = "index.html";

        } else {

            alert("Invalid Email or Password ❌");
        }
    });
}



// =========================
// HOME PAGE WELCOME MESSAGE
// =========================

let heading =
document.getElementById("welcomeMessage");

if (heading) {

    let user =
    JSON.parse(localStorage.getItem("user"));

    let isLoggedIn =
    localStorage.getItem("isLoggedIn");

    if (user && isLoggedIn === "true") {

        heading.innerHTML =
        "Welcome " + user.name + " 👋";

    } else {

        heading.innerHTML =
        "Welcome Students 👋";
    }
}



// =========================
// TASK PAGE PROTECTION
// =========================

if (window.location.pathname.endsWith("task.html")) {

    let loginstatus =
    localStorage.getItem("isLoggedIn");

    if (loginstatus !== "true") {

        alert("Please log in first");

        window.location.href = "login.html";
    }
}



// =========================
// LOGOUT
// =========================

let logoutButton =
document.getElementById("logoutbtn");

if (logoutButton) {

    logoutButton.addEventListener("click", function () {

        // REMOVE ONLY LOGIN STATUS

        localStorage.removeItem("isLoggedIn");

        alert("Logged Out Successfully!");

        window.location.href = "login.html";
    });
}



// =========================
// NAVBAR SHOW / HIDE
// =========================

let signuplink =
document.getElementById("signuplink");

let loginLink =
document.getElementById("loginlink");

let logoutbtn =
document.getElementById("logoutbtn");

let loginStatus =
localStorage.getItem("isLoggedIn");

if (loginStatus === "true") {

    // Hide Signup
    if (signuplink) {

        signuplink.style.display = "none";
    }

    // Hide Login
    if (loginLink) {

        loginLink.style.display = "none";
    }

    // Show Logout
    if (logoutbtn) {

        logoutbtn.style.display = "inline-block";
    }

} else {

    // Hide Logout
    if (logoutbtn) {

        logoutbtn.style.display = "none";
    }

    // Show Signup
    if (signuplink) {

        signuplink.style.display = "inline-block";
    }

    // Show Login
    if (loginLink) {

        loginLink.style.display = "inline-block";
    }
}



// =========================
// ADD TASK
// =========================

let addButton =
document.getElementById("addTaskBtn");

if(addButton){

    addButton.addEventListener("click", function(){

        let task =
        document.getElementById("taskInput").value;

        if(task === ""){

            alert("Enter the Task First");

            return;
        }

        let taskArray =
        JSON.parse(localStorage.getItem("tasks")) || [];

        taskArray.push(task);

        localStorage.setItem(
            "tasks",
            JSON.stringify(taskArray)
        );

        document.getElementById("taskInput").value = "";

        showTask();
    });
}



// =========================
// SHOW TASKS
// =========================

function showTask(){

    let taskList =
    document.getElementById("taskList");

    if (!taskList){

        return;
    }

    taskList.innerHTML = "";

    let taskArray =
    JSON.parse(localStorage.getItem("tasks")) || [];

    for(let i = 0; i < taskArray.length; i++){

        taskList.innerHTML += `

        <tr>

            <td>${taskArray[i]}</td>

            <td>

                <button onclick="deleteTask(${i})">

                    Delete

                </button>

            </td>

        </tr>

        `;
    }
}



// =========================
// DELETE TASK
// =========================

function deleteTask(index){

    let taskArray =
    JSON.parse(localStorage.getItem("tasks")) || [];

    taskArray.splice(index, 1);

    localStorage.setItem(
        "tasks",
        JSON.stringify(taskArray)
    );

    showTask();
}



// =========================
// LIGHT / DARK MODE
// =========================

let themeToggle =
document.getElementById("themeToggle");

if(themeToggle){

    themeToggle.addEventListener("click", function(){

        document.body.classList.toggle("light-mode");

        if(document.body.classList.contains("light-mode")){

            themeToggle.innerHTML = "🌙";

        }else{

            themeToggle.innerHTML = "🌞";
        }
    });
}



// =========================
// LOAD TASKS ON PAGE LOAD
// =========================

showTask();