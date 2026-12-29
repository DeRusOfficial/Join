/**
 * Loads all tasks and shows the metrics on the summary page
 */
async function initSummary() {
  showGreeting();
  let data = await getAllData("tasks");
  let tasks = Object.values(data || {});
  renderTaskCounts(tasks);
  renderNextDeadline(tasks);
}

/**
 * Shows the greeting and remembers that the user has seen it
 */
function showGreeting() {
  setText("greeting", getGreeting(new Date().getHours()) + "!");
  if (sessionStorage.getItem("greetingSeen")) {
    document.getElementById("greeting").classList.add("greeting-seen");
  }
  sessionStorage.setItem("greetingSeen", "true");
}

/**
 * Returns the greeting for the time of day
 * @param {number} hour - current hour from 0 to 23
 * @returns {string} greeting like 'Good morning'
 */
function getGreeting(hour) {
  if (hour >= 5 && hour < 12) {
    return "Good morning";
  }
  if (hour >= 12 && hour < 18) {
    return "Good afternoon";
  }
  return "Good evening";
}

/**
 * Writes all task counts into the metric cards
 * @param {Array} tasks - all tasks from the database
 */
function renderTaskCounts(tasks) {
  setText("board-count", tasks.length);
  setText("todo-count", countByStatus(tasks, "todo"));
  setText("progress-count", countByStatus(tasks, "inprogress"));
  setText("feedback-count", countByStatus(tasks, "awaitfeedback"));
  setText("done-count", countByStatus(tasks, "done"));
  setText("urgent-count", countUrgent(tasks));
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
 * Counts the urgent tasks that are not done yet
 * @param {Array} tasks - all tasks from the database
 * @returns {number} number of open urgent tasks
 */
function countUrgent(tasks) {
  return tasks.filter((task) => task.priority === "urgent" && task.status !== "done").length;
}

/**
 * Shows the next deadline of all open tasks
 * @param {Array} tasks - all tasks from the database
 */
function renderNextDeadline(tasks) {
  let today = new Date().setHours(0, 0, 0, 0);
  let openTasks = tasks.filter((task) => task.dueDate && task.status !== "done");
  let dates = openTasks.map((task) => parseDate(task.dueDate));
  let upcoming = dates.filter((date) => date >= today).sort((a, b) => a - b);
  if (upcoming.length > 0) {
    setText("deadline-date", formatDate(upcoming[0]));
  }
}

/**
 * Turns a date text into a date object
 * @param {string} text - date like '08.01.2027'
 * @returns {Date} date object
 */
function parseDate(text) {
  let [day, month, year] = text.split(".");
  return new Date(year, month - 1, day);
}

/**
 * Formats a date for the summary page
 * @param {Date} date - date to format
 * @returns {string} date like 'January 8, 2027'
 */
function formatDate(date) {
  return date.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
}

/**
 * Writes a text or number into an element
 * @param {string} id - id of the element
 * @param {string|number} text - content to show
 */
function setText(id, text) {
  document.getElementById(id).innerHTML = text;
}

initSummary();