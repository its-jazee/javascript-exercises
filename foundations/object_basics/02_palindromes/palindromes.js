const palindromes = function (word) {
    const chars = word.toLowerCase().split("");
    const filtered = chars.filter((char) => /^[a-zA-Z0-9]$/.test(char) );
    // filter all the characters who is not a to z, A to Z, 0-9

    let isPal = true;
    let j = filtered.length;
    for (let i = 0; i < filtered.length; i++){
        j--;
        if(filtered[i] == filtered[j]){
            isPal = true;
        } else {
            return isPal = false;
        }
    }
    return isPal;
};

// Do not edit below this line
module.exports = palindromes;
