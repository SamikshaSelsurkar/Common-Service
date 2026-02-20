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

function showDocs(docKey) {

    const docSection = document.getElementById("documents-section");
    const docList = document.getElementById("docList");

    if (!requiredDocuments.hasOwnProperty(docKey)) {
        alert("Documents not available.");
        return;
    }

    docList.innerHTML = "";

    requiredDocuments[docKey].forEach(doc => {
        const li = document.createElement("li");
        li.textContent = doc;
        docList.appendChild(li);
    });

    docSection.style.display = "block";

    // Smooth scroll to documents
    docSection.scrollIntoView({ behavior: "smooth" });
}

function toggleMenu() {
    document.querySelector(".nav-links").classList.toggle("active");
}