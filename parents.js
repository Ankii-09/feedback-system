
// ⭐ STAR RATING FIX
let stars = document.querySelectorAll(".stars span")
let rating = 0

stars.forEach((star, index) => {

star.addEventListener("click", () => {

rating = index + 1

stars.forEach((s, i) => {

if (i < rating) {
s.classList.add("active")
} else {
s.classList.remove("active")
}

})

})

})


// TOTAL QUESTIONS
let totalQuestions = 10


// FORM SUBMIT
document.getElementById("parentForm").addEventListener("submit", function (e) {

e.preventDefault()

let name = document.getElementById("name")
let student = document.getElementById("student")
let branch = document.getElementById("branch")

let inputs = [name, student, branch]

let valid = true

// INPUT CHECK
inputs.forEach(input => {

if (input.value === "") {
input.style.border = "2px solid red"
valid = false
} else {
input.style.border = "1px solid #ccc"
}

})


// QUESTIONS CHECK
for (let i = 1; i <= totalQuestions; i++) {

let ans = document.querySelector(`input[name="q${i}"]:checked`)

if (!ans) {
alert("Please answer all questions")
valid = false
break
}

}


// STAR CHECK
if (rating === 0) {
alert("Please give rating")
valid = false
}


// SAVE DATA
if (valid) {

let feedback = {
name: name.value,
student: student.value,
branch: branch.value,
rating: rating,
date: new Date().toLocaleDateString()
}

let feedbacks = JSON.parse(localStorage.getItem("parentFeedbacks")) || []

feedbacks.push(feedback)

localStorage.setItem("parentFeedbacks", JSON.stringify(feedbacks))

alert("✅ Feedback Submitted Successfully!")

displayReviews()

document.getElementById("parentForm").reset()

stars.forEach(s => s.classList.remove("active"))

rating = 0

}

})


// DISPLAY REVIEWS
function displayReviews() {

let list = document.getElementById("reviewList")

list.innerHTML = ""

let feedbacks = JSON.parse(localStorage.getItem("parentFeedbacks")) || []

feedbacks.forEach(f => {

let div = document.createElement("div")

div.className = "review-card"

div.innerHTML = `
<h3>${f.name}</h3>
<p>⭐ ${f.rating}/5</p>
<small>${f.date}</small>
`

list.appendChild(div)

})

}

// LOAD ON START
displayReviews()