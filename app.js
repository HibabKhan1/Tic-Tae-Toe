let boxes=document.querySelectorAll(".box");
let resetbtn=document.querySelector("#resetbtn");
let newGameBtn=document.querySelector("#new-btn");
let msgContainer=document.querySelector(".msg-container");
let msg=document.querySelector("#msg");
let turnindicator=document.querySelector("#turn-indicator");


let turn0=true;//playerX,playerO

const winPatterns=[
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6], 
    [3,4,5],
    [6,7,8]
];

const resetGame = () =>{
    turn0=true;
    enabledBoxes();
    msgContainer.classList.add("hide");
};

boxes.forEach((box)=>{
    box.addEventListener("click",()=>{
        console.log("box was clicked");
        if (turn0){
            box.innerText="O";
            turn0=false;
            box.style.color = "#00FFF7";
            box.style.textShadow = "0 0 10px #00FFF7";
            turnindicator.innerText = "Player X turn";
            turnindicator.style.color = "#FF6B6B";

        } else {
            box.innerText="X";
            turn0=true;
            box.style.color = "#FF6B6B";
            box.style.textShadow = "0 0 10px #FF6B6B";
            turnindicator.innerText = "Player O turn";
            turnindicator.style.color = "#00FFF7";
        }
        box.disabled=true;

        checkWinner();
    });
});

const disabledBoxes = () =>{
    for (let box of boxes) {
        box.disabled = true;
    }
};

const enabledBoxes = () =>{
    for (let box of boxes) {
        box.disabled = false;
        box.innerText="";
        box.style.backgroundColor = "#2E2E3E";
        box.style.color = "#FF6B6B";
        box.style.boxShadow = "none";
        box.style.border = "none";
        box.style.fontWeight = "normal";

    }
};

const showWinner=(winner,pattern)=>{
    msg.innerText=`🎉Congratulations! Winner is ${winner}🎉`;
    msgContainer.classList.remove("hide");
    boxes[pattern[0]].style.backgroundColor = "#00FFAB";
    boxes[pattern[1]].style.backgroundColor = "#00FFAB";
    boxes[pattern[2]].style.backgroundColor = "#00FFAB";

    boxes[pattern[0]].style.color = "#1E1E2F";
    boxes[pattern[1]].style.color = "#1E1E2F";
    boxes[pattern[2]].style.color = "#1E1E2F";

    boxes[pattern[0]].style.fontWeight = "bold";
    boxes[pattern[1]].style.fontWeight = "bold";
    boxes[pattern[2]].style.fontWeight = "bold";

    disabledBoxes();
    confetti({
        particleCount: 200,
        spread: 70,
        origin: { y: 0.6 }
    });
};
const showDraw=()=>{
    msg.innerText=`Its a Draw! Try again`;
    msgContainer.classList.remove("hide");
    disabledBoxes();
};
const checkWinner=()=>{
    for (let pattern of winPatterns){
        let pos1Val=boxes[pattern[0]].innerText;
        let pos2Val=boxes[pattern[1]].innerText;
        let pos3Val=boxes[pattern[2]].innerText;

        if (pos1Val != "" && pos2Val != "" && pos3Val != ""){
            if( pos1Val === pos2Val && pos2Val=== pos3Val){
                console.log("winner",pos1Val);
                setTimeout(() => {
                showWinner(pos1Val, pattern);
                }, 500); 
            }else{
            checkDraw();
        }
        }

    }
    
};

const checkDraw=()=>{
    count=0
    for (let box of boxes){
        if(box.innerText!=""){
            count+=1;
        }
        if(count==9){
            showDraw();
        }

    }
}
newGameBtn.addEventListener("click",resetGame);
resetbtn.addEventListener("click",resetGame);

