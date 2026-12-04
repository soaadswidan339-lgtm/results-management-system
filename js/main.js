class Student {
  #grades;
  #attendance;
  constructor(name, g1, g2, g3, attendance) {
    this.name = name;
    this.grades = [g1, g2, g3];
    this.attendance = attendance;
  }
  set grades(arr) {
    arr.forEach(g => {
      if (g === "" || g === null || isNaN(g)) throw new Error("من فضلك املأ كل الدرجات");
      if (g < 0 || g > 100) throw new Error("الدرجة لازم تكون بين 0 و 100");
    });
    this.#grades = arr.map(Number);
  }
  get grades() { return this.#grades; }
  set attendance(val) {
    if (val === "" || val === null || isNaN(val)) throw new Error("من فضلك ادخل نسبة الحضور");
    if (val < 0 || val > 100) throw new Error("نسبة الحضور لازم تكون بين 0 و 100");
    this.#attendance = Number(val);
  }
  get attendance() { return this.#attendance; }
  getAverage() {
    return (this.#grades[0] + this.#grades[1] + this.#grades[2]) / 3;
  }
}

let studentsList = [];
const errorBox = document.getElementById("errorBox");
const studentsListDiv = document.getElementById("studentsListDiv");
const reportDiv = document.getElementById("reportDiv");

document.getElementById("addBtn").onclick = function() {
  try {
    errorBox.classList.add("d-none");
    let name = document.getElementById("studentName").value.trim();
    let g1 = document.getElementById("grade1").value;
    let g2 = document.getElementById("grade2").value;
    let g3 = document.getElementById("grade3").value;
    let att = document.getElementById("attendance").value;
    if (!name) throw new Error("من فضلك اكتب اسم الطالب");
    let student = new Student(name, Number(g1), Number(g2), Number(g3), Number(att));
    studentsList.push(student);
    studentsListDiv.innerHTML = studentsList.map(s => `<div>✅ ${s.name} - المتوسط: ${s.getAverage().toFixed(2)} - الحضور: ${s.attendance}%</div>`).join("");
    document.getElementById("studentName").value = "";
    document.getElementById("grade1").value = "";
    document.getElementById("grade2").value = "";
    document.getElementById("grade3").value = "";
    document.getElementById("attendance").value = "";
  } catch (error) {
    errorBox.textContent = error.message;
    errorBox.classList.remove("d-none");
  }
};

document.getElementById("rafaBtn").onclick = function() {
  let struggling = studentsList.filter(s => s.getAverage() >= 40 && s.getAverage() < 50);
  let afterRafa = struggling.map(s => ({ name: s.name, newAvg: s.getAverage() + 5 }));
  let total = afterRafa.reduce((sum, s) => sum + s.newAvg, 0);
  let generalAvg = afterRafa.length > 0 ? (total / afterRafa.length).toFixed(2) : 0;
  reportDiv.innerHTML = `
    <p><b>عدد الطلاب المتعثرين:</b> ${struggling.length}</p>
    <p><b>أسمائهم:</b> ${afterRafa.length ? afterRafa.map(s => s.name + " (بعد الرأفة: " + s.newAvg.toFixed(2) + ")").join(" - ") : "لا يوجد"}</p>
    <p><b>المتوسط العام بعد الرأفة:</b> ${generalAvg}</p>
  `;
};