function changeTheme(){
    let list = document.body.classList;
    if(list.contains("darkMode")){
        list.remove("darkMode");
    }else{
        list.add("darkMode");
    }
}

