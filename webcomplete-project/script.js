// ---------------------
// DONOR REGISTRATION
// ---------------------
function registerDonor(event) {
    event.preventDefault();

    let donor = {
        name: document.getElementById("donorName").value,
        age: document.getElementById("donorAge").value,
        bg: document.getElementById("donorBG").value,
        phone: document.getElementById("donorPhone").value
    };

    if (donor.bg === "Blood Group") {
        alert("Please select a blood group!");
        return;
    }

    let donors = JSON.parse(localStorage.getItem("donors")) || [];
    donors.push(donor);

    localStorage.setItem("donors", JSON.stringify(donors));
    alert("Donor registered successfully!");
    event.target.reset();
}

// ---------------------
// BLOOD REQUEST FORM
// ---------------------
function requestBlood(event) {
    event.preventDefault();

    let req = {
        hospital: document.getElementById("hospitalName").value,
        bg: document.getElementById("reqBG").value,
        units: document.getElementById("units").value
    };

    if (req.bg === "Blood Group Needed") {
        alert("Please pick a blood group!");
        return;
    }

    let requests = JSON.parse(localStorage.getItem("requests")) || [];
    requests.push(req);
    localStorage.setItem("requests", JSON.stringify(requests));

    alert("Blood request submitted!");
    event.target.reset();
}