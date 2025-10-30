//Database model for animals
let animals = [
    { id: 1, name: "Simba", species: "Lion", age: 5 }
];

// Function to get all animals
function getAllAnimals() {
    let allAnimals = animals;
    return allAnimals;
}

//console.log(getAllAnimals());

//Function to add a new animal
function createAnimal(animal) {
    animals.push(animal);
    return animal;
}

//console.log(addAnimal({ id: 2, name: "Manny", species: "Elephant", age: 10 }));

//Function to update an existing animal
function updateAnimal(id, updatedAnimal) {
    let index = animals.findIndex(animal => animal.id === id);
    if (index !== -1) {
        animals[index] = { id, ...updatedAnimal };
        return animals[index];
    } else {
        return null;
    }
}

//console.log(updateAnimal(1, { name: "Simba", species: "Lion", age: 6 }));

//Function to delete an animal
function deleteAnimal(id) {
    let index = animals.findIndex(animal => animal.id === id);
    if (index !== -1) {
        let deletedAnimal = animals.splice(index, 1);
        return deletedAnimal[0];
    } else {
        return null;
    }
}

//console.log(deleteAnimal(2));

module.exports = {
    getAllAnimals,
    createAnimal,
    updateAnimal,
    deleteAnimal
};