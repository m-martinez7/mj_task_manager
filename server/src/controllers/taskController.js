const Joi = require('joi');
const taskService = require('../services/taskService');

const createTaskSchema = Joi.object({
  title: Joi.string().min(1).max(100).required(),
  description: Joi.string().max(500).optional(),
  priority: Joi.string().valid('low', 'medium', 'high').optional(),
  status: Joi.string().valid('todo', 'in_progress', 'done').optional(),
  dueDate: Joi.date().iso().optional()
});

const updateTaskSchema = Joi.object({
  title: Joi.string().min(1).max(100).optional(),
  description: Joi.string().max(500).optional(),
  priority: Joi.string().valid('low', 'medium', 'high').optional(),
  status: Joi.string().valid('todo', 'in_progress', 'done').optional(),
  dueDate: Joi.date().iso().optional()
});

class TaskController {
  async createTask(req, res) {
    try {
      const { error, value } = createTaskSchema.validate(req.body);
      if (error) {
        return res.status(400).json({ error: error.details[0].message });
      }

      const task = await taskService.createTask(value, req.user.userId);
      res.status(201).json(task);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }

  async getTasks(req, res) {
    try {
      const filters = {
        search: req.query.search,
        status: req.query.status,
        priority: req.query.priority,
        sortBy: req.query.sortBy
      };

      const tasks = await taskService.getTasks(req.user.userId, filters);
      res.json(tasks);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async getTaskById(req, res) {
    try {
      const task = await taskService.getTaskById(req.params.id, req.user.userId);
      res.json(task);
    } catch (error) {
      if (error.message === 'Task not found') {
        return res.status(404).json({ error: error.message });
      }
      res.status(500).json({ error: error.message });
    }
  }

  async updateTask(req, res) {
    try {
      const { error, value } = updateTaskSchema.validate(req.body);
      if (error) {
        return res.status(400).json({ error: error.details[0].message });
      }

      const task = await taskService.updateTask(req.params.id, value, req.user.userId);
      res.json(task);
    } catch (error) {
      if (error.message === 'Task not found') {
        return res.status(404).json({ error: error.message });
      }
      res.status(400).json({ error: error.message });
    }
  }

  async deleteTask(req, res) {
    try {
      const task = await taskService.deleteTask(req.params.id, req.user.userId);
      res.json({ message: 'Task deleted successfully', task });
    } catch (error) {
      if (error.message === 'Task not found') {
        return res.status(404).json({ error: error.message });
      }
      res.status(500).json({ error: error.message });
    }
  }

  async getTaskStats(req, res) {
    try {
      const stats = await taskService.getTaskStats(req.user.userId);
      res.json(stats);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
}

module.exports = new TaskController();
