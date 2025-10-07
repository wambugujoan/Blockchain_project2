// ===== Blockchain Student Records DApp =====

// ✅ Replace with your actual deployed contract address
const CONTRACT_ADDRESS = "0x1234567890abcdef1234567890abcdef12345678"; // <-- your deployed contract
const CONTRACT_ABI = [
  {
    "inputs": [
      { "internalType": "string", "name": "_name", "type": "string" },
      { "internalType": "string", "name": "_admissionNumber", "type": "string" },
      { "internalType": "string", "name": "_course", "type": "string" }
    ],
    "name": "addStudent",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  {
    "inputs": [{ "internalType": "uint256", "name": "_id", "type": "uint256" }],
    "name": "getStudent",
    "outputs": [
      { "internalType": "string", "name": "", "type": "string" },
      { "internalType": "string", "name": "", "type": "string" },
      { "internalType": "string", "name": "", "type": "string" }
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [], "name": "studentCount",
    "outputs": [{ "internalType": "uint256", "name": "", "type": "uint256" }],
    "stateMutability": "view",
    "type": "function"
  }
];

let contract;
let signer;

// Connect MetaMask wallet
async function connectWallet() {
  if (!window.ethereum) {
    alert("MetaMask is required!");
    return;
  }

  const provider = new ethers.BrowserProvider(window.ethereum);
  signer = await provider.getSigner();
  const userAddress = await signer.getAddress();

  document.getElementById("status").innerText = `🟢 Connected: ${userAddress}`;

  // Connect contract
  contract = new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, signer);
}

// Add Student
async function addStudent(event) {
  event.preventDefault();

  const name = document.getElementById("studentName").value.trim();
  const admission = document.getElementById("studentAdmission").value.trim();
  const course = document.getElementById("studentCourse").value.trim();

  if (!name || !admission || !course) {
    alert("⚠️ Please fill in all fields!");
    return;
  }

  try {
    const tx = await contract.addStudent(name, admission, course);
    await tx.wait();
    alert("🎉 Student added successfully!");
    document.getElementById("addStudentForm").reset();
    await loadStudentList();
  } catch (err) {
    console.error("Error adding student:", err);
    alert("❌ Error adding student! See console for details.");
  }
}

// Search Student by Admission Number
async function searchStudent(event) {
  event.preventDefault();
  const admissionNumber = document.getElementById("searchAdmission").value.trim();

  if (!admissionNumber) {
    alert("⚠️ Enter an admission number!");
    return;
  }

  try {
    const count = await contract.studentCount();
    let found = false;
    const studentList = document.getElementById("studentList");
    studentList.innerHTML = "";

    for (let i = 1; i <= count; i++) {
      const student = await contract.getStudent(i);
      const [name, admission, course] = student;
      if (admission === admissionNumber) {
        const li = document.createElement("li");
        li.textContent = `${name} | ${admission} | ${course}`;
        studentList.appendChild(li);
        found = true;
        break;
      }
    }

    if (!found) alert("⚠️ Student not found!");
  } catch (err) {
    console.error("Error searching student:", err);
    alert("❌ Error searching student! See console for details.");
  }
}

// Load all students
async function loadStudentList() {
  try {
    const count = await contract.studentCount();
    const studentList = document.getElementById("studentList");
    studentList.innerHTML = "";

    for (let i = 1; i <= count; i++) {
      const student = await contract.getStudent(i);
      const [name, admission, course] = student;
      const li = document.createElement("li");
      li.textContent = `${name} | ${admission} | ${course}`;
      studentList.appendChild(li);
    }
  } catch (err) {
    console.error("Error loading students:", err);
  }
}

// Button handlers
document.getElementById("connectButton").onclick = connectWallet;
document.getElementById("refreshBtn").onclick = loadStudentList;
