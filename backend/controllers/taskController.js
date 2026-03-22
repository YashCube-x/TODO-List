const Task = require("../Model/Task");

exports.createTask = async (req, res) => {
  try {
    const task = new Task(req.body); // frontend se jo data aayega usko Task model ke andar daal denge
    const saveTask = await task.save(); // database me save kar denge
    res.status(201).json(saveTask); // frontend ko response me saveTask bhej denge
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
};

exports.getTasks = async (req, res) => {
  try {
    const tasks = await Task.find();
    res.json(tasks);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

//Delete Task
exports.deleteTask = async (req, res) => {
  try {
    const taskDeleted = await Task.findByIdAndDelete(req.params.id);
    if (!taskDeleted) {
      return res.status(404).json({ message: "Task not found" });
    }
    res.json({ message: "Task Deleted Successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update Task
exports.updateTask = async (req, res) => {
  try {
    const taskUpdated = await Task.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    if (!taskUpdated) {
      return res.status(404).json({ message: "Task not found" });
    }
    res.json(taskUpdated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
