// Search Function
function searchStudent() {
    const input = document.getElementById('searchInput').value.toLowerCase();
    const table = document.getElementById('studentTable');
    const rows = table.getElementsByTagName('tr');

    for (let i = 1; i < rows.length; i++) {
        let cells = rows[i].getElementsByTagName('td');
        let match = false;
        for (let j = 0; j < cells.length - 1; j++) {
            if (cells[j].innerText.toLowerCase().includes(input)) {
                match = true;
                break;
            }
        }
        rows[i].style.display = match ? '' : 'none';
    }
}

// Edit Function
function editStudent(btn) {
    const row = btn.parentNode.parentNode;

    for (let i = 0; i < row.cells.length - 1; i++) {
        const currentText = row.cells[i].innerText;
        const input = document.createElement('input');
        input.value = currentText;
        row.cells[i].innerText = '';
        row.cells[i].appendChild(input);
    }

    btn.innerText = 'Save';
    btn.onclick = function () {
        saveStudent(this);
    };
}

// Save Function
function saveStudent(btn) {
    const row = btn.parentNode.parentNode;
    for (let i = 0; i < row.cells.length - 1; i++) {
        const input = row.cells[i].getElementsByTagName('input')[0];
        row.cells[i].innerText = input.value;
    }
    btn.innerText = 'Edit';
    btn.onclick = function() { editStudent(this); };
}

// Delete Function
function deleteStudent(btn) {
    const row = btn.parentNode.parentNode;
    row.remove();
}

// Add Student Function
function addStudent() {
    const table = document.getElementById('studentBody');
    const newRow = table.insertRow();
    const id = table.rows.length;

    newRow.innerHTML = `
        <td>${id}</td>
        <td contenteditable="true">New Student</td>
        <td contenteditable="true">BSIT</td>
        <td contenteditable="true">18</td>
        <td contenteditable="true">email@example.com</td>
        <td contenteditable="true">A</td>
        <td>
            <button onclick="editStudent(this)">Edit</button>
            <button onclick="deleteStudent(this)">Delete</button>
        </td>
    `;
}

// Pagination (Example)
let currentPage = 1;
const rowsPerPage = 5;

function showPage(page) {
    const table = document.getElementById('studentTable');
    const rows = table.getElementsByTagName('tr');
    const start = (page - 1) * rowsPerPage + 1;
    const end = page * rowsPerPage;

    for (let i = 1; i < rows.length; i++) {
        rows[i].style.display = i >= start && i <= end ? '' : 'none';
    }
}

function prevPage() {
    if (currentPage > 1) {
        currentPage--;
        showPage(currentPage);
    }
}

function nextPage() {
    const table = document.getElementById('studentTable');
    const totalRows = table.getElementsByTagName('tr').length - 1;
    if (currentPage * rowsPerPage < totalRows) {
        currentPage++;
        showPage(currentPage);
    }
}

// Initialize first page
showPage(currentPage);