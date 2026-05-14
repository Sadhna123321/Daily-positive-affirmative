const API_KEY = "";

const btn = document.getElementById("btn");
const jokeText = document.getElementById("Joke");

const generateJoke = async () => {
    jokeText.innerText = "Loading joke ...";

    const prompt = `Tell me a short clean funny joke`;
    
    try{
        const response = await fetch(
            `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?=key=${API_KEY}`,
            {
                method: "POST",
                headers: {
                    "Content-Type":"application/json",
                },

                body:JSON.stringify({
                    contents:[
                        {
                            parts:[
                                {

                                text: prompt
                               }
                            ]
                        }
                    ]
                })
            }
        );
        const data = await response.json();
        console.log(data);
        const joke = data.condidates[0].content.parts[0].text;
        jokeText.innerText = joke;
    } catch(error){
        console.log(error);
        jokeText.innerText = "Failed to fetch joke. Try again";
    }
};

btn.addEventListener("click", generateJoke);