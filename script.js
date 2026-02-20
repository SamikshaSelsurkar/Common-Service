// Documents Data Structure for easy lookup
const requiredDocuments = {
    pan: [
        "Aadhaar Card (for identity and address proof)",
        "Photograph (Passport size)",
        "Signature (Scanned copy on white paper)",
        "Other supporting documents if applying for correction/change"
    ],
    job: [
        "Educational Certificates (Mark sheets/Degrees)",
        "Photo ID Proof (e.g., Aadhaar, Voter ID)",
        "Caste/Income Certificate (if applicable for reservation/fee concession)",
        "Passport size Photograph and Signature"
    ],
    caste: [
        "Applicant's Photo and Signature",
        "Father/Husband's Caste Certificate (if available)",
        "Domicile Certificate or Residence Proof (e.g., 10th/12th mark sheet, Voter ID)",
        "Ration Card or other residence proof"
    ],
    domi: [
        "Applicant's Photo and Signature",
        "Proof of Residence for the last 10 or 15 years (School/College leaving certificates, Voter ID, Rent Agreement, Electricity/Water Bill copies)"
    ],
    non: [
        "Applicant's Photo and Signature",
        "Address Proof (Aadhaar/Voter ID)",
        "Identity Proof (Aadhaar/PAN)"
    ],
    inc: [
        "Applicant's Photo and Signature",
        "Aadhaar Card",
        "Salary Slip / ITR Copy (if employed) or Latest Electricity/Water Bill (for self-employed/unemployed proof)"
    ],
        aadhar: [
        "Original Aadhaar Card",
        "Aadhaar Linked Bank Account",
        "Registered Mobile Number linked with Bank",
        "Fingerprint Authentication (Biometric Required)",
        "Minimum Balance (for withdrawal if applicable)"
    ]
};

const modal = document.getElementById("docModal");
const docList = document.getElementById("docList");

// Function to open modal and populate list
function showDocs(docKey) {

    if (!requiredDocuments.hasOwnProperty(docKey)) {
        alert("Documents not available for this service.");
        return;
    }

    const docs = requiredDocuments[docKey];

    docList.innerHTML = '';

    docs.forEach(doc => {
        const li = document.createElement('li');
        li.textContent = doc;
        docList.appendChild(li);
    });

    modal.style.display = "block";
}

// Function to close modal
function closeModal() {
    modal.style.display = "none";
}

// Close modal if the user clicks outside of it
window.onclick = function(event) {
    if (event.target == modal) {
        closeModal();
    }
}

// Contact Form Validation (Kept from your original script)
document.getElementById("contactForm")?.addEventListener("submit", function(e) {
    e.preventDefault();

    let name = document.getElementById("name")?.value.trim();
    let email = document.getElementById("email")?.value.trim();
    let message = document.getElementById("message")?.value.trim();

    if (name === "" || email === "" || message === "") {
        alert("Please fill all fields!");
        return;
    }

    if (!email.includes("@")) {
        alert("Please enter a valid email!");
        return;
    }

    alert("Message sent successfully! (Note: Actual form submission logic is missing in this snippet)");
});

// Removed toggleDocs as it was for a different type of document display, and showDocs is now the primary function.