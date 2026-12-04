let students = [];
const studentName = document.getElementById("studentName");
const grade1 = document.getElementById("grade1");
const grade2 = document.getElementById("grade2");
const grade3 = document.getElementById("grade3");
const attendance = document.getElementById("attendance");
const addBtn = document.getElementById("addBtn");
const raffaBtn = document.getElementById("raffaBtn");
const errorBox = document.getElementById("errorBox");
const studentsListDiv = document.getElementById("studentsListDiv");
const reportDiv = document.getElementById("reportDiv");
function showError(msg) { errorBox.textContent = msg; errorBox.classList.remove("d-none"); }
function hideError() { errorBox.classList.add("d-none"); }
addBtn.addEventListener("click", function() {
  hideError();
  const name = studentName.value.trim();
  const g1 = Number(grade1.value); const g2 = Number(grade2.value); const g3 = Number(grade3.value); const att = Number(attendance.value);
  if (!name) { showError("من فضلك اكتب اسم الطالب"); return; }
  if (grade1.value === "" || grade2.value === "" || grade3.value === "") { showError("من فضلك اكتب درجات الـ 3 مواد"); return; }
  if (g1 < 0 || g1 > 100 || g2 < 0 || g2 > 100 || g3 < 0 || g3 > 100) { showError("الدرجات لازم تكون من 0 لـ 100"); return; }
  if (attendance.value === "" || att < 0 || att > 100) { showError("نسبة الحضور لازم تكون من 0 لـ 100"); return; }
  students.push({ name, grades: [g1, g2, g3], attendance: att });
  studentsListDiv.innerHTML = students.map((s, i) => `<div>${i+1} - ${s.name} | درجات: ${s.grades.join(" - ")} | حضور: ${s.attendance}%</div>`).join("");
  studentName.value = ""; grade1.value = ""; grade2.value = ""; grade3.value = ""; attendance.value = "";
});
raffaBtn.addEventListener("click", function() {
  hideError();
  if (students.length === 0) { showError("ضيف طالب الأول"); return; }
  let report = "";
  students.forEach(s => {
    let newGrades = [...s.grades]; let changed = false;
    let failedCount = newGrades.filter(g => g < 50).length;
    if (failedCount === 1 && s.attendance >= 75) {
      for (let i = 0; i < 3; i++) { if (newGrades[i] >= 45 && newGrades[i] < 50) { newGrades[i] = 50; changed = true; } }
    }
    let avg = ((newGrades[0] + newGrades[1] + newGrades[2]) / 3).toFixed(2);
    let status = newGrades.every(g => g >= 50) ? "✅ ناجح" : "❌ راسب";
    report += `<div class="border p-2 mb-2"><b>${s.name}</b> - درجات بعد الرأفة: ${newGrades.join(" - ")}<br>المتوسط: ${avg} - ${status}<br>${changed ? "🎓 تم تطبيق الرأفة" : "لم يتم تطبيق الرأفة"}</div>`;
  });
  reportDiv.innerHTML = report;
});