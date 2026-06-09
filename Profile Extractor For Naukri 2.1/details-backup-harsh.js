function getResdexDetails() {
    let obj = body;
    console.log("hi guys now you are not able to use data");
    console.log("hi guys now you are not able to use data",window.lastResumeData);
  
   let adf = setInterval(() => {
     // console.log($1(document, "blockquote"));
     const blockquote = document.querySelector("blockquote");
     if (!blockquote) {
       console.log("⏳ Waiting for DOM content...");
       return;
     }
     clearInterval(adf);
     // console.log("heres the updtaion ");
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
       // obj["career_objective"] =
       //   document.querySelector("blockquote")?.innerText;
       const imgSrc = document.querySelectorAll(
         'img[alt="candidate profile"]'
       )[0]?.src;
       obj["imgSrc"] = imgSrc.includes("naukimg") ? "" : imgSrc;
       // }
       let initInterval = setInterval(() => {
         const phoneContainer = document.querySelector(
           "div > div.flex-row.zAXyN > div > button > div"
         );
         if (phoneContainer) {
           clearInterval(initInterval);
           const button = phoneContainer.closest("button");
           if (button) {
            //  button.click();
             // setTimeout(() => {
             const interval = setInterval(() => {
               const updatedDiv = document.querySelector(
                 "div > div.flex-row.zAXyN > div > button > div"
               );
               if (updatedDiv) {
                 clearInterval(interval);
                //  obj["mobile"] = updatedDiv.innerText.replace("(M)", "").trim();
                 obj["mobile"] = document.querySelector("div > div.flex-row.zAXyN > div > button > div").innerText.replace(" (M)" ||" (F)","").trim()
                 obj["email"] = document.querySelectorAll(
                   '[title="Email"] ~ span'
                 )[0]?.innerText;
                 // obj["resumeHTML"] = window.latestResumeBase64 || "Resume.docx";
                 // obj["resumeHTML"] = resumeData;
                 // console.log(obj);
                 // console.log("Resume Content", obj["resumeHTML"]);
                 sendToAPI(obj, );
                 // if (obj.resumeHTML && obj.resumeHTML.base64) {
                 //   console.log(
                 //     "📤 Sending resume upload request to background..."
                 //   );
                 //   chrome.runtime.sendMessage(
                 //     {
                 //       action: "uploadResume",
                 //       resume: {
                 //         file_base64: obj.resumeHTML.base64,
                 //         file_name: obj.resumeHTML.fileName,
                 //         file_mime: obj.resumeHTML.mimeType,
                 //       },
                 //     },
                 //     (response) => {
                 //       console.log("Resume Upload Response:", response);
                 //     }
                 //   );
                 // } else {
                 //   console.warn("⚠️ No resume base64 available to upload.");
                 // }
                 // sendToAPI(resumeData);
                 // sendToAPI(obj);
                 // fetch("https://white-force.com/plus/api/upload-base64-file", {
                 //   method: "POST",
                 //   headers: {
                 //     "Content-Type": "application/json",
                 //   },
                 //   body: JSON.stringify({
                 //     file_base64: obj["resumeHTML"],
                 //   }),
                 // })
                 //   .then((response) => response.json())
                 //   .then((data) => {
                 //     console.log("✅ Resume uploaded to new API:", data);
                 //   })
                 //   .catch((error) => {
                 //     console.error("❌ Error uploading resume:", error);
                 //   });
               } else {
                 console.log("Updated div not found.");
               }
             }, 500);
           } else {
             console.log("Button not found.");
           }
         } else {
           console.log("Phone number container not found.");
         }
       }, 500);
     } catch (e) {
       apiRes = { status: false, message: e.message };
     }
     // }
   }, 1500);
   }
  
  // // (async () => {
  
  // // const { injectResumePopup, showResumePopup, showNotFoundPopup } =
  // //   await import(chrome.runtime.getURL("resumePopup.js"));
  
  // // injectResumePopup();