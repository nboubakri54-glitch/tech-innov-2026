function mettreEnEvidence() {

    var section = document.getElementById("presentation");

    section.style.color = "green";
    section.style.fontSize = "22px";
    document.body.style.backgroundColor = "#ccffcc";
}

function styleInitial() {

    var section = document.getElementById("presentation");

    section.style.color = "blue";
    section.style.fontSize = "16px";
    document.body.style.backgroundColor = "skyblue";
}

// ربط الأزرار
document.getElementById("btn-js").onclick = mettreEnEvidence;
document.getElementById("btn-reset").onclick = styleInitial;