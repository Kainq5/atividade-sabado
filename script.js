const teste = () => {
    const home = document.getElementById("home");
    
    if (home.innerText === "home") {
        home.innerText = "testando";
    } else {
        home.innerText = "home";
    }
};
