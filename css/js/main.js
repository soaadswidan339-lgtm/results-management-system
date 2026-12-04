// ===== الخطوة 2: الكلاس مع الحماية =====
class Student {
  #grades;
  #attendance;

  constructor(name, g1, g2, g3, attendance) {
    if (!name || name.trim() === "") {
      throw new Error("من فضلك أدخل اسم الطالب.");
    }
    this.name = name.trim();
    this.grades = [g1, g2, g3];
    this.attendance = attendance;
  }

  set grades(values) {
    for (let g of values) {
      if (g === "" || g === null || isNaN(g)) {
        throw new Error("من فضلك أدخل جميع الدرجات، لا تترك أي حقل فارغ.");
      }
      g = Number(g);
      if (g < 0 || g > 100) {
        throw new Error("الدرجة يجب أن تكون بين 0 و 100.");
      }
    }
    this.#grades = values.map(Number);
  }

  get grades() {
    return this.#grades;
  }

  set attendance(value) {
    if (value === "" || value === null || isNaN(value)) {
      throw new Error("من فضلك أدخل نسبة الحضور.");
    }
    value = Number(value);
    if (value < 0 || value > 100) {
      throw new Error("نسبة الحضور يجب أن تكون بين 0 و 100.");
    }
    this.#attendance = value;
  }

  get attendance() {
    return this.#attendance;
  }

  getAverage() {
    let sum = this.#grades.reduce((acc, g) => acc + g, 0);
    return sum / this.#grades.length;
  }
}

let studentsList = [];

const nameInput = document.getElementById("studentName");
const g1Input = document.getElementById("grade1");
const g2Input = document.getElementById("grade2");
const g3Input = document.getElementById("grade3");
const attendanceInput = document.getElementById("attendance");
const addBtn = document.getElementById("addBtn");
const raffaBtn = document.getElementById("raffaBtn");
const errorBox = document.getElementById("errorBox");
const studentsListDiv = document.getElementById("studentsListDiv");
const reportDiv = document.getElementById("reportDiv");

function showError(msg) {
  errorBox.textContent = msg;
  errorBox.classList.remove("d-none");
}

function hideError() {
  errorBox.classList.add("d-none");
  errorBox.textContent = "";
}

function clearInputs() {
  nameInput.value = "";
  g1Input.value = "";
  g2Input.value = "";
  g3Input.value = "";
  attendanceInput.value = "";
}

addBtn.onclick = function () {
  try {
    hideError();
    let newStudent = new Student(
      nameInput.value,
      g1Input.value,
      g2Input.value,
      g3Input.value,
      attendanceInput.value
    );
    studentsList.push(newStudent);
    if (studentsList.length === 1) {
      studentsListDiv.innerHTML = "";
    }
    studentsListDiv.innerHTML += `<div>✅ ${newStudent.name} - المتوسط: ${newStudent.getAverage().toFixed(2)} - الحضور: ${newStudent.attendance}%</div>`;
    clearInputs();
  } catch (error) {
    showError(error.message);
  }
};

raffaBtn.onclick = function () {
  let struggling = studentsList.filter(s => {
    let avg = s.getAverage();
    return avg >= 40 && avg < 50;
  });

  if (struggling.length === 0) {
    reportDiv.innerHTML = `<div class="alert alert-warning">لا يوجد طلاب متعثرون، لا حاجة للرأفة.</div>`;
    return;
  }

  let newAverages = struggling.map(s => s.getAverage() + 5);
  let total = newAverages.reduce((acc, avg) => acc + avg, 0);
  let generalAvg = struggling.length > 0 ? total / struggling.length : 0;

  let namesList = struggling.map(s => `<li>${s.name} - متوسطه القديم: ${s.getAverage().toFixed(2)} - بعد الرأفة: ${(s.getAverage() + 5).toFixed(2)}</li>`).join("");

  reportDiv.innerHTML = `
    <div class="alert alert-success">
      <p><strong>عدد الطلاب المتعثرين:</strong> ${struggling.length}</p>
      <p><strong>المتوسط العام بعد الرأفة:</strong> ${generalAvg.toFixed(2)}</p>
      <ul>${namesList}</ul>
    </div>
  `;
};
