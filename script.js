
const currentDay = document.getElementById("currentDay");
const taskName = document.getElementById("taskName");
const targetHours = document.getElementById("targetHours");
const taskDetails = document.getElementById("taskDetails");
const addButton = document.getElementById("addButton");
const taskList = document.getElementById("taskList");
const mondayBtn = document.getElementById("mondayBtn");
const tuesdayBtn = document.getElementById("tuesdayBtn");
const wednesdayBtn = document.getElementById("wednesdayBtn");
const thursdayBtn = document.getElementById("thursdayBtn");
const fridayBtn = document.getElementById("fridayBtn");
const saturdayBtn = document.getElementById("saturdayBtn");
const sundayBtn = document.getElementById("sundayBtn");
const weeklyButton = document.getElementById("weeklyButton");
const monthlyButton = document.getElementById("monthlyButton");
const graph = document.getElementById("graph");

let selectedDay = "Monday";

let mondayTasks = [];
let tuesdayTasks = [];
let wednesdayTasks = [];
let thursdayTasks = [];
let fridayTasks = [];
let saturdayTasks = [];
let sundayTasks = [];

let mondayProgress = 0;
let tuesdayProgress = 0;
let wednesdayProgress = 0;
let thursdayProgress = 0;
let fridayProgress = 0;
let saturdayProgress = 0;
let sundayProgress = 0;

mondayBtn.addEventListener("click", function() {
    changeDay("Monday");
});

tuesdayBtn.addEventListener("click", function() {
    changeDay("Tuesday");
});

wednesdayBtn.addEventListener("click", function() {
    changeDay("Wednesday");
});

thursdayBtn.addEventListener("click", function() {
    changeDay("Thursday");
});

fridayBtn.addEventListener("click", function() {
    changeDay("Friday");
});

saturdayBtn.addEventListener("click", function() {
    changeDay("Saturday");
});

sundayBtn.addEventListener("click", function() {
    changeDay("Sunday");
});

addButton.addEventListener("click", addTask);

weeklyButton.addEventListener("click", showWeeklyGraph);

monthlyButton.addEventListener("click", showMonthlyGraph);

function changeDay(day) {
    selectedDay = day;
    currentDay.innerHTML = day;
    taskList.innerHTML = "";
    if (day == "Monday") {
        showTasks(mondayTasks);
    }

    else if (day == "Tuesday") {
        showTasks(tuesdayTasks);
    }

    else if (day == "Wednesday") {
        showTasks(wednesdayTasks);
    }

    else if (day == "Thursday") {
        showTasks(thursdayTasks);
    }

    else if (day == "Friday") {
        showTasks(fridayTasks);
    }

    else if (day == "Saturday") {
        showTasks(saturdayTasks);
    }

    else if (day == "Sunday") {
        showTasks(sundayTasks);
    }
}

function addTask() {
    if (
        taskName.value == "" ||
        targetHours.value == "" ||
        taskDetails.value == ""
    ) {

        alert("Please enter all task information.");
        return;
    }

    let newTask = {
        name: taskName.value,
        target: Number(targetHours.value),
        details: taskDetails.value,
        completed: 0
    };

    if (selectedDay == "Monday") {
        mondayTasks.push(newTask);
        showTasks(mondayTasks);
    }

    else if (selectedDay == "Tuesday") {
        tuesdayTasks.push(newTask);
        showTasks(tuesdayTasks);
    }

    else if (selectedDay == "Wednesday") {
        wednesdayTasks.push(newTask);
        showTasks(wednesdayTasks);
    }

    else if (selectedDay == "Thursday") {
        thursdayTasks.push(newTask);
        showTasks(thursdayTasks);
    }

    else if (selectedDay == "Friday") {
        fridayTasks.push(newTask);
        showTasks(fridayTasks);
    }

    else if (selectedDay == "Saturday") {
        saturdayTasks.push(newTask);
        showTasks(saturdayTasks);
    }

    else if (selectedDay == "Sunday") {
        sundayTasks.push(newTask);
        showTasks(sundayTasks);
    }


    taskName.value = "";
    targetHours.value = "";
    taskDetails.value = "";
}

function showTasks(tasks) {
    taskList.innerHTML = "";
    for (let i = 0; i < tasks.length; i++) {
        let task = tasks[i];
        let percent = 0;
        if (task.target > 0) {

            percent =
                Math.floor((task.completed / task.target) * 100);

        }

        let status = "🔴 Not Started";
        let statusColor = "red";

        if (task.completed >= task.target) {

            status = "🎉 Completed";
            statusColor = "green";
        }

        else if (task.completed > 0) {
            status = "⚠️ Half Completed";
            statusColor = "gray";
        }

        taskList.innerHTML +=
            "<div>" +

            "<h3>📌 " + task.name + "</h3>" +

            "<p><b>Target Hours:</b> " +
            task.target +
            "</p>" +

            "<p><b>Details:</b> " +
            task.details +
            "</p>" +

            "<p>Completed Hours</p>" +

            "<input id='completed" + i +
            "' type='number' value='" +
            task.completed +
            "'>" +

            "<br><br>" +

            "<button onclick='updateTask(" +
            i +
            ")'>✅ Update</button>" +
            "<button onclick='editTask(" +
            i +
            ")'>✏️ Edit</button>" +

            "<button onclick='deleteTask(" +
            i +
            ")'>🗑️ Delete</button>" +

            "<p>Progress: " +
            percent +
            "%</p>" +

            "<p style='background:" +
            statusColor +
            ";color:white;padding:5px;'>" +
            status +
            "</p>" +

            "</div>";
    }
}

