const animalModel = require('../models/animalModel');

exports.getAllAnimals = (req, res, next) => {
    const animals = animalModel.getAllAnimals();
    res.json(animals);
};

exports.createAnimal = (req, res, next) => {
    //Extract data from request body
    const { name, species, age } = req.body;
    //Validation
    if (typeof name !== 'string' || name.trim().length < 2) {
        return res.status(400).json({ error: "Name must be at least 2 letters" });
    }
    if (!['Lion', 'Tiger', 'Bear', 'Elephant', 'Giraffe'].includes(species)) {
        return res.status(400).json({ error: "Invalid species" });
    }
    if (isNaN(age) || age < 0) {
        return res.status(400).json({ error: "Age must be a number" });
    }
    //Create new animal if validation passes
    const data = { name, species, age };
    const newAnimal = animalModel.createAnimal(data);
    res.json(newAnimal);
};

exports.updateAnimal = (req, res, next) => {
    const id = parseInt(req.params.id);
    const data = req.body;
    const updatedAnimal = animalModel.updateAnimal(id, data);

    if (updatedAnimal === null) {
        return res.status(404).json({ message: 'Animal not found' });
    } else {
    res.json(updatedAnimal);
    }
};

exports.deleteAnimal = (req, res, next) => {
    const id = parseInt(req.params.id);
    const deletedAnimal = animalModel.deleteAnimal(id);

    if (deletedAnimal === null) {
        return res.status(404).json({ message: 'Animal not found' });
    } else {
    res.json(deletedAnimal);
    }
};