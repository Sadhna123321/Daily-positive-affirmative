const affirmationText = document.getElementById("affirmative");
const newBtn = document.getElementById("newBtn");

const API_KEY = "";

const getAffirmative = async () => {
    affirmationText.innerText = "Loading your positive affirmative...";

    try{
        const response = await fetch(
            `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${API_KEY}`,
             {
                method:"POST",
                headers:{
                    "content-Type":"application/json"
                },
                body: JSON.stringify({
                    contents:[
                        {
                            parts:[
                                {
                                    text:"Give me one short positive affirmative sentence."
                                }
                            ]
                        }
                    ]
                })
             }
        );
        const data = await response.json();
        const affirmative = data.candidates[0].content[0].text;
        affirmationText.innerText = `${affirmation}`;

    } catch(error) {
        console.log(error);
        affirmationText.innerText = "Failed to load affirmative . please try again.";

    }
};

document.addEventListener("DOMContentLoaded",() => {
    getAffirmative();

});

newBtn.addEventListener("click",() => {
    getAffirmative();
});