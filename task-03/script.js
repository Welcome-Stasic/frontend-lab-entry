let tasks = [
  { id: 1, title: "Умыться", done: false },
  { id: 2, title: "Покушать", done: false },
  { id: 3, title: "Одеться", done: false },
  { id: 4, title: "Выйти", done: false },
  { id: 5, title: "Прийти", done: false },
  { id: 6, title: "Покушать", done: false },
  { id: 7, title: "Cпать", done: false },
];

function addTask(list, title) {
  const maxId = Math.max(...list.map((task) => task.id));
  const newTask = {
    id: maxId + 1,
    title: title,
    done: false,
  };
  return [...list, newTask];
}

function toggleTask(list, id) {
  return list.map((task) =>
    task.id === id ? { ...task, done: !task.done } : task
  );
}

function removeTask(list, id) {
  return list.filter((task) => task.id !== id);
}

function stats(list) {
  const total = list.length;
  const done = list.filter((task) => task.done).length;
  const active = total - done;

  return { total, done, active };
}

// Демонстрация в консоли так как врмени мало делать с рендером в html
console.log("Исходный массив задач:");
console.log(tasks);

console.log("\n1. addTask:");
const newTasks = addTask(tasks, "Проснуться");
console.log("Новый массив после добавления новой задачи:");
console.log(newTasks);

console.log("\n2. toggleTask:");
const toggledTasks = toggleTask(tasks, 3);
console.log("Массив после переключения статуса задачи с id=3:");
console.log(toggledTasks);

console.log("\n3. removeTask:");
const removedTasks = removeTask(tasks, 2);
console.log("Массив после удаления задачи с id=2:");
console.log(removedTasks);

console.log("\n4. stats:");
const statistic = stats(tasks);
console.log("Статистика по задачам:");
console.log(statistic);

let updatedTasks = addTask(tasks, "Уснуть обратно");
updatedTasks = toggleTask(updatedTasks, 8);
updatedTasks = removeTask(updatedTasks, 5);

console.log("Статистика по обновленному списку:");
console.log(stats(updatedTasks));
