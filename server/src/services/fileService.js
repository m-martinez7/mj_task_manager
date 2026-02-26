const fs = require('fs').promises;
const path = require('path');

class FileService {
  constructor() {
    this.dataDir = path.join(__dirname, '../../data');
  }

  async readFile(filename) {
    try {
      const filePath = path.join(this.dataDir, filename);
      const data = await fs.readFile(filePath, 'utf8');
      return JSON.parse(data);
    } catch (error) {
      if (error.code === 'ENOENT') {
        return [];
      }
      throw error;
    }
  }

  async writeFile(filename, data) {
    const filePath = path.join(this.dataDir, filename);
    await fs.writeFile(filePath, JSON.stringify(data, null, 2));
  }

  async getNextId(filename) {
    const items = await this.readFile(filename);
    return items.length > 0 ? Math.max(...items.map(item => item.id)) + 1 : 1;
  }
}

module.exports = new FileService();
