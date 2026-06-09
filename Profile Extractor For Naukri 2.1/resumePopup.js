function injectResumePopup() {
  const imageURL = chrome.runtime.getURL("resume22.png");

  const popupHTML = `
    <div class="resumePopUp" id="resumePopup" style="display: none;">
      <div class="centerBox">
        <div class="RightResumeLine">
          <img src="${imageURL}" alt="">
          <div class="nameT" >
          <p class='candidateName'><strong>Name:</strong> <span id="resume-name">Loading...</span></p>
          <p class='candidateJob'><strong>Job Title:</strong> <span id="resume-title">Loading...</span></p>
          </div>
          </div>
          <div class="leftTextLine">
          <h2>This <span>Candidate Profile</span> Exists in Our Database</h2>
          <p>You can get this candidate in "Related candidate" option, if matches the position.</p>
          <p id="Candidates">.</p>

          
        

        </div>
        <button class="crossPopup">
        <p class="circle-hover" style="font-weight: 700; font-size:1.2rem">x</p>

        
        </button>
      </div>
    </div>

    <div class="resumePopUp" id="resumeViewPopup" style="display: none;">
  <div class="centerBox" style="flex-direction: column; padding: 20px; background: white; border-radius: 12px;">
      <button class="crossViewPopup" style="align-self: flex-end;">
        <p class="circle-hoverNF" style="font-weight: 700; font-size: 1.2rem;">×</p>
      </button>
        <p><strong>Name:</strong> <span  class="green" id="view-name">N/A</span></p>
        <p><strong>Title:</strong> <span class="green" id="view-title">N/A</span></p>
        <p><strong>Mobile:</strong> <span class="green" id="view-mobile">N/A</span></p>
        <p><strong>Email:</strong> <span  class="green"id="view-email">N/A</span></p>
        <p><strong>Education:</strong> <span class="green" id="view-edu">N/A</span></p>

    
     <iframe
       id="resumeIframe"
       style="width: 100%; height: 500px; border: 1px solid #ccc; display: block;">
     </iframe>
  </div>
</div>

     <div class="resumePopUp" id="resumeNotFoundPopup" style="display: none;">
      <div class="centerBox">
         <div class="RightResumeLine">
           <img src="${imageURL}" alt="">
            <div class="nameT" >
                <p class='candidateName'><strong>Name:</strong> <span   style="color:red" id="resume-name">Not Exist...</span></p>
                <p class='candidateJob'><strong>Job Title:</strong> <span style="color:red" id="resume-title">Not Exist...</span></p>
            </div>
          </div>
          <div class="leftTextLine">
          <h2>This <span style="color:red">Candidate Profile Not</span> Exists in Our Database</h2>
          <p>You can not get this candidate in "Related candidate" option, if matches the position.</p>
           
       

        </div>
        <button class="crossPopupNF">
        <p class="circle-hoverNF" style="font-weight: 700; font-size:1.2rem">x</p>

        
        </button>

      </div>
    </div>
  `;
  // document.body.insertAdjacentHTML("beforeend", popupHTML);

  if (!document.getElementById("resumePopup")) {
    document.body.insertAdjacentHTML("beforeend", popupHTML);
  }

  const crossMain = document.querySelector(".crossPopup");
  if (crossMain) {
    crossMain.addEventListener("click", () => {
      document.getElementById("resumePopup").style.display = "none";
    });
  }

  const crossNF = document.querySelector(".crossPopupNF");
  if (crossNF) {
    crossNF.addEventListener("click", () => {
      document.getElementById("resumeNotFoundPopup").style.display = "none";
    });
  }

  const crossView = document.querySelector(".crossViewPopup");
  if (crossView) {
    crossView.addEventListener("click", () => {
      document.getElementById("resumeViewPopup").style.display = "none";
    });
  }
}

const link = document.createElement("link");
link.rel = "stylesheet";

