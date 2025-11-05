//Exercice 1
var x = 5;
let y = 10; 
const z = 15;

 //x = 20;//
 //y = 25;//
 //z = 30;//

 // L'erreur c'est que let n'accepte pas deux variables avec le même nom de la variable le contraire de var qui accepte de nommée des variables avec le même nom mais il prend seulement la première valeur//
 
 //Exercice 2
 function testScop(){
if(true){
    var a = "var visible partout";
    var  b = "let visible ici seulement";
}
    console.log(a);

    console.log(b);//Les variables déclarées avec (let) ont une portée de bloc (block scope) elles ne sont visibles que dans le bloc //


 }
 testScop();

 //Exercice 3
 function sayHello(name) {
  return Bonjour ${name}; //  Fonction classique
}

const sayHelloArrow = (name) => Bonjour ${name}; // Fonction fléchée

console.log(sayHello("Khadija"));
console.log(sayHelloArrow("Khadija"));
// Les deux fonctions ont le même résultat La différence est que la fonction classique possède son propre this tandis que la fonction fléchée est plus courte ne crée pas de this propre//


//Exercice 4
const person = {
  name: "Sara",
  sayHello: function () {
    console.log("Bonjour " + this.name);
  },
  sayHelloArrow: () => {
    console.log("Bonjour " + this.name);
  },
};

person.sayHello();
person.sayHelloArrow();



import message, { PI, carre } from "./mathUtils.js";

message(); // 📘 Module mathUtils chargé !
console.log("PI =", PI);
console.log("Carré de 5 =", carre(5));



//Exercice 11
const name = "Nadia";
const hour = new Date().getHours();
console.log(Bonjour ${name}, il est ${hour}h);