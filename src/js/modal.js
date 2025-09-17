let nav = document.getElementsByClassName("header__navigation");
let hero = document.getElementsByClassName("header__hero");
let modal = document.getElementsByClassName("header__modal");
let main = document.getElementsByTagName("main");

function openModal(){
    nav[0].style.display = "none";
    hero[0].style.display = "none";
    main[0].style.display = "none";
    modal[0].style.display = "flex"
}

function closeModal(){
    nav[0].style.display = "flex";
    hero[0].style.display = "flex";
    main[0].style.display = "inherit"
    modal[0].style.display = "none";
}

let loginForm = document.querySelector(".login");
let signUpForm = document.querySelector(".signup");
let formInscriptionText = document.querySelector(".formInscription p");
let formInscriptionButton = document.querySelector(".btnFormInscri")

function switchForm(){
    if(loginForm.style.display !== "none"){
        loginForm.style.display = "none";
        signUpForm.style.display = "flex";
        formInscriptionText.textContent = "Vous avez déjà un compte ? ";
        formInscriptionButton.textContent = "Connecter-vous";
    }else{
        loginForm.style.display = "flex";
        signUpForm.style.display = "none";
        formInscriptionText.textContent = "Vous n'avez pas de compte ?";
        formInscriptionButton.textContent = "Inscrivez-vous";
    }


}