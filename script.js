function login(){
let u=document.getElementById("username").value;
let p=document.getElementById("password").value;

if(u==="admin" && p==="1234"){
window.location="dashboard.html";
}else{
document.getElementById("loginError").innerText="Invalid login";
}
}

function logout(){
localStorage.clear();
window.location="HTML.html?msg=logout";
}

function goToResults(){
localStorage.setItem("name",document.getElementById("name").value);
localStorage.setItem("skills",document.getElementById("skills").value);
window.location="results.html";
}

const careerDB={
Frontend_Developer:{skills:["html","css","javascript","react"],critical:["javascript","react"]},
Backend_Developer:{skills:["node","express","python","sql"],critical:["node","sql"]},
Fullstack_Developer:{skills:["html","css","javascript","react","node"],critical:["javascript","node"]},
Data_Analyst:{skills:["python","excel","sql"],critical:["python","sql"]},
AI_Engineer:{skills:["python","machinelearning","tensorflow"],critical:["python","machinelearning"]}
};

function analyzeSkills(){

let name=localStorage.getItem("name")||"User";
let input=(localStorage.getItem("skills")||"").toLowerCase();

if(!input){
document.getElementById("result").innerHTML="No data entered";
return;
}

let userSkills={};

input.split(",").forEach(s=>{
let parts=s.split(":");
userSkills[parts[0].trim()]=parseInt(parts[1])||1;
});

let results=[];

for(let role in careerDB){

let roleSkills=careerDB[role].skills;
let score=0;

roleSkills.forEach(s=>{
if(userSkills[s]) score+=userSkills[s];
});

let percent=Math.round((score/(roleSkills.length*5))*100);
let missing=roleSkills.filter(s=>!userSkills[s]);
let critical=careerDB[role].critical.filter(s=>!userSkills[s]);

results.push({
role:role.replace("_"," "),
score:percent,
placementProbability:percent,
learningVelocity:percent>70?"Fast":percent>40?"Moderate":"Slow",
gapIndex:missing.length,
futureGrowth:percent>70?"High":percent>40?"Medium":"Low",
missing:missing,
critical:critical
});
}

results.sort((a,b)=>b.score-a.score);

displayResults(name,results);
}

function displayResults(name,res){

document.getElementById("reportTitle").innerText=name+"'s Career Report";

let html="";

res.forEach((r,i)=>{

let badge=i===0?'<span class="badge">🏆 Top Recommended</span>':"";

let box=r.critical.length>0
? `<div class="critical-box">🚨 Critical Skill Gap: ${r.critical.join(", ")}</div>`
: `<div class="success-box">✅ No critical skill gaps</div>`;

html+=`
<div class="result-card">

<h3>${i+1}. ${r.role} ${badge}</h3>

<p class="score">Match Score: ${r.score}%</p>

<div class="progress-container">
<div class="progress-bar" style="width:${r.score}%;background:red;"></div>
</div>

<div class="result-line">📊 Placement Probability: ${r.placementProbability}%</div>
<div class="result-line">⚡ Learning Velocity: ${r.learningVelocity}</div>
<div class="result-line">📈 Gap Index: ${r.gapIndex}</div>
<div class="result-line">🚀 Future Growth: ${r.futureGrowth}</div>

<div class="result-line">Missing Skills: ${r.missing.join(", ")}</div>

${box}

</div>
`;
});

document.getElementById("result").innerHTML=html;
}

window.onload=function(){
if(document.getElementById("result")){
analyzeSkills();
}
};