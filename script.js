const requiredDocuments = {
    pan: [
        "Aadhaar Card (Identity & Address Proof)",
        "Passport Size Photograph",
        "Signature on White Paper",
        "Supporting Documents (For Correction)"
    ],
    job: [
        "Educational Certificates",
        "Photo ID Proof",
        "Caste/Income Certificate (If Applicable)",
        "Photograph & Signature"
    ],
    caste: [
        "Photo & Signature",
        "Father/Husband Caste Certificate",
        "Residence Proof",
        "Ration Card"
    ],
    domi: [
        "Photo & Signature",
        "10-15 Years Residence Proof"
    ],
    non: [
        "Photo & Signature",
        "Address Proof",
        "Identity Proof"
    ],
    inc: [
        "Photo & Signature",
        "Aadhaar Card",
        "Salary Slip / ITR / Electricity Bill"
    ],
    aadhar: [
        "Original Aadhaar Card",
        "Aadhaar Linked Bank Account",
        "Registered Mobile Number",
        "Fingerprint Authentication"
    ]
};

function toggleDocs(card, key) {

    const box = card.querySelector(".card-documents");
    const ul = box.querySelector("ul");

    if (!requiredDocuments[key]) return;

    document.querySelectorAll(".card-documents").forEach(item => {
        if (item !== box) item.style.display = "none";
    });

    if (box.style.display === "block") {
        box.style.display = "none";
        return;
    }

    ul.innerHTML = "";

    requiredDocuments[key].forEach(doc => {
        const li = document.createElement("li");
        li.textContent = doc;
        ul.appendChild(li);
    });

    box.style.display = "block";
}

function toggleMenu() {
    document.querySelector(".nav-links").classList.toggle("active");
}

/* 🔥 THIS IS THE IMPORTANT PART */
document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        document.querySelector(".nav-links").classList.remove("active");
    });
});