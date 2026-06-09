let company = "";
let apiRes = "";
let lastData;
let withinSameProfile = false;
let sendingData = false;

async function sendToAPI(jsonData, resumeHTML) {
  if (sendingData) return;

  sendingData = true;

  jsonData["resumeHTML"] = resumeHTML;
  jsonData["domain"] = company;
  jsonData["highest_qualification"] =
    jsonData["educations"]?.[0]?.education_type;
  jsonData["highestQualification_year"] = jsonData[
    "educations"
  ]?.[0]?.education_date?.replace(/[^0-9]/g, "");
  if (jsonData["experiences"]?.[0]) {
    jsonData["current_company"] = jsonData["experiences"]?.[0].company_name;
    jsonData["current_designation"] = jsonData["experiences"]?.[0].designation;
  }

  console.log(jsonData);

  let res = await chrome.runtime.sendMessage({
    action: "sendToAPI",
    data: jsonData,
  });
  console.log(res);
  apiRes = res;
  sendingData = false;
}
function setAccordingToDomainsNaukri() {
  let domain = window.location.origin.split("://")[1].split(".")[0];
  if (domain === "hiring") {
    getHiringDetails();
  } else if (domain === "resdex") {
    getResdexDetails();
  }
}

function setAccordingToDomainsNaukri() {
  const path = window.location.pathname;
  if (path === "/v3/preview") {
    getResdexDetails();
    // getHiringDetails();
  } else if (path === "/v3/search") {
    const intervalId = setInterval(() => {
      const tuples = document.querySelectorAll(".tuple.on");

      if (tuples.length > 0) {
        setNaukriBtn();
        window.setNaukriBtn = setNaukriBtn;
        setNaukriBtn();

        console.log("naukri button is added successfully");
        clearInterval(intervalId);
      } else {
        console.log("Waiting for tuples to load...");
      }
    }, 1000);
  }
}

function setAccordingToDomainsJobhai() {
  const path = window.location.pathname;
  if (path === "/hire/database-product") {
    JobHaiBtn2();
  } else if (path === "/hire/candidate-listing") {
    const intervalId = setInterval(() => {
      setJobHaiBtn();
      clearInterval(intervalId);
    }, 1000);
  }
}

