const inputText = document.getElementById("inputText");
const output = document.getElementById("output");
const shift = document.getElementById("shift");
const shiftValue = document.getElementById("shiftValue");
const encryptBtn = document.getElementById("encryptBtn");
const decryptBtn = document.getElementById("decryptBtn");
const charCount = document.getElementById("charCount");
const modeDisplay = document.getElementById("modeDisplay");
const animationArea = document.getElementById("animationArea");
const historyList = document.getElementById("historyList");

let history =
JSON.parse(localStorage.getItem("cipherHistory")) || [];

function renderHistory(){
    historyList.innerHTML="";

    history.forEach(item=>{
        const li=document.createElement("li");
        li.textContent=item;
        historyList.appendChild(li);
    });
}

renderHistory();

shift.addEventListener("input",()=>{
    shiftValue.textContent=shift.value;
});

inputText.addEventListener("input",()=>{
    charCount.textContent=inputText.value.length;
});

function caesarCipher(text,shiftAmount){

    return text.split("").map(char=>{

        if(/[a-z]/i.test(char)){

            const code=char.charCodeAt(0);
            const base=code>=65 && code<=90 ? 65 : 97;

            return String.fromCharCode(
                ((code-base+shiftAmount+26)%26)+base
            );
        }

        return char;

    }).join("");
}

function animateTransformation(original,result){

    animationArea.innerHTML="";

    for(let i=0;i<original.length;i++){

        const div=document.createElement("div");

        div.className="transform";

        div.textContent=
        `${original[i]} → ${result[i] || original[i]}`;

        animationArea.appendChild(div);
    }
}

function saveHistory(mode,text){

    history.unshift(
        `${mode}: ${text.substring(0,50)}`
    );

    if(history.length>10){
        history.pop();
    }

    localStorage.setItem(
        "cipherHistory",
        JSON.stringify(history)
    );

    renderHistory();
}

function typeOutput(text){

    output.textContent="";
    let i=0;

    const typing=setInterval(()=>{

        output.textContent += text[i];

        i++;

        if(i>=text.length){
            clearInterval(typing);
        }

    },20);
}

encryptBtn.addEventListener("click",()=>{

    const result=
    caesarCipher(
        inputText.value,
        Number(shift.value)
    );

    modeDisplay.textContent="Encrypt";

    typeOutput(result);

    animateTransformation(
        inputText.value,
        result
    );

    saveHistory("Encrypt",result);
});

decryptBtn.addEventListener("click",()=>{

    const result=
    caesarCipher(
        inputText.value,
        -Number(shift.value)
    );

    modeDisplay.textContent="Decrypt";

    typeOutput(result);

    animateTransformation(
        inputText.value,
        result
    );

    saveHistory("Decrypt",result);
});

document
.getElementById("copyBtn")
.addEventListener("click",()=>{

    navigator.clipboard.writeText(
        output.textContent
    );

    alert("Copied!");
});

document
.getElementById("themeBtn")
.addEventListener("click",()=>{

    document.body.classList.toggle(
        "light"
    );
});