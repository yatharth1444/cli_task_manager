// app.js
import { ensureStorage, readTasks, writeTasks } from './storage.js';
import { genId, findTaskIndex, formatTask } from './utils.js';

await ensureStorage();

const [,, command, ...args] = process.argv;
console.log(process.argv);

switch (command) {
  case 'add':
    await addTask(args.join(' '));
    break;
  case 'list':
    await listTasks();
    break;
  case 'done':
    await markDone(args[0]);
    break;
  case 'delete':
    await deleteTask(args[0]);
    break;
  case 'edit':
    await editTask(args[0], args.slice(1).join(' '));
    break;
  case 'clear':
    await clearTasks();
    break;
  default:
    printHelp();
}

async function addTask(title) {
  if (!title.trim()) {
    console.log(' Please provide a task title.\nExample: node app.js add "Buy groceries"');
    return;
  }
  const tasks = await readTasks();
  const newTask = {
    id: genId(),
    title,
    createdAt: new Date().toISOString(),
    completed: false,
    completedAt: null,
    priority: 'low'
  };
  tasks.push(newTask);
  await writeTasks(tasks);
  console.log(`✅ Added task: "${title}"`);
}

async function listTasks() {
  const tasks = await readTasks();
  if (tasks.length === 0) {
    console.log('📭 No tasks yet! Add one using: node app.js add "Task title"');
    return;
  }
  console.log('\n📝 Your Tasks:\n');
  tasks.forEach((t, i) => console.log(formatTask(t, i)));
  const done = tasks.filter(t => t.completed).length;
  console.log(`\nTotal: ${tasks.length} | Done: ${done} | Pending: ${tasks.length - done}\n`);
}

async function markDone(idOrIndex) {
  const tasks = await readTasks();
  const idx = findTaskIndex(tasks, idOrIndex);
  if (idx === -1) return console.log(' Task not found.');
  tasks[idx].completed = true;
  tasks[idx].completedAt = new Date().toISOString();
  await writeTasks(tasks);
  console.log(`Marked done: "${tasks[idx].title}"`);
}

async function deleteTask(idOrIndex) {
  const tasks = await readTasks();
  const idx = findTaskIndex(tasks, idOrIndex);
  if (idx === -1) return console.log(' Task not found.');
  const removed = tasks.splice(idx, 1)[0];
  await writeTasks(tasks);
  console.log(` Deleted: "${removed.title}"`);
}

async function editTask(idOrIndex, newTitle) {
  if (!newTitle.trim()) return console.log('Please provide a new title.');
  const tasks = await readTasks();
  const idx = findTaskIndex(tasks, idOrIndex);
  if (idx === -1) return console.log('Task not found.');
  const old = tasks[idx].title;
  tasks[idx].title = newTitle;
  await writeTasks(tasks);
  console.log(` Updated: "${old}" → "${newTitle}"`);
}

async function clearTasks() {
  const tasks = await readTasks();
  if (tasks.length === 0) return console.log('Already empty.');
  await writeTasks([]);
  console.log('Cleared all tasks.');
}

function printHelp() {
  console.log(`
Usage:
  node app.js <command> [args]

Commands:
  add "task"        Add a new task
  list              Show all tasks
  done <id|index>   Mark a task as done
  delete <id|index> Delete a task
  edit <id|index> "new title"  Edit task title
  clear             Remove all tasks

Examples:
  node app.js add "Buy milk"
  node app.js list
  node app.js done 1
  node app.js delete 2
`);
}
