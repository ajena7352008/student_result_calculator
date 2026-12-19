
const form = document.getElementById("studentForm");
const result = document.getElementById("result");

// Function to calculate total marks
const calculateTotal = (...marks) => {
    return marks.reduce((total, mark) => total + mark, 0);
};

// Function to calculate grade
const calculateGrade = (percentage) => {
    if (percentage >= 90) return "A+";
    if (percentage >= 80) return "A";
    if (percentage >= 70) return "B";
    if (percentage >= 60) return "C";
    if (percentage >= 50) return "D";
    return "F";
};

// Form submit event
form.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const age = Number(document.getElementById("age").value);

    // Get all subject marks
    const markInputs = document.querySelectorAll(".marks");

    const marks = [...markInputs].map(input => Number(input.value));

    // Validate marks
    if (!name || !Number.isInteger(age) || age <= 0 ||
        markInputs.length !== 5 ||
        markInputs.some(input => input.value.trim() === "") ||
        marks.some(mark => !Number.isFinite(mark) || mark < 0 || mark > 100)) {

        alert("Please enter valid student details and marks between 0 and 100.");
        return;
    }

    // Calculate total and percentage
    const total = calculateTotal(...marks);
    const percentage = total / 5;

    // Calculate grade
    const grade = calculateGrade(percentage);

    // Check pass or fail (minimum 35 in every subject)
    const status = marks.every(mark => mark >= 35) ? "PASS" : "FAIL";

    // Destructuring example
    const [javascript, html, css, database, computer] = marks;

    // Template literals
    result.innerHTML = `
        <h2>Student Result</h2>

        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Age:</strong> ${age}</p>

        <hr>

        <p><strong>JavaScript:</strong> ${javascript}</p>
        <p><strong>HTML:</strong> ${html}</p>
        <p><strong>CSS:</strong> ${css}</p>
        <p><strong>Database:</strong> ${database}</p>
        <p><strong>Computer Fundamentals:</strong> ${computer}</p>

        <hr>

        <p><strong>Total Marks:</strong> ${total}/500</p>
        <p><strong>Percentage:</strong> ${percentage.toFixed(2)}%</p>
        <p><strong>Grade:</strong> ${grade}</p>
        <p><strong>Status:</strong> ${status}</p>
    `;

    result.style.display = "block";
});

// Reset result when form is reset
form.addEventListener("reset", () => {
    result.style.display = "none";
    result.innerHTML = "";
});
