let plate1 = document.getElementsByClassName("plate1");
let plate2 = document.getElementsByClassName("plate2");
let plate3 = document.getElementsByClassName("plate3");

function breakfast(){
    plate1[0].src = "./img/menu/menu-item-4.png";
    plate1[1].innerText = "$8,99";

    plate2[0].src = "./img/menu/menu-item-5.png";
    plate2[1].innerText = "$14,95";

    plate3[0].src = "./img/menu/menu-item-6.png";
    plate3[1].innerText = "$14,95";
}

function starter(){
    plate1[0].src = "./img/menu/menu-item-1.png";
    plate1[1].innerText = "$14,95";

    plate2[0].src = "./img/menu/menu-item-2.png";
    plate2[1].innerText = "$8,99";

    plate3[0].src = "./img/menu/menu-item-3.png";
    plate3[1].innerText = "$8,99";

}

function lunch(){
    plate1[0].src = "./img/menu/menu-item-2.png";
    plate1[1].innerText = "$8,99";

    plate2[0].src = "./img/menu/menu-item-6.png";
    plate2[1].innerText = "$14,95";

    plate3[0].src = "./img/menu/menu-item-1.png";
    plate3[1].innerText = "$14,95";
}

function dinner(){
    plate1[0].src = "./img/menu/menu-item-3.png";
    plate1[1].innerText = "$8,99";

    plate2[0].src = "./img/menu/menu-item-5.png";
    plate2[1].innerText = "$14,95";

    plate3[0].src = "./img/menu/menu-item-4.png";
    plate3[1].innerText = "$8,99";
}

