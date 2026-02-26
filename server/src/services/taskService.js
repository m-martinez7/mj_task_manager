const fileService = require('./fileService');

class TaskService {
  async createTask(taskData, userId) {
    const tasks = await fileService.readFile('tasks.json');
    
    const newTask = {
      id: await fileService.getNextId('tasks.json'),
      title: taskData.title,
      description: taskData.description || '',
      priority: taskData.priority || 'medium',
      status: taskData.status || 'todo',
      dueDate: taskData.dueDate || null,
      ownerUserId: userId,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    tasks.push(newTask);
    await fileService.writeFile('tasks.json', tasks);
    return newTask;
  }

  async getTasks(userId, filters = {}) {
    const tasks = await fileService.readFile('tasks.json');
    let userTasks = tasks.filter(task => task.ownerUserId === userId);

    if (filters.search) {
      const searchTerm = filters.search.toLowerCase();
      userTasks = userTasks.filter(task => 
        task.title.toLowerCase().includes(searchTerm) ||
        task.description.toLowerCase().includes(searchTerm)
      );
    }

    if (filters.status) {
      userTasks = userTasks.filter(task => task.status === filters.status);
    }

    if (filters.priority) {
      userTasks = userTasks.filter(task => task.priority === filters.priority);
    }

    if (filters.sortBy) {
      userTasks.sort((a, b) => {
        if (filters.sortBy === 'dueDate') {
          return new Date(a.dueDate || '9999-12-31') - new Date(b.dueDate || '9999-12-31');
        } else if (filters.sortBy === 'createdAt') {
          return new Date(b.createdAt) - new Date(a.createdAt);
        }
        return 0;
      });
    }

    return userTasks;
  }

  async getTaskById(taskId, userId) {
    const tasks = await fileService.readFile('tasks.json');
    const task = tasks.find(t => t.id === parseInt(taskId) && t.ownerUserId === userId);
    
    if (!task) {
      throw new Error('Task not found');
    }
    
    return task;
  }

  async updateTask(taskId, updateData, userId) {
    const tasks = await fileService.readFile('tasks.json');
    const taskIndex = tasks.findIndex(t => t.id === parseInt(taskId) && t.ownerUserId === userId);
    
    if (taskIndex === -1) {
      throw new Error('Task not found');
    }

    tasks[taskIndex] = {
      ...tasks[taskIndex],
      ...updateData,
      updatedAt: new Date().toISOString()
    };

    await fileService.writeFile('tasks.json', tasks);
    return tasks[taskIndex];
  }

  async deleteTask(taskId, userId) {
    const tasks = await fileService.readFile('tasks.json');
    const taskIndex = tasks.findIndex(t => t.id === parseInt(taskId) && t.ownerUserId === userId);
    
    if (taskIndex === -1) {
      throw new Error('Task not found');
    }

    const deletedTask = tasks.splice(taskIndex, 1)[0];
    await fileService.writeFile('tasks.json', tasks);
    return deletedTask;
  }

  async getTaskStats(userId) {
    const tasks = await this.getTasks(userId);
    
    const stats = {
      total: tasks.length,
      byStatus: {
        todo: tasks.filter(t => t.status === 'todo').length,
        in_progress: tasks.filter(t => t.status === 'in_progress').length,
        done: tasks.filter(t => t.status === 'done').length
      },
      byPriority: {
        low: tasks.filter(t => t.priority === 'low').length,
        medium: tasks.filter(t => t.priority === 'medium').length,
        high: tasks.filter(t => t.priority === 'high').length
      }
    };

    return stats;
  }
}

module.exports = new TaskService();
