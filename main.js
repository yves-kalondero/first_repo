 import "./style.css";
 //import "./Questions.js"
  const Questions=[
{
    question:'Comment declarer une variable qui ne peut pas etre changer !',
    answers:['const','let','var'],
    correct:'const',
},
{
    question:"Quel est le résultat de l'expression suivante: [] + {} ?",
    answers:['[objet Objet]','{}','0','NaN'],
    correct:'[objet Objet]',
},   
{
   question:"Quelle methode qui transforme une chaîne de caractere en nombre entier ?",
   answers:['parseInt','parseFloat','toString'],
   correct:'parseInt',
},
{
   question:"NaN === NaN returne true ?",
   answers:['Vrai','Faux'],
   correct:'Faux',
},

{
   question:'Quel est le résultat de "2" + 2 en JavaScript ?',
   answers:['4','"22"','22','Erreur'],
   correct:'"22"',
},
{
   question:"Quel est le résultat de typeof NaN ?",
   answers:['NaN','Undefined','number','objet'],
   correct:'number',
},
{
   question:"Les closures permettent à une fonction d'accéder aux variables de sa portée parente.",
   answers:['Vrai','Faux'],
   correct:'Vrai',
},
{
   question:"Comment appelle-t-on une fonction qui s'appelle elle même au cours de son éxécution .",
   answers:['Fonction circulaire','Fonction recursive','Fonction fondamentale' ],
   correct:'Fonction recursive',
},
{
    question:'Quelle Fonction permet de créer un délai en JavaScript ?',
    answers:['delay()','setTimeout()','wait '],
    correct:'setTimeout()',
},
{
   question:"Que retourne Object:is(NaN,NaN) ?",
   answers:['true','false','Undefined','NaN'],
   correct:'true',
},
{
   question:"Object() se comporte exactement comme ===.",
   answers:['Vrai','Faux'],
   correct:'Faux',
},
{
   question:'Quelle sera la sortie de ce code ?:\nconsole.log("5" + 3)\nnconsole.log("5" - 3)',
   answers:['8 et 2','53 et 2','53 et 8','Erreur'],
   correct:'53 et 2',
},
{
   question:"Quelle méthode permet d'ajouter un élément a la fin d'un tableau ?",
   answers:['push()','pop()','shift()','unshift()'],
   correct:'push()',
},
{
   question:'Que fait la fonction suivante:\nsetInterval(maFonction,1000);',
   answers:['Exécute maFonction une seule fois après une seconde','Exécute maFonction chaque seconde','Elle stope maFonction','Elle crée un délai bloquant'],
   correct:'Exécute maFonction chaque seconde',
},
{
   question:"Deux objets ayant les mêmes valeurs sont toujours égaux avec ==.",
   answers:['Vrai','Faux'],
   correct:'Faux',
},
{
   question:"Quelle sera la sortie ?\nlet x = [1 , 2, 3];\nlet y=x;\ny.push(4);\nconsole.log(x);",
   answers:['[1 , 2, 3]','[1 , 2, 3, 4]','undefined','erreur'],
   correct:'[1 , 2, 3, 4]',
},
{
   question:"Comment verifier si une variable a est strictement égale à 10 ?",
   answers:['a = 10','a == 10','a === 10','equals(a,10)'],
   correct:'a === 10',
},
{
   question:"Quelle sera la sortie ?\nconsole.log(type NaN);",
   answers:['"NaN"','"undefined"','"number"','"object"'],
   correct:'"number"',
},
{
    question:"Quel est le résultat de l'expression suivante:0.1 + 0.2 ===0.3 ?",
   answers:['true','false','NaN','Undefined'],
   correct:'false',
},
{
   question:"Les erreurs de précision en JavaScript sont dues au format IEEE 754.",
   answers:['Vrai','Faux'],
   correct:'Vrai',
},
];
const image=["image/info1.jpg","image/info3.jpg","image/info4.jpg"];

