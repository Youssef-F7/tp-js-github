function infosEtudiant(nom,note) {
    if ( note>=10 && note <= 20 ) {
        console.log("admis");
    }
    else
        console.log("Ajourne");
}

console.log(infosEtudiant("youssef",17));