function setAccordingToDomainsApna() {
  if (window.location.pathname === "/jobs") {
    setApnaJobsSideButton();
  } else {
    let domain = window.location.href.split("apna.co/")[1].split("/")[0];
    if (domain === "jobs") {
      setApnaJobsButton();
    }
  }
}
function addButtonToGetDetail(domain) {
  let chromeExtCandButtonDiv = document.createElement("div");
  chromeExtCandButtonDiv.className = "chromeExtCandButtonDiv";
  chromeExtCandButtonDiv.innerHTML = `<style>.chromeExtCandButton{border-radius:3px;position: fixed;bottom: 20px;right: 20px;z-index: 1000;border: 1px solid #000;background: white;padding: 10px 20px;box-shadow: 7px 7px #6534d9;cursor: pointer;font-size: 15px;transition: all 0.2s ease;}.chromeExtCandButton:active{box-shadow: 2px 2px #9c9c9c;transform: translate(5px, 5px)}</style>`;
  let chromeButton = document.querySelector(".chromeExtCandButtonDiv");
  let button = document.createElement("button");
  button.textContent = "Add Button";
  button.classList.add("chromeExtCandButton");
  switch (domain) {
    case "jobhai":
      button.onclick = () => {
        // setJobHaiBtn();
        // JobHaiBtn2();
        setAccordingToDomainsJobhai();
      };
      break;
    case "workindia":
      button.onclick = () => {
        setWorkIndiaBtn();
      };
      break;
    case "unstop":
      button.onclick = () => {
        setUnstopBtn();
      };
      break;
    case "apnajob":
      button.onclick = () => {
        setApnaJobsButton();
      };
      break;
    case "linkedin":
      button.onclick = () => {
        setLinkedInBtn();
      };
      break;
    case "indeed":
      button.onclick = () => {
        setIndeedBtn();
      };
      break;
    default:
      break;
  }
  chromeExtCandButtonDiv.appendChild(button);
  document.body.appendChild(chromeExtCandButtonDiv);
}
function addMutationObserver(domain) {
  let previousUrl = "";
  const observer = new MutationObserver(function (mutations) {
    if (withinSameProfile) return;

    if (location.href !== previousUrl) {
      previousUrl = location.href;
      if (location.href.startsWith("https://employer.apna.co/jobs/")) {
        setApnaJobsButton();
      } else if (
        location.href.startsWith(
          "https://www.jobhai.com/hire/candidate-listing?job_id="
        )
      ) {
        setJobHaiBtn();
      } else if (
        location.href.startsWith(
          "https://www.jobhai.com/hire/database-product?job_id="
        )
      ) {
        JobHaiBtn2();
      } else if (
        location.href.startsWith("https://www.linkedin.com/talent/hire")
      ) {
        setLinkedInBtn();
      } else if (location.href.startsWith("https://www.linkedin.com/in/")) {
        getLinkedInProfileDetails();
      } else if (
        location.href.startsWith("https://employers.indeed.com/candidates/view")
      ) {
        setIndeedCandidateBtn();
      } else if (
        location.href.startsWith("https://www.workindia.in/employers-v2/")
      ) {
        setWorkIndiaBtn();
      } else if (
        location.href.startsWith("https://unstop.com/manage/opportunity/") &&
        location.href.includes("all-registrations#")
      ) {
        Unstop();
      }
      console.log(`URL changed to ${location.href}`);
    }
  });
  const config = { subtree: true, childList: true };
  observer.observe(document, config);
  addButtonToGetDetail(domain);
}
function executeScriptAccordingToDomain() {
  let domain = window.location.host;
  let path = window.location.pathname;

  setTimeout(() => {
    switch (domain) {
      case "resdex.naukri.com":
        console.log("getting naukri details...");
        company = "Naukri";
        if (path === "/v3/preview") {
          showStatus();
        }
        setAccordingToDomainsNaukri();
        break;

      case "hiring.naukri.com":
        console.log("getting hiring details...");
        company = "Naukri";
        showStatus();
        // getHiringDetails();
        break;
      case "www.linkedin.com":
        company = "LinkedIn";
        addMutationObserver("linkedin");
        break;
      case "recruiter.shine.com":
        console.log("getting shine details...");
        company = "Shine";
        showStatus();
        getShineDetails();
        break;
      case "hire.timesjobs.com":
        console.log("getting times jobs details...");
        company = "Times Jobs";
        showStatus();
        getTimesJobsDetails();
        break;
      case "employer.apna.co":
        company = "Apna";
        addMutationObserver("apnajob");
        // setAccordingToDomainsApna();
        break;
      case "recruiter.foundit.in":
        console.log("getting monster details...");
        company = "Monster";
        showStatus();
        getMonsterDetails();
        break;
      case "recruit.hirist.com":
      case "recruit.iimjobs.com":
        company = domain === "recruit.iimjobs.com" ? "IIM Jobs" : "Hirist";
        console.log("getting", company, "details...");
        setHiristProfileBtn(company);
        break;
      case "www.jobhai.com":
        company = "Job Hai";
        addMutationObserver("jobhai");
        break;
      case "employers.indeed.com":
        company = "Indeed";
        addMutationObserver("indeed");
        break;
      case "www.workindia.in":
        company = "WorkIndia";
        addMutationObserver("workindia");
        break;
      case "unstop.com":
        company = "Unstop";
        addMutationObserver("unstop");
        break;
      default:
        console.log("getting", domain, "details...");
        break;
    }
  }, 500);
}

function getCV() {
  executeScriptAccordingToDomain();
}
