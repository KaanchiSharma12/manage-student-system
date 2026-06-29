// students array

let students = JSON.parse(localStorage.getItem("students")) || [];

// courses array

let courses = JSON.parse(localStorage.getItem("courses")) || [];

// dashboard count

let studentCount = document.getElementById("studentCount");

if (studentCount) {

    studentCount.innerHTML = students.length;

}

let courseCount = document.getElementById("courseCount");

if (courseCount) {

    courseCount.innerHTML = courses.length;

}

// common header

document.addEventListener("DOMContentLoaded", function () {

    let header = document.getElementById("header");

    if (header) {

        fetch("header.html")
            .then(response => response.text())
            .then(data => {

                header.innerHTML = data;

            });

    }

});

// display students

function displayStudents(data) {

    let table = document.getElementById("studentTable");

    if (!table) {
        return;
    }

    table.innerHTML = "";

    data.map((item, index) => {

        table.innerHTML += `

        <tr class="border-b text-center hover:bg-gray-100">

            <td class="p-4">

                ${item.name}

            </td>

            <td>

                ${item.dob}

            </td>

            <td>

                ${item.course}

            </td>

            <td>

                <button

                onclick="deleteStudent(${index})"

                class="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600">

                Delete

                </button>

            </td>

        </tr>

        `;

    });

}

document.addEventListener("DOMContentLoaded", function () {
    let students = JSON.parse(localStorage.getItem("students")) || [];
    displayStudents(students);
});



// delete students

function deleteStudent(index) {

    let students = JSON.parse(localStorage.getItem("students")) || [];

    students.splice(index, 1);

    localStorage.setItem("students", JSON.stringify(students));

    displayStudents(students);
}



// search students

function searchStudent() {

    let value = document
        .getElementById("search")
        .value
        .toLowerCase();

    let filtered = students.filter((item) => {

        return item.name.toLowerCase().includes(value);

    });

    displayStudents(filtered);

}


// save course in local storage

function saveCourse() {

    let courseCode = document.getElementById("courseCode").value;

    let courseName = document.getElementById("courseName").value;

    let duration = document.getElementById("duration").value;

    let description = document.getElementById("description").value;


    if (courseCode == "" || courseName == "" || duration == "" || description == "") {

        alert("Please Fill All Fields");

        return;

    }


    let course = {

        courseCode: courseCode,

        courseName: courseName,

        duration: duration,

        description: description

    };


    courses.push(course);


    localStorage.setItem(

        "courses",

        JSON.stringify(courses)

    );

    displayCoursesDropdown();

    alert("Course Added Successfully");


    document.getElementById("courseCode").value = "";

    document.getElementById("courseName").value = "";

    document.getElementById("duration").value = "";

    document.getElementById("description").value = "";


    if (courseCount) {

        courseCount.innerHTML = courses.length;

    }

}


// display course in dropdown
function displayCoursesDropdown() {

    let dropdown = document.getElementById("courseDropdown");

    if (!dropdown) return;

    let storedCourses = JSON.parse(localStorage.getItem("courses")) || [];

    dropdown.innerHTML = `<option value="">Select Course</option>`;

    storedCourses.forEach((item) => {
        dropdown.innerHTML += `<option value="${item.courseName}">
                ${item.courseName}
            </option>`;
    });
}

document.addEventListener("DOMContentLoaded", function () {
    displayCoursesDropdown();
});


// savestudent on localStorage

function saveStudent() {

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let mobile = document.getElementById("mobile").value;
    let dob = document.getElementById("dob").value;
    let gender = document.getElementById("gender").value;
    let address = document.getElementById("address").value;
    let course = document.getElementById("courseDropdown").value;
    let startDate = document.getElementById("startDate").value;
    let endDate = document.getElementById("endDate").value;

    if (name == "" || email == "" || mobile == "" || course == "") {
        alert("Please fill required fields");
        return;
    }

    let student = {
        name,
        email,
        mobile,
        dob,
        gender,
        address,
        course,
        startDate,
        endDate
    };

    let students = JSON.parse(localStorage.getItem("students")) || [];

    students.push(student);

    localStorage.setItem("students", JSON.stringify(students));

    alert("Student Saved Successfully");

    document.getElementById("name").value = "";
    document.getElementById("email").value = "";
    document.getElementById("mobile").value = "";
    document.getElementById("dob").value = "";
    document.getElementById("gender").value = "";
    document.getElementById("address").value = "";
    document.getElementById("courseDropdown").value = "";
    document.getElementById("startDate").value = "";
    document.getElementById("endDate").value = "";
}


// report table

function loadReportTable() {

    let table = document.getElementById("reportTable");

    if (!table) return;

    let courses = JSON.parse(localStorage.getItem("courses")) || [];
    let students = JSON.parse(localStorage.getItem("students")) || [];

    table.innerHTML = "";

    let grandTotal = 0;

    courses.forEach((course, index) => {

        let totalStudents = students.filter((student) => {
            return student.course === course.courseName;
        }).length;

        grandTotal += totalStudents;

        table.innerHTML += `

        <tr class="border-b text-center">

            <td class="p-3">${index + 1}</td>

            <td>${course.courseCode}</td>

            <td>${course.courseName}</td>

            <td>${totalStudents}</td>

        </tr>

        `;

    });

    table.innerHTML += `

    <tr class="bg-gray-100 font-bold">

        <td colspan="3" class="text-right p-3">
            Total
        </td>

        <td class="text-center">
            ${grandTotal}
        </td>

    </tr>

    `;
}

document.addEventListener("DOMContentLoaded", function () {

    loadReportTable();

});

