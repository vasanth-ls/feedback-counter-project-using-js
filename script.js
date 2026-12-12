var area=document.getElementById("area");
var counter=document.querySelector(".counter");
var warning=document.querySelector(".warning");
// eippo enna panrom na mind use pannuam texaea la type panra messge javascrit ku theiryathu athu eippo function pannauam antha message therucha nama count count panna mudhiyum athuku eippo antha message venuam so na entha two line code 

area.addEventListener("input",function(){
    let message=area.value
    //eippo nama antha character count the venuam so message.length function
    let count=message.length;
    counter.textContent=count+"/200 Character";
    if(count>=200){
        warning.textContent="Maximum Character Limit is Reached";
    }
    else{
        warning.textContent="";
    }
  //  User one character delete panraanga.
//Ippo enna nadakkuthu?

//Important: Delete pannumbothum input event trigger aagum!

})

