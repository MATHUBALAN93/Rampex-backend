const express = require('express');
const router = express.Router();

const middleware = require('../middleware/authMiddle');
const task = require('../controllers/task.Controllers');

router.post('/', middleware, task.createTask);

router.get('/', middleware, task.getAllTasks);

router.get('/:id', middleware, task.getTaskById);

router.put('/:id', middleware, task.updateTask);

router.delete('/:id', middleware, task.deleteTask);

module.exports = router;
