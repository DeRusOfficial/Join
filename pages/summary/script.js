/**
 * Loads all tasks and shows the counts on the summary page
 */
async function initSummary() {
  let data = await getAllData("tasks");
  let tasks = Object.values(data || {});
  renderTaskCounts(tasks);
}

/**
 * Writes all task counts into the metric cards
 * @param {Array} tasks - all tasks from the database
 */
function renderTaskCounts(tasks) {
  setCount("board-count", tasks.length);
  setCount("todo-count", countByStatus(tasks, "todo"));
  setCount("progress-count", countByStatus(tasks, "inprogress"));
  setCount("feedback-count", countByStatus(tasks, "awaitfeedback"));
  setCount("done-count", countByStatus(tasks, "done"));
}

/**
 * Counts the tasks with a specific status
 * @param {Array} tasks - all tasks from the database
 * @param {string} status - status to count, e.g. 'todo'
 * @returns {number} number of tasks with this status
 */
function countByStatus(tasks, status) {
  return tasks.filter((task) => task.status === status).length;
}

/**
 * Writes a number into an element
 * @param {string} id - id of the element
 * @param {number} count - number to show
 */
function setCount(id, count) {
  document.getElementById(id).innerHTML = count;
}

initSummary();
