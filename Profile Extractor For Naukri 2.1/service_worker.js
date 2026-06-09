function formatJson(json) {
  let body = {
    Name: [json.name],
    Email: [json.email],
    Phone: [json.mobile],
    Address: [json.current_location],
    Gender: [json.gender],
    Skills: json.skills,
    Additional_Skills: [],
    Hobbies: [],
    Apply_For: [],
    Career_Objective: [json.career_objective],
    Education: json.educations.map((item) => {
      let obj = {
        Level: item.education_name,
        college_school: item.education_type,
        term: item.education_date,
        percentage: "",
      };
      return obj;
    }),
    work_experience: json.experiences.map((item) => {
      let obj = {
        Work_Organisation: item.company_name,
        Work_Desgination: item.designation,
        Work_Duration: item.exp_date,
        Work_Exp_Summary: item.company_description,
      };
      return obj;
    }),
    Interest: [],
    Current_designation: [json.Current_designation],
    Achievements: [],
    Work_duration_T2: [],
    Declaration: [],
    Linkedin: [],
    image: [json.imgSrc],
    domain: json.domain,
    current_salary: json.current_salary,
    dob: json.dob,
    notice_period: json.notice_period,
    expected_salary: json.expected_salary,
    pref_location: json.pref_location,
    resumeHTML: json.resumeHTML,
    total_experience: json.total_experience,
    marital_status: json.marital_status,
  };
  return body;
}
function sendToApi(url, data) {
  console.log(data);
  return new Promise((resolve, reject) => {
    fetch(url, {
      method: "POST",
      body: JSON.stringify(data),
      headers: { "Content-Type": "application/json", Accept: "*/*" },
    })
      .then(async (response) => {
        let r = await response.json();
        console.log(r);
        resolve(r);
      })
      .catch((error) => {
        console.log(error);
        reject(error.message);
      });
  });
}
chrome.runtime.onMessage.addListener(function (request, sender, sendResponse) {
  if (request.action === "login") {
    let bodyContent = {
      email: request.userName,
      password: request.password,
    };
    console.log(bodyContent);

    sendToApi(
      `https://white-force.com/plus/api/login-from-extension`,
      bodyContent
    )
      .then((res) => {
        console.log(res);
        sendResponse(res);
        if (res.status) {
          chrome.storage.local.set({
            loggedIn: true,
            email: request.userName,
            id: res.data.id,
          });
        }
      })
     
      .catch((err) => {
        console.log(err.message);
        sendResponse({
          success: false,
          message: "Some Error Occured while logging in",
        });
      });
  } else if (request.action === "loggedIn") {
    chrome.storage.local.get("loggedIn").then((res) => {
      console.log(res.loggedIn, res);
      sendResponse(res.loggedIn);
    });
  } else if (request.action === "sendToAPI") {
    chrome.storage.local.get().then((res) => {
      console.log(res);
      sendToApi(
        `https://white-force.com/plus/api/strore-candidate-profile-data`,
        {
          ...request.data,
          created_by: res.id,
        }
      )
        .then((res) => {
          console.log(res);
          sendResponse(res);
        })

        .catch((err) => {
          console.log(err);
          sendResponse({ success: false, message: err });
        });
    });
  }
  return true;
});

// chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
//   if (request.action === "uploadResume") {
//     chrome.storage.local.get("id").then((res) => {
//       fetch("https://white-force.com/plus/api/upload-base64-file", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: {
//           // file_base64: request.resume.file_base64,
//           file_base64:
//             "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",
//           // file_name: request.resume.file_name,
//           // file_mime: request.resume.file_mime,
//           // created_by: res.id,
//         },
//       })
//         .then((r) => r.json())
//         .then((data) => {
//           console.log("✅ Resume uploaded:", data);
//           sendResponse(data);
//         })
//         .catch((err) => {
//           console.error("❌ Resume upload failed:", err);
//           sendResponse({ success: false, error: err.message });
//         });
//     });
//     return true; // keep channel open for async
//   }
// });
