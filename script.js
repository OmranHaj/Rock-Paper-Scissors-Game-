const prompt = require("prompt-sync")() ; 
function GetComputerChoice(){
  let Ch = Math.floor(Math.random() * 3 ) ;
  let st ;   
  if( Ch === 0 ){
    st = "rock"  ; 
  }
  else if ( Ch ===1 ){
    st = "paper" ; 
  }
  else {
    st = "scissors" ; 
  }
  return st ; 
}
function GetHumanChice(){
  return prompt("Enter your choice : ") ; 

} 
var ComuterScore = 0 , HumanScore = 0 ; 
function playRound(){
  var ComputrC = GetComputerChoice() ; 
  var HumanC = GetHumanChice().toLowerCase() ;
  console.log( " Computer choice : " , ComputrC ) ;  
  if( HumanC === ComputrC ){
    console.log( " draw " ) ; 
  }
  else if ( HumanC == "paper" && ComputrC == "scissors"){
    console.log(" you lose :( " ) ; 
    ComuterScore++ ; 

  }
  else if ( HumanC == "scissors" && ComputrC == "rock"){
    console.log(" you lose :( " ) ; 
    ComuterScore++ ; 
    
  }
  else if ( HumanC == "rock" && ComputrC == "paper"){
    console.log(" you lose :( " ) ; 
    ComuterScore++ ; 
    
  }
  else{
    console.log(" you win :) ") ; 
    HumanC++ ; 
  }
  console.log("------") ; 
  
}
for( let i = 0 ; i < 5 ; i ++ ){
  playRound() ; 
} 
if( ComuterScore === HumanScore ){
  console.log(" Final result -->  Draw " ) ;
}
else if( ComuterScore > HumanScore ){
  console.log(" Final result --> You lose :( " ) ;
}
else {
  console.log(" Final result --> You win :) ") ;
}
