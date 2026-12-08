const hyraKnapp = document.getElementById("hyra-knapp");
let hyrdasparkcykel = 0;
const hyrdaText = document.getElementById("hyrda-text");
const antalminuter = document.getElementById("antal-minuter");
const timer = document.getElementById("timer");


    let sekunder_kvar = antalminuter.value;
function updateTimer(sekunder_kvar) {sekunder_kvar / 60 


Math.floor(sekunder_kvar / 60);

};



hyraKnapp.addEventListener("click", function() {





    if (hyrdasparkcykel == 1 ) {
        hyrdaText.innerHTML = "Du har hyrt 1 sparkcykel kan inte hyra mer.";
    }
    else if (antalminuter.value >= 1) {
        hyrdasparkcykel++;
        hyrdaText.innerHTML = "Du har hyrt " + hyrdasparkcykel + " sparkcyklar.";
        numer = (antalminuter.value * 60);
        updateTimer(sekunder_kvar);
    }
    else {
        hyrdaText.innerHTML = "Ange ett giltigt antal minuter.";
    }


});


;
