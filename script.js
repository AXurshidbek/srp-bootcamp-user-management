let users = [];

if(localStorage.getItem("users")) {
  users = JSON.parse(localStorage.getItem("users"));
}

const form = document.getElementById("userForm");
const tableBody = document.querySelector("#userTable tbody");
const countSpan = document.getElementById("count");
const searchInput = document.getElementById("search");

let editIndex = null; 

form.onsubmit = function(e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const age = parseInt(document.getElementById("age").value);
  const color = document.getElementById("color").value;

  if(name === "") {
    alert("Name should be filled!");
    return;
  }
  if(!email.includes("@")) {
    alert("Email format is incorrect!");
    return;
  }
  if(isNaN(age) || age <= 0) {
    alert("Age should be a positive number!");
    return;
  }

  const user = { name: name, email: email, age: age, color: color };

  if(editIndex !== null) {
    users[editIndex] = user; 
    editIndex = null;
  } else {
    users.push(user); 
  }

  localStorage.setItem("users", JSON.stringify(users));


  form.reset();
  showUsers();
};

function showUsers(list) {
  if(!list) list = users;
  tableBody.innerHTML = "";

  list.forEach(function(user, index){
    const row = document.createElement("tr");

    const nameCell = document.createElement("td");
    nameCell.textContent = user.name;

    const emailCell = document.createElement("td");
    emailCell.textContent = user.email;

    const ageCell = document.createElement("td");
    ageCell.textContent = user.age;

    const colorCell = document.createElement("td");
    const colorBox = document.createElement("div");
    colorBox.className = "color-box";
    colorBox.style.background = user.color;
    colorCell.appendChild(colorBox);

    const actionCell = document.createElement("td");
    const editBtn = document.createElement("button");
    editBtn.textContent = "Tahrirlash";
    editBtn.onclick = function(){ editUser(index); };

    const delBtn = document.createElement("button");
    delBtn.textContent = "O‘chirish";
    delBtn.onclick = function(){ deleteUser(index); };

    actionCell.appendChild(editBtn);
    actionCell.appendChild(delBtn);

    row.appendChild(nameCell);
    row.appendChild(emailCell);
    row.appendChild(ageCell);
    row.appendChild(colorCell);
    row.appendChild(actionCell);

    tableBody.appendChild(row);
  });

  countSpan.textContent = users.length;
}


function deleteUser(index){
  users.splice(index,1);
  localStorage.setItem("users", JSON.stringify(users));
  showUsers();
}

function editUser(index){
  const u = users[index];
  document.getElementById("name").value = u.name;
  document.getElementById("email").value = u.email;
  document.getElementById("age").value = u.age;
  document.getElementById("color").value = u.color;
  editIndex = index;
}

document.getElementById("sortName").onclick = function(){
  users.sort(function(a,b){ return a.name.localeCompare(b.name); });
  localStorage.setItem("users", JSON.stringify(users));
  showUsers();
};

document.getElementById("sortAge").onclick = function(){
  users.sort(function(a,b){ return a.age - b.age; });
  localStorage.setItem("users", JSON.stringify(users));
  showUsers();
};

searchInput.oninput = function(){
  const text = searchInput.value.toLowerCase();
  const filtered = users.filter(function(u){
    return u.name.toLowerCase().includes(text);
  });
  showUsers(filtered);
};

showUsers();
