let subjectCount = 0;

function addSubject() {
    subjectCount++;
    const div = document.createElement("div");

    div.innerHTML = `
        <input type="text" placeholder="Subject">
        <input type="number" placeholder="Marks">
    `;

    document.getElementById("subjects").appendChild(div);
}
let try {
    
} catch (n) {
    
}

function generateReport() {
    const name = document.getElementById("name").value;
    const id = document.getElementById("id").value;
    const school = document.getElementById("school").value;
    const age = document.getElementById("age").value;

    const subjectDivs = document.querySelectorAll("#subjects div");

    let total = 0;
    let count = 0;
    const reportTable = document.getElementById("reportSubjects");
    reportTable.innerHTML = "";

    subjectDivs.forEach(div => {
        const inputs = div.querySelectorAll("input");
        const subject = inputs[0].value;
        const marks = parseFloat(inputs[1].value);

        if (subject && !isNaN(marks)) {
            total += marks;
            count++;

            reportTable.innerHTML += `
                <tr>
                    <td>${subject}</td>
                    <td>${marks}</td>
                </tr>
            `;
        }
    });

    const average = (total / count).toFixed(2);

    let grade = "";
    if (average >= 80) grade = "A";
    else if (average >= 70) grade = "B";
    else if (average >= 60) grade = "C";
    else if (average >= 50) grade = "D";
    else grade = "F";

    // Display results
    document.getElementById("rName").textContent = name;
    document.getElementById("rId").textContent = id;
    document.getElementById("rAge").textContent = age;
    document.getElementById("schoolName").textContent = school;
    document.getElementById("total").textContent = total;
    document.getElementById("average").textContent = average;
    document.getElementById("grade").textContent = grade;

    // Logo preview
    const file = document.getElementById("logoInput").files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = e => {
            document.getElementById("logoPreview").src = e.target.result;
        };
        reader.readAsDataURL(file);
    }

    document.getElementById("reportCard").classList.remove("hidden");
}