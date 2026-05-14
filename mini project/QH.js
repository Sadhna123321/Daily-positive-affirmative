const API_KEY = "AIzaSyDtrqYDtZQz24LfWz12uH97ACvU4XWWhHg";

const topicInput = document.getElementById("topicInput");
const quizBtn = document.getElementById("quizBtn");

const questionText = document.getElementById("question");
const answerText = document.getElementById("answer");

const generateQuiz = async() => {
    let topic = topicInput.value;

    if(topic === ""){
        alert("Please enter a topic");
        return;
    }
    questionText.innerText = "Loading question...";
    answerText.innerText = "Loading answer...";

    const prompt = `
    Give me :
    1 simple question 
    and its answer
    about ${topic}.
    
    Format:
    Question: ...
    Answer: ...
    `;

    try{
        const response = await fetch(
            `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${API_KEY}`,
            {
            method: "POST",
            headers:{
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                contents:[
                    {
                        parts:[
                            {
                                text:prompt
                            }
                         ]
                    }
                ]
             })
            }
        );
        const data = await response.json();
        console.log(data);
        const text = data.candidates[0].content.parts[0].text;

        const lines = text.split("\n");

        let [questionLine, answerLine] = lines;

        questionText.innerText = questionLine.replace("Question:", "").trim();

        answerText.innerText = answerLine.replace("Answer:","").trim();
    }
    catch(error){
        console.log(error);
        questionText.innerText = "Failed to load question.";
        answerText.innerText = "Failed to load answer.";
    }
};

quizBtn.addEventListener("click",generateQuiz);