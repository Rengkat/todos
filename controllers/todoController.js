const Todo = require('../models/Todo');

// @route   GET /api/todos
// @access  Private
async function getTodos(req, res) {
  try {
    const todos = await Todo.find({ user: req.user._id }).sort({ createdAt: -1 });
    return res.status(200).json({ todos });
  } catch (err) {
    console.error('Get todos error:', err);
    return res.status(500).json({ message: 'Server error while fetching todos' });
  }
}

// @route   POST /api/todos
// @access  Private
async function createTodo(req, res) {
  try {
    const { title } = req.body;

    if (!title || !title.trim()) {
      return res.status(400).json({ message: 'Todo title is required' });
    }

    const todo = await Todo.create({ title: title.trim(), user: req.user._id });
    return res.status(201).json({ message: 'Todo created', todo });
  } catch (err) {
    console.error('Create todo error:', err);
    return res.status(500).json({ message: 'Server error while creating todo' });
  }
}

// @route   PUT /api/todos/:id
// @access  Private
async function updateTodo(req, res) {
  try {
    const { id } = req.params;
    const { title, completed } = req.body;

    const todo = await Todo.findOne({ _id: id, user: req.user._id });
    if (!todo) {
      return res.status(404).json({ message: 'Todo not found' });
    }

    if (typeof title === 'string') {
      if (!title.trim()) {
        return res.status(400).json({ message: 'Todo title cannot be empty' });
      }
      todo.title = title.trim();
    }

    if (typeof completed === 'boolean') {
      todo.completed = completed;
    }

    await todo.save();
    return res.status(200).json({ message: 'Todo updated', todo });
  } catch (err) {
    if (err.name === 'CastError') {
      return res.status(400).json({ message: 'Invalid todo id' });
    }
    console.error('Update todo error:', err);
    return res.status(500).json({ message: 'Server error while updating todo' });
  }
}

// @route   DELETE /api/todos/:id
// @access  Private
async function deleteTodo(req, res) {
  try {
    const { id } = req.params;

    const todo = await Todo.findOneAndDelete({ _id: id, user: req.user._id });
    if (!todo) {
      return res.status(404).json({ message: 'Todo not found' });
    }

    return res.status(200).json({ message: 'Todo deleted', todo });
  } catch (err) {
    if (err.name === 'CastError') {
      return res.status(400).json({ message: 'Invalid todo id' });
    }
    console.error('Delete todo error:', err);
    return res.status(500).json({ message: 'Server error while deleting todo' });
  }
}

module.exports = { getTodos, createTodo, updateTodo, deleteTodo };
