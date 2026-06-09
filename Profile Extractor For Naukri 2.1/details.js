function $1(div, selector) {
  return div?.querySelector(selector);
}
function $1a(div, selector) {
  return div.querySelectorAll(selector);
}
function $(val) {
  let a = document.querySelectorAll(val);
  return a.length > 1 ? a : a[0];
}

let body = {
  name: "",
  email: "",
  mobile: "",
  pref_location: "",
  current_location: "",
  expected_salary: "",
  notice_period: "",
  current_salary: "",
  dob: "",
  age: "",
  gender: "",
  marital_status: "",
  career_objective: "",
  total_experience: "",
  current_designation: "",
  skills: [],
  educations: [],
  experiences: [],
  imgSrc: "",
  resumeHTML: "",
};

// ****************************************Naukri Crendentials********************************************
// Surendra Sinha
// Save
// 2y
// ₹ 2.25 Lacs (expects: ₹ 2.5 Lacs)
// Bengaluru
// Current
// Tele Sales Executive at Home Credit since May '23
// 15 Days or less
// Pref. locations
// Bengaluru,
// Pune,
// Delhi / NCR
// View phone number
// Call candidate
// Verified phone & email
// surendra990011@gmail.com

// function getHiringDetails(div) {
//   let obj = body;
//   obj["name"] = $1(div, ".candidateDetails .name")?.innerText;
//   let profileContainer = $1(div, ".candProfileContainer")?.querySelectorAll(
//     ".fieldValue"
//   );
//   let personalContainer = $1(div, ".section.deatailsCont").querySelectorAll(
//     ".fieldValue"
//   );
//   obj["total_experience"] = profileContainer[8]?.innerText;
//   obj["expected_salary"] = profileContainer[9]?.innerText;
//   obj["pref_location"] = profileContainer[2]?.innerText;
//   obj["dob"] = personalContainer[0]?.innerText;
//   obj["gender"] = personalContainer[1]?.innerText;
//   obj["marital_status"] = personalContainer[2]?.innerText;
//   obj["category"] = personalContainer[8]?.innerText;
//   obj["current_designation"] = profileContainer[0]?.innerText;

//   obj["career_objective"] = div
//     .querySelectorAll(".sectionContainer")[2]
//     ?.querySelector(".section")?.innerText;

//   obj["skills"] = $1(div, ".keyskills .fieldValue")?.innerText?.split(",");

//   let expArr = [];
//   let expContainer = $1(div, ".workExContainer")?.querySelectorAll(".expItem");
//   for (let i = 0; i < expContainer.length; i++) {
//     let temp = {};
//     temp["designation"] =
//       expContainer[i]?.querySelectorAll("span")[1]?.innerText;
//     temp["company_name"] = expContainer[i]?.querySelector("strong")?.innerText;
//     temp["company_description"] =
//       expContainer[i]?.querySelector(".mt5")?.innerText;
//     temp["exp_date"] = expContainer[i]?.querySelectorAll("span")[2]?.innerText;
//     expArr.push(temp);
//   }
//   obj["experiences"] = expArr;

//   let educationArr = [];
//   let educationContainer = div
//     .querySelectorAll(".sectionContainer")[4]
//     ?.querySelectorAll(".row");
//   for (let i = 0; i < educationContainer.length; i++) {
//     let temp = {};
//     let scd = educationContainer[i]?.querySelectorAll("div")[2]?.innerText;
//     temp["education_type"] =
//       educationContainer[i]?.querySelectorAll("div")[1]?.innerText;
//     temp["education_name"] = scd?.split("in")[0];
//     temp["education_date"] = scd?.split("in")[1];
//     educationArr.push(temp);
//   }
//   obj["educations"] = educationArr;

//   return obj;
// }

// window.addEventListener("message", (event) => {
//   if (event.source !== window) return;

//   if (event.data.type === "RESUME_DOWNLOADED") {
//     const { fileName, contentType, base64data } = event.data;
//     // console.log("📥 Resume Intercepted", fileName, contentType);
//     // console.log("📥 Resume Base64 path", base64data);

//     resumeData = {
//       fileName,
//       mimeType: contentType,
//       base64: base64data,
//     };
//   }
// });

