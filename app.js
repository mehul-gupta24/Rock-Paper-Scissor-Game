let boxes=document.querySelectorAll(".box");
let yourScore=document.querySelector(".yourScore");
let compScore=document.querySelector(".compScore");
let msg=document.querySelector(".msg");
boxes.forEach((box,index)=>{
    box.addEventListener("click",(e)=>{
        const user=index
        const comp=Math.floor(Math.random()*3) //gives the index of box it has selected
        win(user,comp)
    })
})

let yourWin=0;
let compWin=0;
const win=(you,comp)=>{
    if(you==0 && comp==2){
        yourWin++;
        yourScore.innerHTML=yourWin;
        msg.innerText="You Win - Rock crushes Scissor";
    }
    else if(you==2 && comp==1){
        yourWin++;
        yourScore.innerHTML=yourWin;
        msg.innerText="You Win - Scissor tears Paper";
    }
    else if(you==1 && comp==0){
        yourWin++;
        yourScore.innerHTML=yourWin;
        msg.innerText="You Win - Paper holds Stone";
    }
    else {
        compWin++;
        compScore.innerHTML=compWin;
        if(you==comp){
            msg.innerText="It's a Tie";
            return;
        }
        if(comp==0 && you==2){
            msg.innerText="You Lose - Rock crushes Scissor";
        }
        else if(comp==2 && you==1){
            msg.innerText="You Lose - Scissor tears Paper";
        }
        else if(comp==1 && you==0){
            msg.innerText="You Lose - Paper holds Stone";
        }
    }
}