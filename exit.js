let questions=[
"Ease of admission",
"Infrastructure",
"Canteen",
"Washroom",
"Library",
"Hostel",
"Placement",
"Grievance",
"Curriculum",
"Practical",
"Labs",
"Activities",
"Teacher Bonding"
]

let container=document.getElementById("questions")

questions.forEach((q,i)=>{

let div=document.createElement("div")

div.innerHTML=`
<label>${i+1}. ${q}</label>

<div class="radio-group">
<label><input type="radio" name="q${i}" value="4"> Excellent</label>
<label><input type="radio" name="q${i}" value="3"> Very Good</label>
<label><input type="radio" name="q${i}" value="2"> Good</label>
<label><input type="radio" name="q${i}" value="1"> Average</label>
</div>
`

container.appendChild(div)

})


// STAR

let stars=document.querySelectorAll(".stars span")
let rating=0

stars.forEach((s,i)=>{
s.onclick=()=>{
rating=i+1
stars.forEach((x,j)=>{
x.classList.toggle("active",j<rating)
})
}
})


// PROGRESS

document.addEventListener("change",()=>{

let total=questions.length
let count=0

for(let i=0;i<total;i++){
if(document.querySelector(`input[name="q${i}"]:checked`)){
count++
}
}

document.getElementById("progressBar").style.width=(count/total)*100+"%"

})


// SUBMIT

document.getElementById("exitForm").addEventListener("submit",function(e){

e.preventDefault()

let student=document.getElementById("student").value
let passout=document.getElementById("passout").value
let branch=document.getElementById("branch").value

if(student==""||passout==""||branch==""){
alert("Fill all details")
return
}

let score=0

for(let i=0;i<questions.length;i++){

let val=document.querySelector(`input[name="q${i}"]:checked`)

if(!val){
alert("Answer all questions")
return
}

score+=parseInt(val.value)

}

let avg=(score/questions.length).toFixed(2)

let data=JSON.parse(localStorage.getItem("exitData"))||[]

let obj={
student,branch,avg,date:new Date().toLocaleDateString()
}

data.push(obj)

localStorage.setItem("exitData",JSON.stringify(data))

displayReviews()

alert("Submitted Successfully")

document.getElementById("exitForm").reset()
document.getElementById("progressBar").style.width="0%"
stars.forEach(s=>s.classList.remove("active"))

})


// SHOW REVIEWS

function displayReviews(){

let list=document.getElementById("reviewList")
list.innerHTML=""

let data=JSON.parse(localStorage.getItem("exitData"))||[]

data.forEach(d=>{

let div=document.createElement("div")

div.className="review-card"

div.innerHTML=`
<h3>${d.student}</h3>
<p>Branch: ${d.branch}</p>
<p>Score: ${d.avg}</p>
<p>${d.date}</p>
`

list.appendChild(div)

})

}

displayReviews()