function func(){
    let result=document.getElementById("founc").className=""
    document.getElementById("image").className="hide"
}
function Detail(){
   document.getElementById("detail").className=""
   document.getElementById("detail1").className="hide"
}
function personal(){
    document.getElementById("personal").className=""
    document.getElementById("information").className="hide"
    
}
function sumbit(){
    let names=document.getElementById("name").value;
    let email=document.getElementById("email").value;
    let date=document.getElementById("date").value;

    if(names==""){
        alert("pleas fill name")
    }
    else if(email==""){
        alert("pleas fill email")
    }
    else if(date==""){
        alert("pleas fill date input")
    }
    else if (names=="" &&email=="" && date==""){
        alert("pleas fill form")
    }
    else{
        alert("thank you fill form")
    }
}