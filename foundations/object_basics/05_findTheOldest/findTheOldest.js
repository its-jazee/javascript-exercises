const findTheOldest = function(people) {
    function age(a,b){
        if(a == undefined){
            const currentYear = new Date().getFullYear();
            return currentYear - b;
        } else {
            return a - b;
        }
    }

    let newPeople = people.map((people) => ({
        name: people.name,
        age: age(people.yearOfDeath, people.yearOfBirth)
    }));

    newPeople = newPeople.sort((a,b) => b.age - a.age);

    return newPeople[0];
};

// Do not edit below this line
module.exports = findTheOldest;