function setNaukriBtn() {
  const tuples = document.querySelectorAll(".tuple.on");

  tuples.forEach((tuple, index) => {
    tuple.style.position = "relative";

    if (!tuple.querySelector(".check-candidate-button")) {
      const button = document.createElement("button");
      button.textContent = "Check candidate";
      button.className = "check-candidate-button";
      button.style.position = "absolute";
      button.style.bottom = "300px";
      button.style.right = "300px";
      button.style.padding = "6px 12px";
      button.style.backgroundColor = "#0073e6";
      button.style.color = "white";
      button.style.border = "none";
      button.style.borderRadius = "4px";
      button.style.cursor = "pointer";
      button.style.zIndex = "10";

      button.onclick = () => {
        getCheckResdexDetails(tuple, index);
      };

      tuple.appendChild(button);
    }
  });
}

// Make global
window.setNaukriBtn = setNaukriBtn;

function getResdexDetails() {
  let obj = body;
  console.log("hi guys now you are not able to use data");
  console.log("hi guys now you are not able to use data", window.lastResumeData);

  let adf = setInterval(() => {
    const blockquote = document.querySelector("blockquote");
    if (!blockquote) {
      console.log("⏳ Waiting for DOM content...");
      return;
    }
    clearInterval(adf);

    try {
      const profileText = document
        .querySelectorAll(
          "div.zpATc.flex-row > div.fyK6F > div:nth-child(1) > div"
        )[0]
        ?.innerText?.split("\n");
      const cells = document.querySelectorAll("._3PVFm .tbody .td .table-cell");
      const personalText = Array.from(cells).map((cell) =>
        cell.innerText.trim()
      );

      obj["name"] = profileText[0];
      let skills = document.querySelectorAll(
        "blockquote + div  .read-more .suggestor-tag"
      );
      let skillArr = [];
      if (skills) skills?.forEach((p) => skillArr.push(p?.innerText));
      obj["skills"] = skillArr;

      let experiences = $1(document, ".work-exp")?.querySelectorAll(
        ".work-exp-card"
      );
      let expArr = [];
      if (experiences)
        for (let i = 0; i < experiences.length; i++) {
          let temp = {};
          let expHead = $1(experiences[i], ".desig")?.innerText?.split(" at ");
          let expBt = $1(experiences[i], ".dates")?.innerText?.split(" (");
          let dates = expBt[0]?.split(" till ");
          temp["company_name"] = expHead[1];
          temp["designation"] = expHead[0];
          temp["company_description"] = $1(experiences[i], ".desc")?.innerText;
          temp["exp_date"] =
            dates[0] + "-" + (dates[1] === "date" ? "today" : dates[1]);
          expArr.push(temp);
        }
      obj["experiences"] = expArr;

      let educations = $1(document, ".cv-educ")?.querySelectorAll(
        ".edu-wrapper"
      );
      let eduArr = [];
      if (educations)
        for (let i = 0; i < educations.length; i++) {
          let temp = {};
          let csc = $1(educations[i], ".desig")?.innerText?.split(",");
          if (csc) {
            temp["education_type"] = csc[0];
            temp["education_date"] = csc[2]?.substr(0, csc[2]?.length - 3);
          }
          temp["education_name"] = $1(educations[i], ".dates")?.innerText;
          eduArr.push(temp);
        }
      obj["educations"] = eduArr;

      document.querySelectorAll(".naukri-tabs-tab")[1].click();
      let a = document.querySelector(".profile-summary");
      a?.scrollIntoView({ behavior: "smooth" });
      document.querySelectorAll(".naukri-tabs-tab")[0].click();

      obj["current_salary"] = profileText[3]?.split("(")[0];
      obj["expected_salary"] = profileText[3]?.split(":")[1]?.slice(0, -1);
      obj["total_experience"] = profileText[2];
      obj["current_location"] = profileText[4];
      obj["notice_period"] = profileText[7];
      obj["pref_location"] = document
        .querySelector("div.detail.fieldLabel > span.ellipsis")
        .innerText.split("\n")
        ?.join("");
      obj["dob"] = personalText[0];
      obj["gender"] = personalText[1];
      obj["category"] = personalText[2];

      const imgSrc = document.querySelectorAll(
        'img[alt="candidate profile"]'
      )[0]?.src;
      obj["imgSrc"] = imgSrc.includes("naukimg") ? "" : imgSrc;

      // ═══════════════════════════════════════════════════════════
      // FIXED: Phone number extraction with correct HTML hierarchy
      // ═══════════════════════════════════════════════════════════
      let initInterval = setInterval(() => {
        // Looking for the button that contains the phone number
        const phoneButton = document.querySelector("button.wxBxl span.NnYPh");

        if (phoneButton) {
          clearInterval(initInterval);

          // Keep the original setInterval pattern your seniors used
          const interval = setInterval(() => {
            const phoneElement = document.querySelector("button.wxBxl span.NnYPh");

            if (phoneElement) {
              clearInterval(interval);

              // FIXED: Correct selector and extraction
              obj["mobile"] = phoneElement.innerText.replace(/\s*\([MF]\)\s*/g, "").trim();
              obj["email"] = document.querySelectorAll(
                '[title="Email"] ~ span'
              )[0]?.innerText;

              window.apiRes = ""; // Reset for sending status
              sendToAPI(obj);
            } else {
              console.log("Phone element not found.");
            }
          }, 500);
        } else {
          console.log("Phone button container not found.");
        }
      }, 500);

    } catch (e) {
      window.apiRes = { status: false, message: e.message };
    }
  }, 1500);
}

