const users = [
  { name: "John Doe", gender: "Male", image: "male-icon-7928.png" },
  { name: "Jane Doe", gender: "Female", image: "male-icon-7928.png" }  
]
let curId = 0; 
function updateProfileUI(name, gender, image) {
  document.getElementById("user-image").src = image;
  document.getElementById("user-name").textContent = name;
  document.getElementById("user-gender").textContent = gender;
}

function toggleUser() {
  curId = (curId + 1) % users.length;
  const user = users[curId];
  updateProfileUI(user.name, user.gender, user.image);
}

async function randomUser() {
  try {
    const res = await fetch("https://randomuser.me/api/");
    const data = await res.json();
    const user = data.results[0];
    
    updateProfileUI(
      `${user.name.first} ${user.name.last}`,
      user.gender,
      user.picture.large
    );
  } catch (err) {
    console.error("Failed to fetch random user:", err);
  }
}

async function MyRandomUser() {
  try {
    const res = await fetch("/api/users/randomuser");
    const data = await res.json();
    
    updateProfileUI(data.name, data.gender, data.image);
  } catch (err) {
    console.error("Failed to fetch local user:", err);
  }
}
