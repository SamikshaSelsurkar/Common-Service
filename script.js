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
        "TC / Bonafide Certificate",
        "Father's TC",
        "Grandfather / Elder Father's / Aunt's TC",
        "Aadhaar Card (Candidate & Father)",
        "Residence Certificate / Electricity Bill",
        "Ration Card / Tax Receipt",
        "Family Head – 1 Passport Photo"
    ],
    domi: [
       "TC / Bonafide Certificate",
        "Father's TC",
        "Birth Certificate",
        "Aadhaar Card (Candidate & Father)",
        "Residence Certificate / Electricity Bill",
        "Ration Card / Tax Receipt",
        "Family Head – 1 Passport Photo"
    ],
    non: [
        "TC / Bonafide Certificate",
        "Father's TC",
        "Grandfather / Elder Father's / Aunt's TC",
        "Aadhaar Card (Candidate & Father)",
        "Residence Certificate / Electricity Bill",
        "Ration Card / Tax Receipt",
        "Family Head – 1 Passport Photo",
        "Income Certificate (3 Years)"
    ],
     valid: [
        "Caste Certificate",
        "8th / 9th / 10th Leaving Certificate",
        "Father's Primary School Record",
        "Bonafide Certificate",
        "Grandfather / Elder Father's / Aunt's TC",
        "7/12 or Tax Receipt",
        "Form No. 15A",
        "Proof Before 1950 / 1960"
    ],
    inc: [
        "Talathi Income Certificate (1 & 3 Years)",
        "Aadhaar Card",
        "Family Head – 1 Passport Photo"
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