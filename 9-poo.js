//Clase 1
class Numeros {
    suma(a, b){
        return a + b;
    }

    resta(a, b){
        return a - b;
    }

    multiplicar(a, b){
        return a * b;
    }
}

const calc = new Numeros();
console.log(calc.suma(5,3));
console.log(calc.resta(9,2));
console.log(calc.multiplicar(5,7));

//Clase 2
class NumerosParte {
    constructor(m, n){
        this.m = m;
        this.n = n;
    }

    adicion(){
        return this.m + this.n;
    }

    sustraccion(){
        return this.m - this.n;
    }

    producto(){
        return this.m * this.n;
    }
}

const cipher = new NumerosParte(7,2);
console.log(cipher.adicion());
console.log(cipher.sustraccion());
console.log(cipher.producto());