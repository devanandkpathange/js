

function getComputreChoice(){
    let a=Math.random();
    a=Math.ceil(a*3)
    if(a==1)
    {
        console.log("Computer played Rock");
    }
    else if(a==2){
        console.log("Computer played Paper");
    }
    else if(a==3){
        console.log("Computer played Scissors");
    }
    return a;
    
}

function getHumanChoice(){
    console.log("Values and corresponding move : \n\nNumber\tMove\n1\tRock\n2\tPaper\n3\tScissors\n");
    let a=parseInt(prompt("Enter value:"));
    while(a>3)
    {
        console.log("Re-enter: ")
        a=parseInt(prompt("Enter value:"));
    }
    if(a==1)
    {
        console.log("Human played Rock");
    }
    else if(a==2){
        console.log("Human played Paper");
    }
    else if(a==3){
        console.log("Human played Scissors");
    }
    return a;
}

function check(computerChoice,humanChoice){
    if(computerChoice==1 && humanChoice==2){
        console.log("Computer wins!!")
    }
    else if(computerChoice==2 && humanChoice==3){
        console.log("Computer wins!!")
    }
    else if(computerChoice==3 && humanChoice==1){
        console.log("Computer wins!!")
    }
    else if(computerChoice==2 && humanChoice==1){
        console.log("Human wins!!")
    }
    else if(computerChoice==3 && humanChoice==2){
        console.log("Human wins!!")
    }
    else if(computerChoice==1 && humanChoice==3){
        console.log("Human wins!!")
    }
    else{
        let b=getHumanChoice();
        let a=getComputreChoice();
        check(a,b);
    }
}

let humanChoice=getHumanChoice();
let computerChoice=getComputreChoice();

check(computerChoice,humanChoice);