const style = document.createElement("style");
style.innerHTML = `

  #resumeViewPopup .centerBox {
  width: 70%;
  max-width: 850px;
  background: white;
  border-radius: 12px;
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: stretch;
}

.crossViewPopup {
  background: none;
  border: none;
  cursor: pointer;
  font-size: 1.5rem;
}
  .circle-hover {
  font-weight: 700;
  font-size: 1.2rem;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background-color: #e0e0e0;
  text-align: center;
  line-height: 40px;
  transition: background-color 0.3s;
  cursor: pointer;
}

.circle-hover:hover {
  background-color:rgb(179, 218, 157);
}
  .circle-hoverNF {
  font-weight: 700;
  font-size: 1.2rem;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background-color: #e0e0e0;
  text-align: center;
  line-height: 40px;
  transition: background-color 0.3s;
  cursor: pointer;
}

.circle-hoverNF:hover {
  background-color:rgb(255, 123, 123);
}
  
  
  .resumePopUp {
      position: fixed;
      top: 0;
      left: 0;
      width: 100vw;
      height: 100vh;
      background-color: rgba(0, 0, 0, 0.7);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 9999;
    }
    .centerBox {
      width: 45%;
      background: white;
      border-radius: 20px;
      display: flex;
      overflow: hidden;
      position: relative;
    }
    .RightResumeLine {
      width: 45%;
      background-color: #f5f5f5;
      display: flex;
      align-items: center;
      justify-content: center;
      position:relative;
    }
    .RightResumeLine img {
      width: 100%;
      height: auto;
    }
    .leftTextLine {
      width: 53%;
    padding: 0px 20px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    }
    .leftTextLine h2 {
      font-size: 1.5rem;
      font-weight: 600;
      text-align: center;
      margin-bottom:2.5%;
    }
    .leftTextLine h2 span {
      color: green;
      font-size: 1.41rem;
    }
    .leftTextLine p span {
      color: green;
      font-size: 1rem;
      font-weight:600;
      text-transform:capitalize;
    }
    .leftTextLine p .not {
      color: red;
      font-size: 1rem;
      font-weight:600;
      text-transform:capitalize;
    }
    .leftTextLine p strong {
      font-size: 1rem;
      font-weight:600;
      text-transform:capitalize;
    }
    .leftTextLine p {
      text-align: center;
      font-size: 1rem;
      margin-top: 10px;
    }
    .crossPopup {
      position: absolute;
      top: 10px;
      right: 10px;
      background: none;
      border: none;
      font-weigth:800;
      font-size: 1.2rem;
      cursor: pointer;
    }
   
    .crossPopupNF {
      position: absolute;
      top: 10px;
      right: 10px;
      background: none;
      border: none;
      font-weigth:800;
      font-size: 1.2rem;
      cursor: pointer;
    }
    .check {
      background: none;
      border: none;
      font-size: 1rem;
      cursor: pointer;
      margin-top:10px;
      color: green;
      font-weight: 700;
    }
 

    .check .circle-hoverNF {
  font-weight: 700;
  font-size: 0.9rem;
  width: 148%;
  height: 40px;
  border-radius: 8px;
  background-color: #e0e0e0;
  text-align: center;
  line-height: 40px;
  transition: background-color 0.3s;
  cursor: pointer;
}

.check .circle-hoverNF:hover {
  background-color:rgb(179, 218, 157);
}
   


    .RightResumeLine .candidateJob{
    }
 
     .RightResumeLine p span {
      color: green;
      font-size: 11px;
      font-weight:700;
      text-transform:capitalize;
    }
    .RightResumeLine p strong {
      font-size: 10.5px;
      font-weight:700;
      text-transform:capitalize;
      }
    .RightResumeLine p {
      text-align: center;
      font-weight:700;
      font-size: 10.5px;
      margin-top: 5px;
    }
     p .green{
      font-weight:700;
      font-size: 14px;
      color:green;
    }
     p strong{
      font-weight:700;
      font-size: 14px;
      
    }
    .RightResumeLine .nameT {
    position: absolute;
    width: 210px;
    top: 11%;
    right: -8.95%;
    display: flex;
    flex-direction: column;
    align-items: start;
    justify-content: start;
}
    }


  `;
document.head.appendChild(style);
// }

function showResumePopup(name, jobTitle, rrpath, candidateData) {
  const popup = document.getElementById("resumePopup");
  if (popup) {
    document.getElementById("resume-name").textContent = name;
    document.getElementById("resume-title").textContent = jobTitle;
    // document.getElementById(
    //   "Candidates"
    // ).textContent = `${candidateData[0].name}<br>${candidateData[0].mobile}<br>${candidateData[0].email}`;

    window.latestResumeUrl = rrpath;
    const candidateList = candidateData
      .map((c, i) => {
        return `
        <div style="background: none; border: none; font-weigth:800; font-size: 1.2rem; cursor: pointer; margin-top:10px;">
          <strong>${i + 1} -</strong>
          
          ${c.rrpath
            ? `<button 
  class="check"
  data-url="${c.rrpath}"
  data-name="${c.name}"
  data-title="${c.current_title}"
  data-mobile="${c.mobile}"

  data-edu="${c.highest_qualification}"
>View Database</button>`
            : `<i>No Resume Available</i>`
          }
        </div>
      `;
      })
      .join("");

    // Inject into container
    const candidatesContainer = document.getElementById("Candidates");
    if (candidatesContainer) {
      candidatesContainer.innerHTML = candidateList;
    }

    popup.style.display = "flex";
  }
}



document.addEventListener("click", (e) => {
  const viewPopup = document.getElementById("resumeViewPopup");
  const iframe = document.getElementById("resumeIframe");
  const popup = document.getElementById("resumePopup");

  if (e.target.closest(".check")) {
    const btn = e.target.closest(".check");
    const resumeUrl = btn.dataset.url;
    const name = btn.dataset.name;
    const title = btn.dataset.title;
    const mobile = btn.dataset.mobile;
    const email = btn.dataset.email;
    const edu = btn.dataset.edu;
    if (iframe && viewPopup && resumeUrl) {
      document.getElementById("view-name").textContent = name || "N/A";
      document.getElementById("view-title").textContent = title || "N/A";
      document.getElementById("view-mobile").textContent = mobile || "N/A";
      document.getElementById("view-email").textContent = email || "N/A";
      document.getElementById("view-edu").textContent = edu || "N/A";
      iframe.src = "";
      setTimeout(() => {
        iframe.src = resumeUrl;
      }, 50);
      iframe.style.display = "block";
      viewPopup.style.display = "flex";
      popup.style.display = "none";
    } else {
      alert("Resume not found or URL missing.");
    }
  }

  if (e.target.closest(".crossViewPopup")) {
    viewPopup.style.display = "none";
    iframe.src = "";
  }
});

function showNotFoundPopup() {
  const popup = document.getElementById("resumeNotFoundPopup");
  if (popup) {
    popup.style.display = "flex";
  }
}

window.injectResumePopup = injectResumePopup;
window.showResumePopup = showResumePopup;
window.showNotFoundPopup = showNotFoundPopup;
