function calculatePrice() {
    let distance = document.getElementById("distance").value;
    let weight = document.getElementById("weight").value;
    let transport = document.getElementById("transport").value;

    if (distance <= 0 || weight <= 0) {
        document.getElementById("result").innerText =
            "Please enter valid distance and weight.";
        return;
    }

    let total = (distance * transport) + (weight * 0.2);

    document.getElementById("result").innerText =
        "Estimated transportation cost: " + total.toFixed(2) + " €";
}

function showRegistrationMessage() {
    document.getElementById("registerMessage").innerText =
        "Registration completed successfully!";
}