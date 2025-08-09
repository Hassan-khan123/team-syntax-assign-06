let answers = ["down","yellow","monday","earth","january"];
function checkAnswers(){
    let score = 0;
    for(i=1;i<=5;i++){
        let input = document.getElementById("q"+i);
        let userAnswer =input.value.trim().toLowerCase();
        // console.log(userAnswer)
            // let correctAnswer = answers[i - 1].toLowerCase();
            let correctAnswer = answers[i - 1].toLowerCase();

            input.classList.remove("correct");
            input.classList.remove("wrong");
            if(userAnswer === correctAnswer){
                score++;
                input.classList.add("correct")
            }
            else{
                             input.classList.add("wrong")
   
            }



    }
    document.getElementById("score").innerText = "Your score is :"+score+" / 5"
}