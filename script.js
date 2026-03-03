let currentUser = null;
let saldo = 100;
const symbols = ["🍒","🍋","🐯","💎","7️⃣"];

function register(){
    let user = userInput();
    let pass = passInput();

    if(user && pass){
        localStorage.setItem(user, JSON.stringify({senha: pass, saldo:100, history:[]}));
        msg("Cadastro realizado!");
    }
}

function login(){
    let user = userInput();
    let pass = passInput();
    let data = JSON.parse(localStorage.getItem(user));

    if(data && data.senha === pass){
        currentUser = user;
        saldo = data.saldo;
        showGame();
        loadHistory(data.history);
    } else {
        msg("Login inválido!");
    }
}

function logout(){
    location.reload();
}

function spin(){
    if(saldo < 10){
        resultText("Saldo insuficiente!");
        return;
    }

    saldo -= 10;

    let s1 = randomSymbol();
    let s2 = randomSymbol();
    let s3 = randomSymbol();

    document.getElementById("slot1").innerText = s1;
    document.getElementById("slot2").innerText = s2;
    document.getElementById("slot3").innerText = s3;

    let win = (s1 === s2 && s2 === s3);

    if(win){
        saldo += 100;
        resultText("🔥 JACKPOT +R$100");
        addHistory("GANHOU +100");
    } else {
        resultText("Perdeu -10");
        addHistory("Perdeu -10");
    }

    document.getElementById("saldo").innerText = saldo;
    save();
}

function randomSymbol(){
    return symbols[Math.floor(Math.random()*symbols.length)];
}

function addHistory(text){
    let li = document.createElement("li");
    li.innerText = text;
    document.getElementById("historyList").appendChild(li);
}

function loadHistory(history){
    history.forEach(h => addHistory(h));
}

function save(){
    let data = JSON.parse(localStorage.getItem(currentUser));
    data.saldo = saldo;
    data.history.push(document.getElementById("result").innerText);
    localStorage.setItem(currentUser, JSON.stringify(data));
}

function showGame(){
    document.getElementById("auth").classList.add("hidden");
    document.getElementById("game").classList.remove("hidden");
    document.getElementById("saldo").innerText = saldo;
}

function resultText(text){
    document.getElementById("result").innerText = text;
}

function msg(text){
    document.getElementById("authMsg").innerText = text;
}

function userInput(){
    return document.getElementById("user").value;
}

function passInput(){
    return document.getElementById("pass").value;
}