function speakText(){

    let a=document.getElementById("t1").value;

    if(a.trim()==""){
        alert("Please enter some text.");
        return;
    }

    const msg=new SpeechSynthesisUtterance(a);

    msg.lang="en-US";
    msg.rate=1;
    msg.pitch=1;
    msg.volume=1;

    const container=document.querySelector(".container");

    container.classList.add("speaking");

    msg.onend=function(){

        container.classList.remove("speaking");

    };

    window.speechSynthesis.cancel();

    window.speechSynthesis.speak(msg);

}