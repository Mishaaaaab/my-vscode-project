function calculatePrice() {
    let distance = Number(document.getElementById("distance").value);
    let weight = Number(document.getElementById("weight").value);
    let transport = Number(document.getElementById("transport").value);

    if (distance <= 0 || weight <= 0) {
        document.getElementById("result").innerText =
            "Please enter valid distance and weight.";
        return;
    }

    let total = (distance * transport) + (weight * 0.2);

    document.getElementById("result").innerText =
        "Estimated transportation cost: " +
        total.toFixed(2) +
        " EUR";
}

function calculateSmallCargo() {
    let distance = Number(document.getElementById("distance").value);
    let weight = Number(document.getElementById("weight").value);

    if (distance <= 0 || weight <= 0) {
        document.getElementById("result").innerText =
            "Please enter valid distance and weight.";
        return;
    }

    let baseFee = 5;
    let pricePerKm = 0.35;
    let weightFee = weight * 0.05;

    let total = baseFee + (distance * pricePerKm) + weightFee;

    document.getElementById("result").innerText =
        "Small cargo by regular car: " +
        total.toFixed(2) +
        " EUR";
}