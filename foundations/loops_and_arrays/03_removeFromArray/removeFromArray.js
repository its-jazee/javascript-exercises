const removeFromArray = function(arr, ...args) {
    // for(const i of args){
    //     for(let j = 0; j<arr.length; j++){
    //         if(i === arr[j]){
    //             arr.splice(j,1);
    //             j--;
    //         }
    //     }
    // }
    // return arr;
    
    return arr.filter(arg => !args.includes(arg));
};

// Do not edit below this line
module.exports = removeFromArray;
