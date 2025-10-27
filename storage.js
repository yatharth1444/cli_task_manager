// storage.js
import { promises as fs } from 'fs';
import path from 'path';

const TASKS_FILE = path.resolve('./tasks.json');

export async function ensureStorage() {
  try {
    await fs.access(TASKS_FILE);
  } catch {
    await fs.writeFile(TASKS_FILE, '[]', 'utf-8');
  }
}

export async function readTasks() {
  try {
    const data = await fs.readFile(TASKS_FILE, 'utf-8');
    return JSON.parse(data);
  } catch (err) {
    console.error('Error reading tasks.json:', err.message);
    return [];
  }
}

export async function writeTasks(tasks) {
  try {
    await fs.writeFile(TASKS_FILE, JSON.stringify(tasks, null, 2), 'utf-8');
  } catch (err) {
    console.error('Error writing to tasks.json:', err.message);
  }
}
