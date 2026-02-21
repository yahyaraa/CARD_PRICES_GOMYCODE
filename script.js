window.onload = function() {
    let ajouts = document.querySelectorAll(".fa-plus-circle");
    let moins = document.querySelectorAll(".fa-minus-circle");
    let quantities = document.querySelectorAll(".quantity");
    let trash = document.querySelectorAll(".fa-trash-alt");
    let totalElement = document.querySelector(".total");

    // Fonction pour calculer et afficher le prix total
    function calculerPrixTotal() {
        let total = 0;
        let cards = document.querySelectorAll(".card-body");
        
        cards.forEach(card => {
            let quantity = parseInt(card.querySelector(".quantity").textContent);
            let price = parseInt(card.querySelector(".unit-price").textContent);
            total += quantity * price;
        });
        
        totalElement.textContent = total + " $";
    }

    // Ajouter la valeur
    for(let i = 0; i < ajouts.length; i++) {
        ajouts[i].addEventListener("click", function() {
            let val = Number(quantities[i].textContent);
            quantities[i].textContent = val + 1;
            calculerPrixTotal();
        });
    }

    // Décrémenter la valeur 
    for(let i = 0; i < moins.length; i++) {
        moins[i].addEventListener("click", function() {
            let val = Number(quantities[i].textContent);
            if(val > 0) {
                quantities[i].textContent = val - 1;
                calculerPrixTotal();
            }
        });
    }

    // Vider la corbeille - CORRECTION ICI
    for(let i = 0; i < trash.length; i++) {
        trash[i].addEventListener("click", (function(index) {
            return function() {
                quantities[index].textContent = 0;
                calculerPrixTotal();
            };
        })(i));
    }

    // Calcul initial
    calculerPrixTotal();
};