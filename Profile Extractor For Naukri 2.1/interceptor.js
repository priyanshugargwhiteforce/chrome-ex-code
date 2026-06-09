(function () {
  if (!window._resumeInterceptorInjected) {
    window._resumeInterceptorInjected = true;
    const originalOpen = XMLHttpRequest.prototype.open;
    XMLHttpRequest.prototype.open = function (method, url) {
      if (url && typeof url === "string" && url.includes("/download/resume")) {
        console.log("✅ Resume download intercepted:", url);

        this.addEventListener("load", function () {
          console.log("📡 Response received, status:", this.status);

          if (this.status === 200 && this.response) {
            const contentType = this.getResponseHeader("content-type") || "application/octet-stream";
            const disposition = this.getResponseHeader("Content-Disposition");
            let fileName = "Resume_" + Date.now() + ".docx";
            if (disposition && disposition.includes("filename=")) {
              const match = disposition.match(/filename[^;=\n]*=((['"]).*?\2|[^;\n]*)/);
              if (match && match[1]) {
                fileName = match[1].replace(/['"]/g, "").trim();
              }
            }
            const blob = new Blob([this.response], { type: contentType });
            const reader = new FileReader();
            reader.onloadend = function () {
              const base64data = reader.result.split(",")[1];

              // Clear console and show base64 prominently
              console.clear();
              console.log("%c" + "=".repeat(80), "color: green; font-weight: bold");
              console.log("%c📥 RESUME DOWNLOADED - BASE64 DATA BELOW", "color: lime; font-size: 16px; font-weight: bold");
              console.log("%c" + "=".repeat(80), "color: green; font-weight: bold");
              console.log("");
              console.log("%cBASE64:", "color: yellow; font-weight: bold; font-size: 14px");
              console.log(base64data);
              console.log("");
              console.log("%c" + "=".repeat(80), "color: green; font-weight: bold");
              console.log("%c📄 Filename: " + fileName, "color: cyan");
              console.log("%c📋 Content-Type: " + contentType, "color: cyan");
              console.log("%c📦 Base64 length: " + base64data.length.toLocaleString() + " characters", "color: cyan");
              console.log("%c" + "=".repeat(80), "color: green; font-weight: bold");
              console.log("");
              console.log("%c💡 TIP: Run copy(window.lastResumeData.base64data) to copy to clipboard", "color: orange; font-style: italic");

              // Store globally for easy access
              window.lastResumeData = {
                fileName,
                contentType,
                base64data,
                timestamp: new Date().toISOString()
              };
              window.postMessage({
                type: "RESUME_DOWNLOADED",
                fileName,
                contentType,
                base64data
              }, "*");

              console.log("📤 Resume data sent to extension");
            };

            reader.onerror = function (error) {
              console.error("❌ FileReader error:", error);
            };

            reader.readAsDataURL(blob);
          }
        });
        this.responseType = "arraybuffer";
      }
      return originalOpen.apply(this, arguments);
    };
    console.log("🚀 Resume interceptor activated - waiting for resume download...");
    console.log("👆 Click the download button to capture the resume");
  } else {
    console.log("ℹ️ Resume interceptor already active");
  }
})();

// (function () {
//   if (!window._resumeInterceptorInjected) {
//     window._resumeInterceptorInjected = true;

//     const originalOpen = XMLHttpRequest.prototype.open;

//     XMLHttpRequest.prototype.open = function (method, url) {
//       if (url && typeof url === "string" && url.includes("/download/resume")) {
//         this.addEventListener("load", function () {
//           if (this.status === 200 && this.response) {
//             const contentType = this.getResponseHeader("content-type");
//             const disposition = this.getResponseHeader("Content-Disposition");

//             let fileName = "Resume_" + Date.now() + ".docx";
//             if (disposition && disposition.includes("filename=")) {
//               const match = disposition.match(/filename[^;=\n]*=((['"]).*?\2|[^;\n]*)/);
//               if (match && match[1]) {
//                 fileName = match[1].replace(/['"]/g, "");
//               }
//             }

//             const blob = new Blob([this.response], { type: contentType });

//             const reader = new FileReader();
//             reader.onloadend = function () {
//               const base64data = reader.result.split(",")[1];
//               window.postMessage(
//                 {
//                   type: "RESUME_DOWNLOADED",
//                   fileName,
//                   contentType,
//                   base64data,
//                 },
//                 "*"
//               );
//             };
//             reader.readAsDataURL(blob);
//           }
//         });

//         this.responseType = "arraybuffer";
//       }

//       return originalOpen.apply(this, arguments);
//     }

//     // Auto-click the download button
//     function waitAndClickDownloadButton() {
//       const btn = document.querySelector("div._7mqXG > div.tHsif > button > div > i");
//       if (btn) {
//         btn.click();
//       } else {
//         setTimeout(waitAndClickDownloadButton, 1000);
//       }
//     }

//     waitAndClickDownloadButton();
//   }
// })();
