const hyraKnapp = document.getElementById("hyra-knapp");
let hyrdasparkcykel = 0;
const hyrdaText = document.getElementById("hyrda-text");
hyraKnapp.addEventListener("click", function() {

    if (hyrdasparkcykel == 1) {
        hyrdaText.innerHTML = "Du har hyrt 1 sparkcykel kan inte hyra mer.";
    }
    else {
        hyrdasparkcykel++;
        hyrdaText.innerHTML = "Du har hyrt " + hyrdasparkcykel + " sparkcyklar.";
    
    }


});


;
