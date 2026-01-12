// Store contacts
let contacts = [
    { name: "fahmeeda", phone: "7736288784" },
    { name: "Azeem", phone: "808922442" }
];

// Display contacts when page loads
displayContacts(contacts);

// Function to display contacts
function displayContacts(list) {
    const contactList = document.getElementById("contactList");
    contactList.innerHTML = "";

    list.forEach((contact, index) => {
        const li = document.createElement("li");
        li.innerHTML = `
            ${contact.name} - ${contact.phone}
            <button onclick="deleteContact(${index})">X</button>
        `;
        contactList.appendChild(li);
    });
}

// Function to add a new contact
function addContact() {
    const name = document.getElementById("name").value;
    const phone = document.getElementById("phone").value;

    if (name === "" || phone === "") {
        alert("Please enter all fields");
        return;
    }

    contacts.push({ name, phone });
    displayContacts(contacts);

    document.getElementById("name").value = "";
    document.getElementById("phone").value = "";
}

// Function to delete a contact
function deleteContact(index) {
    contacts.splice(index, 1);
    displayContacts(contacts);
}

// Function to search contacts
function searchContact() {
    const searchValue = document.getElementById("search").value.toLowerCase();

    const filtered = contacts.filter(contact =>
        contact.name.toLowerCase().includes(searchValue) ||
        contact.phone.includes(searchValue)
    );

    displayContacts(filtered);
}
