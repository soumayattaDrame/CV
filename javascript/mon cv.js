var validation = document.getElementById('bouton_envoi');
var prenom = document.getElementById('prenom');
var prenom_m = document.getElementById('prenom_manquant'); 
validation.addEventListener('click',f_valid);

function f_valid(e){
     if(prenom.validity.valueMissing){
        e.preventDefault();
        prenom_m.textContent = 'Prenom manquant';
        prenom_m.style.color = 'blue';
     }
}