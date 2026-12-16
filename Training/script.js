// NAVIGATION BR  //


function showTutore(){
    tutore=document.getElementById("tutore").innerHTML;
    document.getElementById("education")
}

// Drop Down Menu //
  const showMenu=document.getElementById("menu");
  function showTutore(){
    showMenu.style.display="grid";
  }
function closeMenu(){
  showMenu.style.display="none";
}
/***** Academic**** */


// Download Bar //




//VIEW PROJECTS //
     const visitProject=document.getElementById("projectPage");
 function viewProject(){
   
    visitProject.style.display ="grid";
    
   }
    
      function closeButton(){
        visitProject.style.display ="none";
     }
 

// Skill Bar //

//Project Bar 

// comment Bar //
function submitComment(){
    let email=document.getElementById("email").value.trim();
    let comment=document.getElementById("textarea").value.trim();
    if(email==""){
    Swal.fire({icon: "warning",
               title: "Empty Email",
                text: "Enter your Email",
                 width:"300px",
                 height:"30px"
               
               });
               return;}

 else if(comment==""){
    Swal.fire({icon: "warning",
               title: "Empty Message",
                text: "Write sonthing before submit",
                 width:"300px",
                 height:"30px",
                 color:"red"
               
               });
               return;}
  else{ Swal.fire({
    icon: "success",  title:"FROM Amare Yimer", text:"Thank You! for your opnion.",
    width:"200px",
    height:"50px"
 });
 document.getElementById("email").value="";
document.getElementById("textarea").value="";
  }
}


//contact Bar


