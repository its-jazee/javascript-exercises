const getTheTitles = function(arr) {
    let newArr = [];
    for(let arrs of arr){
        newArr.push(arrs.title);
    }
    return newArr;
};

// Do not edit below this line
module.exports = getTheTitles;