const app=document.querySelector(".interface");
const start_bouton=document.querySelector(".start_bouton");
 let i=0;
 setInterval(() => {
    document.body.style.backgroundImage=`url('${image[i]}')`;
        i++;
        if(i===image.length){
            i=0;
        }
 },2000);
 start_bouton.addEventListener("click",startQuiz);
    function startQuiz(){
    let currentQuestion=0;
    let score=0;
    clean();
    displayQuestion(currentQuestion);
    ring();
        function clean(){
        while(app.firstElementChild){
            app.firstElementChild.remove();
        }
        const progress=getProgressBar(Questions.length,currentQuestion);
        app.appendChild(progress);
    }
        
    function displayQuestion(index){
        clean();
        const question=Questions[index];
        if(!question){
            displayFinishMessage();
            return;
        }
        const title=getTitleElement(question.question);
        app.appendChild(title);
        const answersDiv=createAnswers(question.answers);
        app.appendChild(answersDiv);

        const submitButton=getSubmitButton();
        app.appendChild(submitButton);

        submitButton.addEventListener("click",submit)
        app.appendChild(submitButton);
    }
       function displayFinishMessage(){
        app.innerHTML="";       
        const h1=document.createElement("h1");
        h1.innerText=`Bravo ! Score : ${score}/${Questions.length}`;
        const p=document.createElement("p");
        p.innerText="Veux-tu recommencer ?";
        const restart=document.createElement("button");
        restart.innerText="Rejouer le jeu";
        restart.classList.add("restart");
        restart.onclick=()=>{
            score=0;
            currentQuestion=0;
            app.innerHTML="";
            startQuiz();
        };

        app.appendChild(h1);
        app.appendChild(p);
        app.appendChild(restart);
      }
    function submit(){
        const selectedAnswer=app.querySelector('input[name="answer"]:checked');
        if(!selectedAnswer){
            alert("choisis une reponse d'abord!")
            return;
        }
        coupe();
        disableAllAnswers();
        const value=selectedAnswer.value;
        const question=Questions[currentQuestion];
        const isCorrect=question.correct===value;
         if(isCorrect){
            score++;
        }
        
        //const userChoice=selectedAnswer.value;
        showFeedback(isCorrect,question.correct,value);
        const feedback=getFeedbackMessage(isCorrect,question.correct);
        app.appendChild(feedback);
        displayNextQuestionButton()
         //displayFinishMessage();
        }
        function displayNextQuestionButton(){
            const TIMEOUT=4000;
            let remainingTimeout=TIMEOUT;
            app.querySelector("button").remove();

            const nextButton=document.createElement("button");
            nextButton.innerText=`Next ${remainingTimeout/1000}s`;
            nextButton.classList.add("Next");
            app.appendChild(nextButton);
            const interval=setInterval(()=>{
                remainingTimeout-=1000;
                nextButton.innerText=`Next ${remainingTimeout/1000}s`;
            },1000);
            setTimeout(() => {
            displayQuestion(currentQuestion);
        }, remainingTimeout);
        
        const timeout=setTimeout(()=>{
            handleNextQuestion();
        },TIMEOUT);
         const handleNextQuestion=()=>{
            clearInterval(interval);
            clearTimeout(timeout);
            currentQuestion++;
            displayQuestion(currentQuestion);
            ring();
        };
        nextButton.addEventListener("click",()=>{
            handleNextQuestion();
        });
    }
    function showFeedback(isCorrect,correct,answer){
        const correctAnswerId=formatId(correct);
        const correctElement=document.querySelector(`label[for="${correctAnswerId}"]`);
        const selectedAnswerId=formatId(answer);
        const selectedElement=document.querySelector(`label[for="${selectedAnswerId}"]`);
      selectedElement.classList.add("correct");
        correctElement.classList.add(isCorrect ?"correct":"incorrect");
       
    }
    
    function getTitleElement(text){ 
        const title=document.createElement("h3");
        title.innerText=text;
        return title; 
    }
    
    function createAnswers(answers){
        const answersDiv=document.createElement("div");
        answersDiv.classList.add("answer");  
        for(const answer of answers){
            const label=getAnswerElement(answer);
            answersDiv.appendChild(label);
        }
        return answersDiv;
    }
    }
    function formatId(text){
        return text.replaceAll(" ","-").replaceAll('"',"'").toLowerCase();
    }
    function getAnswerElement(text){
        const label=document.createElement("label");
        label.innerText=text;
        const input=document.createElement("input");
        const id=formatId(text);
        input.id=id;
        label.htmlFor=id;
        input.setAttribute("type","radio");
        input.setAttribute("name","answer");
        input.setAttribute("value",text);
        label.appendChild(input);
        return label;
    }
    function getSubmitButton(){
        const submitButton=document.createElement("button");
        submitButton.innerText="Submit";
        submitButton.classList.add("btn-submit")
        return submitButton;
    }
    function getFeedbackMessage(isCorrect,correct){
         const paragraph=document.createElement("p");
        paragraph.innerText=isCorrect
        ?"Bravo ! Tu as eu la bonne reponse":`Desole...mais la bonne reponse etait ${correct}`;
        return paragraph;
    }
    function getProgressBar(max,value){
        const progress=document.createElement("progress");
        progress.setAttribute("max",max);
        progress.setAttribute("value",value);
        return progress;
    }
    function disableAllAnswers(){
        const radioInputs=document.querySelectorAll('input[type="radio"');
        for (const radio of radioInputs){
            radio.disabled=true;
        }
    }
    const quizAudio=new Audio("musique/music1.mp3")
        const finishAudio=new Audio("musique/music2.mp3")

    const ring=()=>{
     quizAudio.currentTime=0;
      quizAudio.play();
   };
   const coupe=()=>{
      quizAudio.pause();
   };
   const fin=()=>{
    //coupe();
    quizAudio.pause();
     finishAudio.play();
   };
   
   
  