
let employees = [];
let nextId = 1;

const form = document.getElementById("employee-form");
const nameInput = document.getElementById("name");
const professionInput = document.getElementById("profession");
const ageInput = document.getElementById("age");
const messageEl = document.getElementById("message");
const containerEl = document.getElementById("employee-container");


function renderEmployees() {
  if (employees.length === 0) {
    containerEl.innerHTML = `<p class="default-text">You have 0 Employees.</p>`;
    return;
  }

  containerEl.innerHTML = employees
    .map(
      (emp, index) => `
      <div class="employee-row" id="emp-${emp.id}">
        <div class="employee-card">
          <span>${index + 1}.</span>
          <span>Name : ${emp.name}</span>
          <span>Profession: ${emp.profession}</span>
          <span>Age:${emp.age}</span>
        </div>
        <button class="delete-btn" onclick="deleteEmployee(${emp.id})">Delete User</button>
      </div>
    `
    )
    .join("");
}


form.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = nameInput.value.trim();
  const profession = professionInput.value.trim();
  const age = ageInput.value.trim();

  if (!name || !profession || !age) {
    messageEl.textContent =
      "Error : Please Make sure All the fields are filled before adding in an employee !";
    messageEl.className = "error";
    return;
  }

  const newEmployee = {
    id: nextId++,
    name: name,
    profession: profession,
    age: Number(age),
  };

  employees.push(newEmployee);

  messageEl.textContent = "Success : Employee Added!";
  messageEl.className = "success";

  form.reset();
  renderEmployees();
});


function deleteEmployee(id) {
  employees = employees.filter((emp) => emp.id !== id);
  renderEmployees();
}
