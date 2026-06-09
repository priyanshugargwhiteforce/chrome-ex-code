let resume_div = document.createElement("div");
let status_div = document.createElement("div");

// document.body.innerHTML += `<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">`;

resume_div.className = "resume-extension";
status_div.className = "resume-status";
document.body.appendChild(resume_div);

function injectInterceptorScript() {
  const script = document.createElement("script");
  script.src = chrome.runtime.getURL("interceptor.js");
  script.onload = function () {
    this.remove();
  };
  (document.head || document.documentElement).appendChild(script);
}

injectInterceptorScript();

async function handleLogin() {
  let loggedIn = await chrome.runtime.sendMessage({
    action: "loggedIn",
  });
  console.clear();
  if (loggedIn) {
    getCV();

    // showStatus();
  } else {
    resume_div.appendChild(status_div);
    document.body.appendChild(resume_div);
    resume_div.innerHTML = templates.login;
    let submitBtn = document.getElementById("resume-login-btn");
    let userName = document.getElementById("userName");
    let password = document.getElementById("password");

    submitBtn.onclick = async () => {
      submitBtn.innerHTML = `Logging In<i class="fa-solid fa-circle-notch fa-spin" style="margin-left: 7px"></i>`;
      let response = await chrome.runtime.sendMessage({
        action: "login",
        userName: userName.value,
        password: password.value,
      });
      console.log(response, {
        userName: userName.value,
        password: password.value,
      });
      if (response.status) {
        handleLogin();
        resume_div.innerHTML = "";
      } else {
        submitBtn.innerHTML = "Login Again";
      }
    };
  }
}
function openPopup() {
  status_div.innerHTML = templates.popup;
  status_div.className += " exists";

  let discardBtn = document.querySelector("#resume-discard");
  let updateBtn = document.querySelector("#resume-update");

  discardBtn.addEventListener("click", () => {
    document.querySelector(".resume-status").innerHTML = "";
    document.querySelector(".resume-status").classList.remove("exists");
  });
  updateBtn.addEventListener("click", () => {
    showStatus();
  });
}

function showStatus() {
  resume_div.innerHTML = templates.status("Sending...", "#272727", true);

  let sent = setInterval(() => {
    if (apiRes !== "") {
      clearInterval(sent);
      console?.log(apiRes.message);
      resume_div.innerHTML = templates.status(
        apiRes.message === "Candidate Inserted Successfully."
          ? "User Inserted"
          : apiRes.message,
        apiRes.status ? "green" : "red"
      );
      // if (apiRes.status === false) {
      // if (apiRes.message === "User Already Exists") {
      //   openPopup();
      // } else {
      // }
      // } else {
      //   resume_div.innerHTML = templates.status(apiRes.message, "green");
      // }
      
      apiRes = "";
    }
  }, 1050);
}
handleLogin();
