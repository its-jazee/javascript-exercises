const sumAll = function(a,b) {
    let total = 0;
    let c = a;

    // pls learn how to google shit bro.
    if ((b < 0) || (a <0) || (typeof a !== 'number') || (typeof b !== 'number') || (a%1 !== 0) || (b%1 !== 0)){
        return 'ERROR';
    } else {
        if (b<a){
        a = b;
        b = c;
        }

        for(let i = a; i <= b; i++){
            total += a;
            a += 1;
        }
        return total;

    }
};

// Do not edit below this line
module.exports = sumAll;
