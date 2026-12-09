// ============================================
// PAGE NAVIGATION
// ============================================

function showPage(pageId) {

    const pages = document.querySelectorAll(".page");

    pages.forEach(page => {
        page.classList.remove("active");
    });

    const selectedPage = document.getElementById(pageId);

    if (selectedPage) {
        selectedPage.classList.add("active");
        window.scrollTo(0, 0);
    }
}


// ============================================
// LOGIN
// ============================================

function loginUser() {

    const email = document.getElementById("loginEmail").value;
    const password = document.getElementById("loginPassword").value;

    if (email === "" || password === "") {
        alert("Please enter email and password.");
        return;
    }

    alert("Login successful!");

    showPage("profile");
}


// ============================================
// REGISTER
// ============================================

function registerUser() {

    const name = document.getElementById("regName").value;
    const email = document.getElementById("regEmail").value;

    if (name === "" || email === "") {
        alert("Please fill all required fields.");
        return;
    }

    localStorage.setItem("userName", name);
    localStorage.setItem("userEmail", email);

    alert("Account created successfully!");

    showPage("profile");
}


// ============================================
// HEALTH PROFILE
// ============================================

function saveProfile() {

    alert("Health profile saved successfully!");

    showPage("chatbot");
}


// ============================================
// CHATBOT
// ============================================

function sendMessage() {

    const input = document.getElementById("chatInput");
    const message = input.value.trim();

    if (message === "") {
        return;
    }

    addUserMessage(message);

    input.value = "";

    setTimeout(() => {

        let response =
            "Thank you for sharing your symptoms. " +
            "Could you tell me how long you have been " +
            "experiencing them and how severe they are?";

        if (
            message.toLowerCase().includes("chest pain") ||
            message.toLowerCase().includes("breathing")
        ) {

            response =
                "⚠️ These symptoms may require urgent medical attention. " +
                "Please contact your local emergency medical service " +
                "or visit the nearest emergency department.";

        }

        addAIMessage(response);

    }, 700);
}


function quickSymptom(symptom) {

    addUserMessage("I have " + symptom);

    setTimeout(() => {

        addAIMessage(
            "I understand. How long have you been experiencing " +
            symptom.toLowerCase() +
            "? Also, please tell me whether the symptoms are mild, moderate, or severe."
        );

    }, 700);
}


function addUserMessage(message) {

    const chat = document.getElementById("chatMessages");

    const div = document.createElement("div");

    div.className = "user-message";

    div.textContent = message;

    chat.appendChild(div);

    chat.scrollTop = chat.scrollHeight;
}


function addAIMessage(message) {

    const chat = document.getElementById("chatMessages");

    const div = document.createElement("div");

    div.className = "ai-message";

    div.textContent = message;

    chat.appendChild(div);

    chat.scrollTop = chat.scrollHeight;
}


// ============================================
// SYMPTOM ANALYSIS
// ============================================

function analyzeSymptoms() {

    const selected = [];

    const checkboxes =
        document.querySelectorAll(
            "#symptoms input[type='checkbox']:checked"
        );

    checkboxes.forEach(box => {
        selected.push(box.value);
    });

    if (selected.length === 0) {

        alert("Please select at least one symptom.");

        return;
    }


    const duration =
        document.getElementById("duration").value;

    const severity =
        document.getElementById("severity").value;

    const additional =
        document.getElementById("additional").value;


    const analysis =
        document.getElementById("analysisContent");


    analysis.innerHTML = `

        <p>
            <strong>Symptoms:</strong>
            ${selected.join(", ")}
        </p>

        <p>
            <strong>Duration:</strong>
            ${duration}
        </p>

        <p>
            <strong>Severity:</strong>
            ${severity}
        </p>

        <p>
            <strong>Additional Information:</strong>
            ${additional || "None provided"}
        </p>

    `;


    document.getElementById("resultSeverity")
        .textContent = severity;


    localStorage.setItem(
        "lastSymptoms",
        JSON.stringify({
            symptoms: selected,
            duration: duration,
            severity: severity,
            additional: additional,
            date: new Date().toLocaleDateString()
        })
    );


    saveHistory(
        selected,
        duration,
        severity
    );


    showPage("analysis");
}


// ============================================
// HEALTH HISTORY
// ============================================

function saveHistory(
    symptoms,
    duration,
    severity
) {

    let history =
        JSON.parse(
            localStorage.getItem("healthHistory")
        ) || [];


    history.push({

        symptoms: symptoms.join(", "),

        duration: duration,

        severity: severity,

        date: new Date().toLocaleDateString()

    });


    localStorage.setItem(
        "healthHistory",
        JSON.stringify(history)
    );


    loadHistory();
}


function loadHistory() {

    const historyList =
        document.getElementById("historyList");

    let history =
        JSON.parse(
            localStorage.getItem("healthHistory")
        ) || [];


    if (history.length === 0) {

        historyList.innerHTML =
            `<p class="empty-history">
                No health assessments yet.
            </p>`;

        return;
    }


    historyList.innerHTML = "";


    history.reverse().forEach(item => {

        const div =
            document.createElement("div");

        div.className = "history-item";

        div.innerHTML = `

            <h3>🩺 ${item.symptoms}</h3>

            <p>
                <strong>Date:</strong>
                ${item.date}
            </p>

            <p>
                <strong>Duration:</strong>
                ${item.duration}
            </p>

            <p>
                <strong>Severity:</strong>
                ${item.severity}
            </p>

        `;

        historyList.appendChild(div);

    });
}


function clearHistory() {

    localStorage.removeItem("healthHistory");

    loadHistory();

    alert("Health history cleared.");
}


// ============================================
// DOCTOR CONSULTATION
// ============================================

function bookDoctor(doctorName) {

    const message =
        document.getElementById("bookingMessage");

    message.innerHTML = `

        <div class="care-card">

            <h2>✅ Consultation Request Submitted</h2>

            <p>
                Your demo consultation request with
                <strong>${doctorName}</strong>
                has been submitted.
            </p>

            <p>
                You can now continue to your health history.
            </p>

        </div>

    `;

    message.scrollIntoView({
        behavior: "smooth"
    });
}


// ============================================
// LOAD HISTORY WHEN PAGE OPENS
// ============================================

document.addEventListener(
    "DOMContentLoaded",
    function () {

        loadHistory();

    }
);