// backend/models/developerModel.js
const path = require('path');
const fileHandler = require('../utils/fileHandler');

const DATA_FILE = process.env.DATA_FILE || path.join(__dirname, '..', 'developers.json');

async function getAll() {
  return fileHandler.readJson(DATA_FILE);
}

async function save(developer) {
  const list = await getAll();
  list.unshift(developer); // newest first
  await fileHandler.writeJson(DATA_FILE, list);
  return developer;
}

module.exports = { getAll, save };
