const hyraKnapp = document.getElementById("hyra-knapp");
let hyrdasparkcykel = 0;



const hyrdaText = document.getElementById("hyrda-text");


const antalminuter = document.getElementById("antal-minuter");
const timer = document.getElementById("timer");




let countdownInterval;





function updateTimer(sekunder_kvar) {

     const minuter = Math.floor(sekunder_kvar / 60);
     const sekunder = sekunder_kvar % 60;
     timer.innerHTML = "tid kvar: " + minuter + "min"  +"  "+ sekunder + "sek";

};





hyraKnapp.addEventListener("click", function() {





    if (hyrdasparkcykel == 1 ) {
        hyrdaText.innerHTML = "Du har hyrt 1 sparkcykel kan inte hyra mer.";
    }


   else  if (antalminuter.value >= 1) {
        hyrdasparkcykel++;
        hyrdaText.innerHTML = "Du har hyrt " + hyrdasparkcykel + " sparkcyklar.";
        let sekunder_kvar = antalminuter.value * 60;
        updateTimer(sekunder_kvar);


        countdownInterval = setInterval(function() {
            sekunder_kvar--;
            updateTimer(sekunder_kvar);
          
            

if (sekunder_kvar <= 0) {
clearInterval(countdownInterval);
 hyrdasparkcykel = 0
let betala = antalminuter.value;
hyrdaText.innerHTML = "Din hyra är slut. Du har betalat för " + betala + " kr";

}


    }, 1000);

}


    else {
        hyrdaText.innerHTML = "Ange ett giltigt antal minuter.";
    }


});


;
