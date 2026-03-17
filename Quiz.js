// console.log("JS Connected");


const questions = [
    {
       question:"What is the  capital of India?" ,
       answers:[
        {text:"Delhi",correct:true},   
        {text:"Kolkata",correct:false},
        {text:"Mumbai",correct:false},
        {text:"Nagpur",correct:false},

       ]
    },
    {
      question:"Which is largest animal in the world?" ,
       answers:[
        {text:"Shark",correct:false},   
        {text:"Blue Whale",correct:true},
        {text:"Elephant",correct:false},
        {text:"Giraffe",correct:false},
       ]
    },
    {
     question:"Which is the smallest country in the world?" ,
       answers:[
        {text:"Vatican city",correct:true},   
        {text:"Bhutan",correct:false},
        {text:"Nepal",correct:false},
        {text:"Shri Lanka",correct:false},
       ]
    },
    {
      question:"Which is the smallest continent in the world?" ,
           answers:[
         {text:"Asia",correct:false},   
         {text:" Australia",correct:true},
         {text:"Arctic",correct:false},
         {text:"Africa",correct:false},
           ]
        },
        {
      question:"Which is largest desert in the world?" ,
      answers:[
       {text:"Kalahari",correct:false},   
       {text:"Gobi desert",correct:false},
       {text:"Sahara",correct:false},
       {text:"Antarctica",correct:true},
               ]
       },
      ];


      const questionElement = document.getElementById("question");
      const answerButtons = document.getElementById("answer-buttons");
      const nextbutton= document.getElementById("next-btn");
      const playAgainbtn = document.getElementById("play-again-btn");

      let currentQuestionIndex = 0;
      let score=0;

       function startQuiz(){
          currentQuestionIndex = 0;
          score = 0;
          nextbutton.innerHTML = "Next";
          showQuestion();
   }
    
       function showQuestion(){
        resetState();

     let currentQuestion= questions[currentQuestionIndex];
     let questionNo = currentQuestionIndex + 1;

     questionElement.innerHTML = questionNo + "." + currentQuestion.question;


      currentQuestion.answers.forEach(answer => {
      const button = document.createElement("button");
      button.innerHTML = answer.text;
      button.classList.add("btn");
      answerButtons.appendChild(button);
        
      if(answer.correct){
      button.dataset.correct = answer.correct;
         
     }

      button.addEventListener("click",selectAnswer);
        
    });
   }

      function resetState(){
         nextbutton.style.display = "none";
      
         while(answerButtons.firstChild){
            answerButtons.removeChild(answerButtons.firstChild);
         }
      } 

     function selectAnswer(e){
      const selectedBtn = e.target;
      const isCorrect = selectedBtn.dataset.correct === "true";

      if(isCorrect){
         selectedBtn.classList.add("correct");
         score++;
      }
      else{
         selectedBtn.classList.add("incorrect");
      }
      Array.from(answerButtons.children).forEach(button =>{
         if(button.dataset.correct === "true"){
            button.classList.add("correct");

         }
         button.disabled = true;
      });

      nextbutton.style.display = "block";

     }

     function showScore(){
      resetState();
      questionElement.innerHTML = `you scored ${score} out of ${questions.length}!`;
      nextbutton.innerHTML = "play again";
      nextbutton.style.display = "block";

     }

     function NextButton(){
      currentQuestionIndex++;
      if(currentQuestionIndex < questions.length){
         showQuestion();
      }
      else{
         showScore();
      }
      
     }
     nextbutton.addEventListener("click",()=>{
      if(currentQuestionIndex < questions.length){
      NextButton();
         
      }
      else{
         startQuiz();
      }
     });

   startQuiz();

         const backButton = document.getElementById("back-btn");
         backButton.addEventListener("click",function(){
         window.location.href = "start.html";
         });


 





























