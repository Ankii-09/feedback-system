// GET DATA

let parentFeedbacks = JSON.parse(localStorage.getItem("parentFeedbacks")) || [];
let exitFeedbacks = JSON.parse(localStorage.getItem("exitFeedbacks")) || [];


// ================= COUNT =================

let parent = parentFeedbacks.length;
let exit = exitFeedbacks.length;

document.getElementById("parentCount").innerText = parent;
document.getElementById("exitCount").innerText = exit;


// ================= PIE CHART =================

new Chart(document.getElementById("pieChart"), {
type: "pie",
data: {
labels: ["Parents", "Exit Students"],
datasets: [{
data: [parent, exit]
}]
}
});


// ================= RATING ANALYSIS =================

let parentRatings = [0,0,0,0,0];
let exitRatings = [0,0,0,0,0];

parentFeedbacks.forEach(f=>{
if(f.rating) parentRatings[f.rating-1]++;
});

exitFeedbacks.forEach(f=>{
if(f.rating) exitRatings[f.rating-1]++;
});


// ================= BAR CHART (SEPARATE) =================

new Chart(document.getElementById("ratingChart"), {
type: "bar",
data: {
labels: ["1⭐","2⭐","3⭐","4⭐","5⭐"],
datasets: [
{
label: "Parents",
data: parentRatings
},
{
label: "Exit Students",
data: exitRatings
}
]
},
options: {
scales: {
y: {
beginAtZero: true
}
}
}
});



// ================= PERCENTAGE =================

let total = parent + exit;

let parentPercent = total ? ((parent/total)*100).toFixed(1) : 0;
let exitPercent = total ? ((exit/total)*100).toFixed(1) : 0;

console.log("Parents %:", parentPercent);
console.log("Exit %:", exitPercent);


// ================= TABLE =================

function loadTable(){

let table = document.getElementById("tableData");
table.innerHTML="";

// Parents
parentFeedbacks.forEach((f,i)=>{

table.innerHTML += `
<tr>
<td>${f.name}</td>
<td>${f.email || "-"}</td>
<td>Parent</td>
<td>${f.date}</td>
<td><button onclick="deleteParent(${i})">Delete</button></td>
</tr>
`;

});

// Exit
exitFeedbacks.forEach((f,i)=>{

table.innerHTML += `
<tr>
<td>${f.student}</td>
<td>-</td>
<td>Exit</td>
<td>${f.date}</td>
<td><button onclick="deleteExit(${i})">Delete</button></td>
</tr>
`;

});

}

loadTable();


// ================= DELETE =================

function deleteParent(i){
parentFeedbacks.splice(i,1);
localStorage.setItem("parentFeedbacks", JSON.stringify(parentFeedbacks));
loadTable();
}

function deleteExit(i){
exitFeedbacks.splice(i,1);
localStorage.setItem("exitFeedbacks", JSON.stringify(exitFeedbacks));
loadTable();
}


// ================= PDF REPORT =================

function downloadParentPDF(){

const { jsPDF } = window.jspdf;
let doc = new jsPDF();

let y = 20;

doc.setFontSize(16);
doc.text("Parents Feedback Report",20,y);

y += 10;

parentFeedbacks.forEach((f,i)=>{

doc.setFontSize(10);

doc.text(
`${i+1}. ${f.name} | Student: ${f.student} | Branch: ${f.branch} | Date: ${f.date}`,
20,y
);

y += 8;

if(y > 270){
doc.addPage();
y = 20;
}

});


// ================= ANALYSIS =================

doc.addPage();
y = 20;

doc.setFontSize(14);
doc.text("Analysis",20,y);

y += 10;

doc.setFontSize(10);

doc.text(`Total Parents: ${parent}`,20,y); y+=6;
doc.text(`Total Exit: ${exit}`,20,y); y+=6;
doc.text(`Parents %: ${parentPercent}%`,20,y); y+=6;
doc.text(`Exit %: ${exitPercent}%`,20,y); y+=10;


// ================= ADD GRAPH =================

let canvas = document.getElementById("ratingChart");
let img = canvas.toDataURL("image/png");

doc.addImage(img,"PNG",20,y,160,80);

doc.save("Parents_Report.pdf");

}

function downloadExitPDF(){

const { jsPDF } = window.jspdf;
let doc = new jsPDF();

let y = 20;

doc.setFontSize(16);
doc.text("Exit Student Feedback Report",20,y);

y += 10;

// DETAILS
exitFeedbacks.forEach((f,i)=>{

doc.setFontSize(10);

doc.text(
`${i+1}. ${f.student} | Branch: ${f.branch} | Date: ${f.date}`,
20,y
);

y += 8;

if(y > 270){
doc.addPage();
y = 20;
}

});

// ANALYSIS PAGE
doc.addPage();

doc.setFontSize(14);
doc.text("Analysis",20,20);

doc.setFontSize(10);

doc.text(`Total Exit Students: ${exitFeedbacks.length}`,20,40);

// GRAPH ADD
let canvas = document.getElementById("ratingChart");
let img = canvas.toDataURL("image/png");

doc.addImage(img,"PNG",20,60,160,80);

doc.save("Exit_Report.pdf");

}