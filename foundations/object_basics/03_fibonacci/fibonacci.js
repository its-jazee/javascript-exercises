const fibonacci = function(num) {
    if(num <= 0 || typeof num !== "number" || Number.isNaN(num)){
        return 'OOPS';
    } 
    
    let seq = [0,1];

    for (let i = 2; i <= num; i++){     // use num so then if a number is given, we will for sure get the num's index
        c = seq[i-1] + seq[i-2];
        seq.push(c);
    };

    return seq[num];
};

// Do not edit below this line
module.exports = fibonacci;
