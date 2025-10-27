// utils.js
export function genId() {
  return Date.now().toString(36) + Math.random().toString(36).substring(2, 7);
}

export function findTaskIndex(tasks, idOrIndex) {
  const index = Number(idOrIndex);
  if (!isNaN(index) && index > 0 && index <= tasks.length) {
    return index - 1;
  }
  return tasks.findIndex(t => t.id === idOrIndex);
}

export function formatTask(task, index) {
  const checkbox = task.completed ? '✅' : '⬜';
  const priorityEmoji = task.priority === 'high' ? '🔥' :
                        task.priority === 'med' ? '⚡' : '💤';
  return `${index + 1}. ${checkbox} ${task.title} (${priorityEmoji})`;
}