function updateTask(number) {

    let tasks = getCurrentTasks();
    let input = document.getElementById("completed" + number);
    let completedHours = Number(input.value);
    tasks[number].completed = completedHours;

    showTasks(tasks);
    updateGraphProgress();
}

function getCurrentTasks() {

    if (selectedDay == "Monday") {
        return mondayTasks;
    }
    else if (selectedDay == "Tuesday") {
        return tuesdayTasks;
    }
    else if (selectedDay == "Wednesday") {
        return wednesdayTasks;
    }
    else if (selectedDay == "Thursday") {
        return thursdayTasks;
    }
    else if (selectedDay == "Friday") {
        return fridayTasks;
    }
    else if (selectedDay == "Saturday") {
        return saturdayTasks;
    }
    else {
        return sundayTasks;
    }
}
function editTask(number) {

    let tasks = getCurrentTasks();
    let task = tasks[number];

    let newName = prompt(
        "Enter the new task name:",
        task.name
    );

    if (newName == null || newName == "") {
        return;
    }

    let newTarget = prompt(
        "Enter the new target hours:",
        task.target
    );

    if (newTarget == null || newTarget == "") {
        return;
    }

    let newDetails = prompt(
        "Enter the new task details:",
        task.details
    );

    if (newDetails == null || newDetails == "") {
        return;
    }

    task.name = newName;
    task.target = Number(newTarget);
    task.details = newDetails;

    showTasks(tasks);
    updateGraphProgress();
}

function deleteTask(number) {
    let answer =
        confirm("Are you sure you want to delete this task?");

    if (answer == true) {
        let tasks = getCurrentTasks();
        tasks.splice(number, 1);
        showTasks(tasks);
        updateGraphProgress();
    }
}

function calculateProgress(tasks) {
    if (tasks.length == 0) {
        return 0;
    }

    let totalPercent = 0;

    for (let i = 0; i < tasks.length; i++) {
        let percent = 0;
        if (tasks[i].target > 0) {

            percent =
                (tasks[i].completed / tasks[i].target) * 100;
        }

        if (percent > 100) {
            percent = 100;
        }

        totalPercent = totalPercent + percent;
    }

    return Math.floor(totalPercent / tasks.length);
}

function updateGraphProgress() {
    mondayProgress =
        calculateProgress(mondayTasks);

    tuesdayProgress =
        calculateProgress(tuesdayTasks);

    wednesdayProgress =
        calculateProgress(wednesdayTasks);

    thursdayProgress =
        calculateProgress(thursdayTasks);

    fridayProgress =
        calculateProgress(fridayTasks);

    saturdayProgress =
        calculateProgress(saturdayTasks);

    sundayProgress =
        calculateProgress(sundayTasks);
}

function showWeeklyGraph() {
    updateGraphProgress();

    graph.innerHTML =

        "<h3>📊 Weekly Progress</h3>" +
        createBar("Monday", mondayProgress) +
        createBar("Tuesday", tuesdayProgress) +
        createBar("Wednesday", wednesdayProgress) +
        createBar("Thursday", thursdayProgress) +
        createBar("Friday", fridayProgress) +
        createBar("Saturday", saturdayProgress) +
        createBar("Sunday", sundayProgress);
}

function showMonthlyGraph() {
    updateGraphProgress();

    let week1 =
        Math.floor(
            (mondayProgress + tuesdayProgress + wednesdayProgress) / 3
        );

    let week2 =
        Math.floor(
            (thursdayProgress + fridayProgress + saturdayProgress + sundayProgress) / 4
        );

    graph.innerHTML =
        "<h3>📊 Monthly Progress</h3>" +
        createBar("Week 1", week1) +
        createBar("Week 2", week2);
}

function createBar(name, percent) {
    return (
        "<div style='margin:15px;'>" +

        "<b>" + name + "</b>" +

        "<div style='background:#ddd;height:30px;border-radius:10px;'>" +

        "<div style='width:" +
        percent +
        "%;background:#4f46e5;height:30px;border-radius:10px;color:white;text-align:center;'>" +

        percent +
        "%" +

        "</div>" +
        "</div>" +
        "</div>"
    );
}