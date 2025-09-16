const options1=document.getElementById("options1");
const options2=document.getElementById("options2");
const options3=document.getElementById("options3");
var answers=0;

function playSoundCorrect() {
    // Create a new Audio object with the path to your sound file
    const audio = new Audio('./video-sound/Correct answer.mp3'); 
    audio.play();
}
function playSoundInCorrect() {
    // Create a new Audio object with the path to your sound file
    const audio = new Audio('./video-sound/Incorrect answer.mp3'); 
    audio.play();
}

function generate_equation(){
    var num1=Math.floor(Math.random() * 13);
     var num2=Math.floor(Math.random() * 13);
      var dummyAnswers1=Math.floor(Math.random() * 13);
       var dummyAnswers2=Math.floor(Math.random() * 13);
      var allAnswers=[];
      var switchAnswers = [];

      dummyAnswers1 = Number.isInteger(dummyAnswers1) ? dummyAnswers1.toString() :dummyAnswers1.toFixed(1);
      dummyAnswers2 = Number.isInteger(dummyAnswers2) ? dummyAnswers2.toString() :dummyAnswers2.toFixed(1);

      answers = (num1 / num2);
      if(Number.isInteger(answers)){
        answers = answers.toString(); //integer -> string//
      }else{
        answers = answers.toFixed(1);
      }

      document.getElementById("num1").innerHTML = num1 ;
      document.getElementById("num2").innerHTML = num2 ;
     

      allAnswers = [answers,dummyAnswers1,dummyAnswers2];

      for(i = allAnswers.length;i--;){
        switchAnswers.push(allAnswers.splice(Math.floor(Math.random() * (i+1)), 1)[0]);

      }
      options1.innerHTML = switchAnswers[0];
       options2.innerHTML = switchAnswers[1];
        options3.innerHTML = switchAnswers[2];
}

options1.addEventListener("click",function(){
    if(options1.innerHTML == answers){
        playSoundCorrect();
        generate_equation();
        
    }else{
        playSoundInCorrect();
    }
});
options2.addEventListener("click",function(){
    if(options2.innerHTML == answers){
        playSoundCorrect();
        generate_equation();
    }else{
        playSoundInCorrect();
    }
});
options3.addEventListener("click",function(){
    if(options3.innerHTML == answers){
        playSoundCorrect();
        generate_equation();
    }else{
       playSoundInCorrect();
    }
});

generate_equation();

        // Toggle Menu for Mobile
        function toggleMenu() {
            document.getElementById("navLinks").classList.toggle("show");
        }
