       

    
      
     

const startBtn = document.getElementById("startQuiz");
const goBackBtn = document.getElementById("goBack");

   startBtn.addEventListener("click", function () {
    window.location.href = "Quiz.html";
});


 const arrow = document.getElementById("backArrow");
 arrow.addEventListener("click",function(){
 window.location.href = "index.html";
 });