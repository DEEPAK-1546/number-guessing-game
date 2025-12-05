let a =Math.ceil(Math.random()*100);

function checked(){
    let b=document.getElementById('input').value;
    if (a==b){
        alert("you won");
    }
    else if(a>b){
        alert("GUESS HIGH NUMBER")

    }
    else{
        alert("GUESS LOWER")}
        
}

