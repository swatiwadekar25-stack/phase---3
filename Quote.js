    
    let quote =  document.querySelector('#quote') 
    let  btnGenerate  =  document.querySelector('#btnGenerate')
    
    const quotes = [
          "Dream big, but start small and act daily.",
          "Success begins with self-belief and consistent effort.",
          "Every small step today builds a stronger tomorrow.",
          "Stay patient; growth takes time and dedication.",
          "Discipline is choosing what you want most.",
          "Hard work beats talent when talent avoids effort.",
          "Mistakes are proof that you are trying.",
          "Progress matters more than perfection.",
          "Confidence grows when you face your fears.",
          "Stay focused on goals, not distractions.",
         "Your mindset shapes your future.",
         "Learn from yesterday, improve today, succeed tomorrow.",
         "Consistency turns ordinary actions into extraordinary results.",
         "Be stronger than your excuses.",
         "Growth starts outside your comfort zone.",
         "Small improvements every day create big results.",
         "Believe in yourself even when others don’t.",
         "Action is the foundation of all success.",
         "Challenges make you wiser and stronger.",
         "Success is built on daily habits.",
         "Stay humble while chasing big dreams.",
         "Fear disappears when you take action.",
         "Focus on solutions, not problems.",
         "You become what you repeatedly do.",
         "Push yourself because no one else will.",
         "Effort today creates opportunity tomorrow.",
         "Stay calm and trust your journey.",
         "Courage begins with one brave decision.",
         "Your only limit is your mindset.",
         "Keep learning; knowledge builds confidence.",
         "Don’t wait for opportunity, create it.",
         "Difficult roads often lead to beautiful destinations.",
         "Believe in progress, not quick results.",
         "Stay positive even during tough times.",
         "Hard times teach the best lessons.",
         "Turn your failures into valuable lessons.",
         "Success comes to those who never quit.",
         "Focus on becoming better, not famous.",
         "Stay disciplined when motivation fades.",
         "Every expert was once a beginner.",
         "Keep going even when it feels hard.",
         "Strong habits create a strong future.",
         "Work quietly and let results speak.",
         "Dreams require effort, patience, and courage.",
         "Stay grateful for how far you’ve come.",
         "Be proud of your daily progress.",
         "Growth happens step by step.",
         "Stay determined and trust yourself.",
         "Success is a journey, not a destination.",
         "Your future depends on what you do today."
      ];

    btnGenerate.addEventListener('click',setQuote)

    function setQuote(){
    let index=Math.floor(Math.random() * quotes.length)
    quote.innerHTML= quotes[index]

    }

    let GoBackButton = document.getElementById("btnGo_Back");
    GoBackButton.addEventListener("click",function(){
    window.location.href = "index.html";

     });