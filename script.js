/* ==================
    RANDOM QUOTE
================== */

async function getQuote() {
    try {
        /*==================
            Image Portion   
        ===================*/
        const img = document.getElementById("img")
        img.src = `http://picsum.photos/600/300?${Date.now()}`// change image src

        /*==================
            Quote Portion   
        ===================*/
        
        const text = document.getElementById("customText")
        text.value = "Loading..."

        const res = await fetch('https://dummyjson.com/quotes/random');
        const data = await res.json();

        console.log(data);
        text.value = `${data.quote} - ${data.author}`//change textarea value
    } catch (err) {
        console.log(err);
    }
}
getQuote()

function loadVoices(){

    const select = document.getElementById("voiceSelect");
    select.innerHTML = "";

    const voices = speechSynthesis.getVoices();

    console.log("Voices" + voices)
    voices.forEach((v, i) => {

        const option = document.createElement("option");

        let gender = v.name.toLowerCase().includes("female") ? "♀️ Female"
                    : v.name.toLowerCase().includes("male") ? "♂️ Male"
                    : "🎧 Neutral";

        option.value = i;
        option.textContent = `${gender} - ${v.name}`;

        select.appendChild(option);
    });

    selectedVoice = voices[0] || null;

    select.onchange = () => {
        selectedVoice = voices[select.value];
    };
}

function speak(){  
   
    const textarea = document.getElementById("customText");
    const text = textarea.value;

    speechSynthesis.cancel();

    const utter = new SpeechSynthesisUtterance(text);

    const voices = speechSynthesis.getVoices();

    if (selectedVoice) {
        utter.voice = selectedVoice;
    } else if (voices.length > 0) {
        utter.voice = voices[0];
    }

    utter.rate = 1;
    utter.pitch = 1;
    utter.volume = 1;

    speechSynthesis.speak(utter);
}

function pauseSpeech(){ speechSynthesis.pause(); }
function resumeSpeech(){ speechSynthesis.resume(); }
function stopSpeech(){ speechSynthesis.cancel(); }
speechSynthesis.onvoiceschanged = loadVoices;
 