const script = document.createElement("script");
script.src = chrome.runtime.getURL("resumePopup.js");
script.onload = () => {
  // Call the injected popup
  if (typeof window.injectResumePopup === "function") {
    window.injectResumePopup();
    window.getCheckResdexDetails = function (tuple, index, retryCount = 0) {
      const nameEl = tuple.querySelector(
        "div.candidate-headline.flex-row.flex-aic.title-case > a"
      );
      const empTextEl = tuple.querySelector("#currentEmp");

      const name = nameEl?.innerText?.trim() || "";
      const empText =
        empTextEl?.getAttribute("title") || empTextEl?.textContent || "";
      const jobMatch = empText.match(/^(.+?)\s+at\s+/);
      const jobTitle = jobMatch ? jobMatch[1].replace(/\.\.\.$/, "") : "";

      const detailBlocks = tuple.querySelectorAll(".detail");
      let education = "";

      for (const block of detailBlocks) {
        const label = block.querySelector("label");

        if (
          label &&
          label.innerText.trim().toLowerCase().includes("education")
        ) {
          const spanOrDiv = block.querySelector(
            "#education > div > span:nth-child(1)"
          );
          if (spanOrDiv) {
            education = spanOrDiv.innerText.trim().split("\n")[0];
          } else {
            console.warn(
              "⚠️ Education block found but value not readable:",
              block.innerHTML
            );
          }
        }
      }

      if (!name || (!jobTitle && !education)) {
        console.log("❌ Missing:", {
          nameMissing: !name,
          jobTitleMissing: !jobTitle,
          educationMissing: !education,
        });

        console.log("User Name", name);
        console.log("User Designation", jobTitle);
        console.log("User Qualification", education);

        if (retryCount < 1) {
          console.warn(`⏳ Waiting for DOM content... retry ${retryCount + 1}`);
          return setTimeout(
            () => getCheckResdexDetails(tuple, index, retryCount + 1),
            1000
          );
        } else {
          console.warn("❌ DOM not ready after retries.");
          alert("⚠️ Could not extract name, job title, or education.");
          return;
        }
      }

      let resumeUrl = "";

      const apiUrl = `https://white-force.com/plus/api/get-candidate-by-name?name=${encodeURIComponent(
        name
      )}&current_title=${encodeURIComponent(
        jobTitle
      )}&highest_qualification=${encodeURIComponent(education)}`;

      console.log("api url after fetched", apiUrl);

      fetch(apiUrl)
        .then((res) => res.json())
        .then((data) => {
          console.log("✅ API Response:", data);
          if (
            data.success &&
            Array.isArray(data.data) &&
            data.data.length > 0
          ) {
            resumeUrl = data.data[0].rrpath;
            candidateData = data.data;
            showResumePopup(name, jobTitle, resumeUrl, candidateData);
            chrome.runtime.sendMessage({
              type: "SET_RESUME_URL",
              rrpath: resumeUrl,
            });

            console.log("✅ User already exists in the system.");
            console.log("✅ Resume URL saved:", resumeUrl);
          } else {
            showNotFoundPopup();
            // alert("❌ User does not exist in the database.");
            console.log("❌ User does not exist in the database.");
          }
        })
        .catch((err) => {
          console.error("❌ API Error:", err);
          alert("⚠️ Error checking user.");
        });
    };
    // setNaukriBtn();
    window.setNaukriBtn = setNaukriBtn;
    setNaukriBtn();
  }
};
(document.head || document.documentElement).appendChild(script);

// ****************************************Shine Crendentials********************************************
