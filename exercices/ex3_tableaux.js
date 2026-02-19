const Tab = [12, 8, 15, 10, 7] ;
let sum = 0;
for (let i=0; i<Tab.length; i++){
    sum = sum + Tab[i] ;
}
    moyenne = sum /Tab.length;
console.log(moyenne);

let meilleureNote = Tab[0];
for(let i=1; i<Tab.length; i++) {
   if(meilleureNote<Tab[i]) {
    meilleureNote = Tab[i];
   }
}
console.log(meilleureNote);

let nombreNote = 0;
for(let i=0; i<Tab.length; i++) {
   if(Tab[i]>=10) {
    nombreNote+=1;
   }
}
console.log(nombreNote);