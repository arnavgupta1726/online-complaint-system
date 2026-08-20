// ======================================================
// REGISTER
// ======================================================

let registerForm =
    document.getElementById("registerForm");


if (registerForm) {

    registerForm.addEventListener(
        "submit",
        function(event) {

            event.preventDefault();


            let name =
                document.getElementById("name").value.trim();

            let email =
                document.getElementById("email").value.trim();

            let password =
                document.getElementById("password").value;

            let confirmPassword =
                document.getElementById("confirmPassword").value;


            // Check empty fields

            if (
                name === "" ||
                email === "" ||
                password === "" ||
                confirmPassword === ""
            ) {

                document.getElementById("message").innerHTML =
                    "Please fill all the fields.";

                return;
            }


            // Check password

            if (password !== confirmPassword) {

                document.getElementById("message").innerHTML =
                    "Passwords do not match.";

                return;
            }


            // Create user object

            let user = {

                name: name,

                email: email,

                password: password

            };


            // Save user

            localStorage.setItem(
                "user",
                JSON.stringify(user)
            );


            document.getElementById("message").innerHTML =
                "Registration successful!";


            // Go to login after short delay

            setTimeout(function() {

                window.location.href = "index.html";

            }, 1000);

        }
    );

}


// ======================================================
// USER LOGIN
// ======================================================

let loginForm =
    document.getElementById("loginForm");


if (loginForm) {

    loginForm.addEventListener(
        "submit",
        function(event) {

            event.preventDefault();


            let email =
                document.getElementById("loginEmail").value.trim();

            let password =
                document.getElementById("loginPassword").value;


            // Get saved user

            let savedUser =
                localStorage.getItem("user");


            if (savedUser === null) {

                document.getElementById("loginMessage").innerHTML =
                    "Please register first.";

                return;
            }


            let user =
                JSON.parse(savedUser);


            // Check login

            if (
                email === user.email &&
                password === user.password
            ) {

                localStorage.setItem(
                    "loggedIn",
                    "true"
                );


                window.location.href =
                    "home.html";

            }

            else {

                document.getElementById("loginMessage").innerHTML =
                    "Invalid email or password.";

            }

        }
    );

}


// ======================================================
// SUBMIT COMPLAINT
// ======================================================

let complaintForm =
    document.getElementById("complaintForm");


if (complaintForm) {

    complaintForm.addEventListener(
        "submit",
        function(event) {

            event.preventDefault();


            let name =
                document.getElementById(
                    "complaintName"
                ).value.trim();


            let email =
                document.getElementById(
                    "complaintEmail"
                ).value.trim();


            let category =
                document.getElementById(
                    "category"
                ).value;


            let description =
                document.getElementById(
                    "complaintDescription"
                ).value.trim();


            // Check fields

            if (
                name === "" ||
                email === "" ||
                category === "" ||
                description === ""
            ) {

                alert(
                    "Please fill all the fields."
                );

                return;
            }


            // Generate ID

            let complaintId =
                "CMP" +
                Math.floor(
                    1000 +
                    Math.random() * 9000
                );


            // Get existing complaints

            let complaints =
                JSON.parse(
                    localStorage.getItem(
                        "complaints"
                    )
                ) || [];


            // Create complaint

            let newComplaint = {

                id: complaintId,

                name: name,

                email: email,

                category: category,

                description: description,

                assignedTo: "Not Assigned",

                status: "Pending"

            };


            // Add complaint

            complaints.push(newComplaint);


            // Save complaints

            localStorage.setItem(
                "complaints",
                JSON.stringify(complaints)
            );


            // Show result

            document.getElementById(
                "complaintResult"
            ).innerHTML = `

                <h3>
                    Complaint Submitted Successfully!
                </h3>

                <p>
                    <strong>Complaint ID:</strong>
                    ${complaintId}
                </p>

                <p>
                    <strong>Status:</strong>
                    Pending
                </p>

                <p>
                    Please save your Complaint ID.
                </p>

            `;


            // Clear form

            complaintForm.reset();

        }
    );

}


// ======================================================
// TRACK COMPLAINT
// ======================================================

let statusForm =
    document.getElementById("statusForm");


if (statusForm) {

    statusForm.addEventListener(
        "submit",
        function(event) {

            event.preventDefault();


            let id =
                document.getElementById(
                    "complaintId"
                ).value.trim();


            let complaints =
                JSON.parse(
                    localStorage.getItem(
                        "complaints"
                    )
                ) || [];


            // Find complaint

            let complaint =
                complaints.find(function(item) {

                    return item.id === id;

                });


            if (complaint) {

                document.getElementById(
                    "statusResult"
                ).innerHTML = `

                    <h3>
                        Complaint Details
                    </h3>

                    <p>
                        <strong>ID:</strong>
                        ${complaint.id}
                    </p>

                    <p>
                        <strong>Name:</strong>
                        ${complaint.name}
                    </p>

                    <p>
                        <strong>Category:</strong>
                        ${complaint.category}
                    </p>

                    <p>
                        <strong>Description:</strong>
                        ${complaint.description}
                    </p>

                    <p>
                        <strong>Assigned To:</strong>
                        ${complaint.assignedTo}
                    </p>

                    <p>
                        <strong>Status:</strong>
                        ${complaint.status}
                    </p>

                `;

            }

            else {

                document.getElementById(
                    "statusResult"
                ).innerHTML = `

                    <p>
                        Complaint ID not found.
                    </p>

                `;

            }

        }
    );

}


