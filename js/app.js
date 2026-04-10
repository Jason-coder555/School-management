// redirect to login if not authenticated
if (!sessionStorage.getItem('loggedIn')) {
  window.location.href = 'index.html';
}

document.getElementById('adminLabel').textContent = 'Admin: ' + sessionStorage.getItem('adminName');

var classes  = [];
var students = [];
var teachers = [];
var nextId   = 1;

function uid() { return nextId++; }

function logout() {
  sessionStorage.clear();
  window.location.href = 'index.html';
}

// switch active section
function showSection(name, el) {
  document.querySelectorAll('.section').forEach(function(s) {
    s.classList.remove('active');
  });
  document.querySelectorAll('.nav-item').forEach(function(n) {
    n.classList.remove('active');
  });
  document.getElementById('sec-' + name).classList.add('active');
  el.classList.add('active');

  var titles = { classes: 'Classes', students: 'Students', teachers: 'Teachers' };
  document.getElementById('pageTitle').textContent = titles[name];
  refreshDropdowns();
}

// ---- CLASSES ----

function addClass() {
  var name = document.getElementById('className').value.trim();
  if (!name) { alert('Please enter a class name.'); return; }
  classes.push({ id: uid(), name: name });
  document.getElementById('className').value = '';
  renderAll();
}

function deleteClass(cid) {
  if (!confirm('Remove this class?')) return;
  classes = classes.filter(function(c) { return c.id !== cid; });
  students.forEach(function(s) { if (s.classId === cid) s.classId = null; });
  teachers.forEach(function(t) { if (t.classId === cid) t.classId = null; });
  renderAll();
}

function renderClasses() {
  var tbody = document.getElementById('classBody');
  if (classes.length === 0) {
    tbody.innerHTML = '<tr><td colspan="4" class="empty">No classes yet — add one above.</td></tr>';
    return;
  }
  tbody.innerHTML = '';
  classes.forEach(function(c) {
    var teacher = teachers.find(function(t) { return t.classId === c.id; });
    var classStudents = students.filter(function(s) { return s.classId === c.id; });
    var badges = classStudents.map(function(s) {
      return '<span class="badge">' + s.name + '</span>';
    }).join('') || '<span class="dim">No students</span>';

    var tr = document.createElement('tr');
    tr.innerHTML =
      '<td><strong>' + c.name + '</strong></td>' +
      '<td>' + (teacher ? teacher.name : '<span class="dim">Unassigned</span>') + '</td>' +
      '<td>' + badges + '</td>' +
      '<td><button class="btn-del" onclick="deleteClass(' + c.id + ')">Remove</button></td>';
    tbody.appendChild(tr);
  });
}

// ---- STUDENTS ----

function addStudent() {
  var name = document.getElementById('studentName').value.trim();
  var age  = document.getElementById('studentAge').value.trim();
  var cid  = document.getElementById('studentClass').value;
  if (!name) { alert('Please enter a student name.'); return; }
  students.push({
    id: uid(),
    name: name,
    age: age || '—',
    classId: cid ? parseInt(cid) : null
  });
  document.getElementById('studentName').value  = '';
  document.getElementById('studentAge').value   = '';
  document.getElementById('studentClass').value = '';
  renderAll();
}

function deleteStudent(sid) {
  if (!confirm('Remove this student?')) return;
  students = students.filter(function(s) { return s.id !== sid; });
  renderAll();
}

function renderStudents() {
  var tbody = document.getElementById('studentBody');
  if (students.length === 0) {
    tbody.innerHTML = '<tr><td colspan="4" class="empty">No students yet.</td></tr>';
    return;
  }
  tbody.innerHTML = '';
  students.forEach(function(s) {
    var cls = classes.find(function(c) { return c.id === s.classId; });
    var tr = document.createElement('tr');
    tr.innerHTML =
      '<td>' + s.name + '</td>' +
      '<td>' + s.age + '</td>' +
      '<td>' + (cls ? '<span class="badge">' + cls.name + '</span>' : '<span class="dim">Unassigned</span>') + '</td>' +
      '<td><button class="btn-del" onclick="deleteStudent(' + s.id + ')">Remove</button></td>';
    tbody.appendChild(tr);
  });
}

// ---- TEACHERS ----

function addTeacher() {
  var name    = document.getElementById('teacherName').value.trim();
  var subject = document.getElementById('teacherSubject').value.trim();
  var cid     = document.getElementById('teacherClass').value;
  if (!name) { alert('Please enter a teacher name.'); return; }
  teachers.push({
    id: uid(),
    name: name,
    subject: subject || '—',
    classId: cid ? parseInt(cid) : null
  });
  document.getElementById('teacherName').value    = '';
  document.getElementById('teacherSubject').value = '';
  document.getElementById('teacherClass').value   = '';
  renderAll();
}

function deleteTeacher(tid) {
  if (!confirm('Remove this teacher?')) return;
  teachers = teachers.filter(function(t) { return t.id !== tid; });
  renderAll();
}

function renderTeachers() {
  var tbody = document.getElementById('teacherBody');
  if (teachers.length === 0) {
    tbody.innerHTML = '<tr><td colspan="4" class="empty">No teachers yet.</td></tr>';
    return;
  }
  tbody.innerHTML = '';
  teachers.forEach(function(t) {
    var cls = classes.find(function(c) { return c.id === t.classId; });
    var tr = document.createElement('tr');
    tr.innerHTML =
      '<td>' + t.name + '</td>' +
      '<td>' + t.subject + '</td>' +
      '<td>' + (cls ? '<span class="badge">' + cls.name + '</span>' : '<span class="dim">Unassigned</span>') + '</td>' +
      '<td><button class="btn-del" onclick="deleteTeacher(' + t.id + ')">Remove</button></td>';
    tbody.appendChild(tr);
  });
}

// ---- DROPDOWNS ----

function refreshDropdowns() {
  var opts = '<option value="">Assign to class</option>';
  classes.forEach(function(c) {
    opts += '<option value="' + c.id + '">' + c.name + '</option>';
  });
  document.getElementById('studentClass').innerHTML = opts;
  document.getElementById('teacherClass').innerHTML = opts;
}

// ---- STATS ----

function updateStats() {
  document.getElementById('stat-classes').textContent  = classes.length;
  document.getElementById('stat-students').textContent = students.length;
  document.getElementById('stat-teachers').textContent = teachers.length;
}

function renderAll() {
  renderClasses();
  renderStudents();
  renderTeachers();
  refreshDropdowns();
  updateStats();
}

renderAll();
