// DECLARATIONS
const savebtn = document.getElementById("sv_btn")
const file = document.createElement("a") ;
const txt = document.getElementById("txt") ;
const loadbtn = document.getElementById("ld_btn");
const fileInput = document.createElement("input");
const konamiCode = ["u", "u", "d", "d", "l", "r", "l", "r"];
let keyHistory = [];
fileInput.type = "file";
fileInput.accept = ".txt,text/plain";
let fName ;
// FUNCTIONS
function save_file(name) {
  fName = name?.trim()
  file.href = "data:text/plain;charset=utf-8," + ".:." + encodeURIComponent("\n" + txt.value);
  if (fName) { if (!fName.endsWith(".txt")) {file.download = fName + ".txt"} else {file.download = fName}  } else { return }
  file.click()
}
// LISTENERS
savebtn.addEventListener("click", () => {
  save_file(prompt("Please enter a file name."))
})
loadbtn.addEventListener("click", () => {
  fileInput.click();
});
fileInput.addEventListener("change", async () => {
  const selectedFile = fileInput.files[0];
  if (!selectedFile) return;
  let tmp1 = await selectedFile.text()
  if (!tmp1.startsWith(".:.")) {fileInput.value = ""; return;}

  txt.value = tmp1.replace(".:.\n", "");
  fileInput.value = "";
});
window.addEventListener("beforeunload", (event) => {
  localStorage.setItem("cached_text", txt.value)
  event.preventDefault();
  event.returnValue = ""; // Required for legacy/Chromium browser compatibility
});
window.addEventListener("load", () => {
  if (localStorage.getItem("cached_text")) {
    txt.value = localStorage.getItem("cached_text")
  }
});
txt.addEventListener("input", () => {
  localStorage.setItem("cached_text", txt.value);
});
document.addEventListener("keydown", (event) => {
  keyHistory.push(event.key.toLowerCase());

  // Keep only the last 8 keys pressed
  if (keyHistory.length > konamiCode.length) {
    keyHistory.shift();
  }

  // Check if all 8 keys match in order
  if (keyHistory.join(",") === konamiCode.join(",")) {
    txt.value += " Konami code entered!";
    localStorage.setItem("cached_text", txt.value);
    keyHistory = []; // Reset after triggering
  }
});