// ======================================================
// ADMIN LOGIN
// ======================================================

// FIXED ADMIN CREDENTIALS

let ADMIN_ID = "admin";

let ADMIN_PASSWORD = "1234";


let adminLoginForm =
    document.getElementById(
        "adminLoginForm"
    );


if (adminLoginForm) {

    adminLoginForm.addEventListener(
        "submit",
        function(event) {

            event.preventDefault();


            let username =
                document.getElementById(
                    "adminUsername"
                ).value.trim();


            let password =
                document.getElementById(
                    "adminPassword"
                ).value;


            // Check admin credentials

            if (
                username === ADMIN_ID &&
                password === ADMIN_PASSWORD
            ) {

                localStorage.setItem(
                    "adminLoggedIn",
                    "true"
                );


                window.location.href =
                    "admin-dash.html";

            }

            else {

                document.getElementById(
                    "adminMessage"
                ).innerHTML =
                    "Invalid Admin ID or Password.";

            }

        }
    );

}


// ======================================================
// ADMIN DASHBOARD
// ======================================================

let adminComplaints =
    document.getElementById(
        "adminComplaints"
    );


if (adminComplaints) {

    displayAdminComplaints();

}


// ======================================================
// DISPLAY COMPLAINTS
// ======================================================

function displayAdminComplaints() {

    let complaints =
        JSON.parse(
            localStorage.getItem(
                "complaints"
            )
        ) || [];


    let container =
        document.getElementById(
            "adminComplaints"
        );


    container.innerHTML = "";


    // No complaints

    if (complaints.length === 0) {

        container.innerHTML =
            "<p>No complaints available.</p>";

        return;
    }


    // Display every complaint

    complaints.forEach(
        function(complaint, index) {

            container.innerHTML += `

                <div class="admin-card">

                    <h3>
                        Complaint ${complaint.id}
                    </h3>

                    <p>
                        <strong>Name:</strong>
                        ${complaint.name}
                    </p>

                    <p>
                        <strong>Email:</strong>
                        ${complaint.email}
                    </p>

                    <p>
                        <strong>Category:</strong>
                        ${complaint.category}
                    </p>

                    <p>
                        <strong>Description:</strong>
                        ${complaint.description}
                    </p>

                    <p>
                        <strong>Assigned To:</strong>
                        ${complaint.assignedTo}
                    </p>

                    <p>
                        <strong>Status:</strong>
                        ${complaint.status}
                    </p>


                    <select
                        id="status-${index}">

                        <option value="Pending">
                            Pending
                        </option>

                        <option value="Assigned">
                            Assigned
                        </option>

                        <option value="In Progress">
                            In Progress
                        </option>

                        <option value="Resolved">
                            Resolved
                        </option>

                    </select>


                    <button
                        onclick="updateStatus(${index})">

                        Update Status

                    </button>


                    <button
                        onclick="assignComplaint(${index})">

                        Assign

                    </button>

                </div>

            `;


            // Set current status

            document.getElementById(
                "status-" + index
            ).value = complaint.status;

        }
    );

}


// ======================================================
// UPDATE STATUS
// ======================================================

function updateStatus(index) {

    let complaints =
        JSON.parse(
            localStorage.getItem(
                "complaints"
            )
        ) || [];


    let newStatus =
        document.getElementById(
            "status-" + index
        ).value;


    complaints[index].status =
        newStatus;


    localStorage.setItem(
        "complaints",
        JSON.stringify(complaints)
    );


    alert(
        "Complaint status updated."
    );


    displayAdminComplaints();

}


// ======================================================
// ASSIGN COMPLAINT
// ======================================================

function assignComplaint(index) {

    let department =
        prompt(
            "Enter department/person name:"
        );


    if (
        department !== null &&
        department.trim() !== ""
    ) {

        let complaints =
            JSON.parse(
                localStorage.getItem(
                    "complaints"
                )
            ) || [];


        complaints[index].assignedTo =
            department;


        complaints[index].status =
            "Assigned";


        localStorage.setItem(
            "complaints",
            JSON.stringify(complaints)
        );


        alert(
            "Complaint assigned successfully."
        );


        displayAdminComplaints();

    }

}