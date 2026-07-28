const API_ENDPOINT = 'https://student-att-demo-1.onrender.com/api/get-student-att'; // Replace with your backend URL
const userForm = document.getElementById('userForm');
const userIdInput = document.getElementById('userId');
const userNameInput = document.getElementById('userName');
const resultBox = document.getElementById('resultBox');
const submitBtn = document.getElementById("submit-btn")
const dateBar = document.getElementById("date-bar")

// Get current YYYY-MM-DD date
function getCurrentDate() {
    const date = new Date();
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();

    return `${day}-${month}-${year}`;
}


// Function to handle fetching from server
async function fetchDataFromServer(userId, userName, date) {
    submitBtn.innerText = "Wait....."
    resultBox.textContent = 'Fetching data from server...';

    const payload = {
        std_rollno: userId,
        std_name: userName,
        today_date: date
    };

    try {
        const query = new URLSearchParams(payload).toString();

        const response = await fetch(`${API_ENDPOINT}?${query}`, {
            method: "GET"
        });

        if (!response.ok) {
            throw new Error(`Server error: ${response.status}`);
        }

        const data = await response.json();
        submitBtn.innerText = "GO"
        // Display response details in the result box
        dateBar.innerText = getCurrentDate()
        console.log(data.rows)
        resultBox.innerText = ""
        data.rows.map((elem) => {
            const newDomRow = document.createElement("h3")
            if (elem.check_status == "checkin") {
                newDomRow.setAttribute("class", "check-in")
                newDomRow.setAttribute("class", "result-row")
                newDomRow.innerText = elem.check_status + " -> " + elem.scanned_at_time
                resultBox.append(newDomRow)
            }
            else if (elem.check_status == "checkout") {
                newDomRow.setAttribute("class", "check-out")
                newDomRow.setAttribute("class", "result-row")
                newDomRow.innerText = elem.check_status + " -> " + elem.scanned_at_time
                resultBox.append(newDomRow)
            }

        })
        // resultBox.textContent = JSON.stringify({
        //     status: 'Success',
        //     sentPayload: payload,
        //     serverResponse: data
        // }, null, 2);

    } catch (error) {
        resultBox.textContent = `Error fetching data: ${error.message}`;
    }

}

// Runs on initial page load
window.addEventListener('DOMContentLoaded', () => {
    const storedUserId = localStorage.getItem('userId');
    const storedUserName = localStorage.getItem('userName');
    const currentDate = getCurrentDate();

    if (storedUserId && storedUserName) {
        // Prefill inputs for better user visibility
        userIdInput.value = storedUserId;
        userNameInput.value = storedUserName;

        // Fetch immediately using local storage data
        fetchDataFromServer(storedUserId, storedUserName, currentDate);
    } else {
        resultBox.textContent = 'No credentials found in local storage. Please fill out and submit the form above.';
    }
});

// Runs on form submission
userForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const userId = userIdInput.value.trim();
    const userName = userNameInput.value.trim();
    const currentDate = getCurrentDate();

    if (userId && userName) {
        // Save credentials to localStorage
        localStorage.setItem('userId', userId);
        localStorage.setItem('userName', userName);

        // Fetch server data with submission values
        fetchDataFromServer(userId, userName, currentDate);
    }
});

console.log(typeof (getCurrentDate()))
console.log(getCurrentDate()); // 28-07-2026
