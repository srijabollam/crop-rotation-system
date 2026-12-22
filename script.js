
// Get the form and result elements
const cropForm = document.getElementById("cropForm");
const result = document.getElementById("result");

// Listen for form submission
cropForm.addEventListener("submit", function(event) {

    // Prevent page refresh
    event.preventDefault();

    // Get values entered by the user
    const soil = document.getElementById("soil").value;
    const season = document.getElementById("season").value;
    const previousCrop = document.getElementById("previousCrop").value;
    const rainfall = document.getElementById("rainfall").value;

    // Sample recommendation logic
    let recommendedCrop = "";

    if (season === "kharif" && rainfall === "high") {
        recommendedCrop = "Rice";
    }

    else if (soil === "black" && season === "kharif") {
        recommendedCrop = "Cotton";
    }

    else if (season === "rabi") {
        recommendedCrop = "Wheat";
    }

    else if (rainfall === "low") {
        recommendedCrop = "Millets";
    }

    else if (previousCrop === "rice") {
        recommendedCrop = "Pulses";
    }

    else {
        recommendedCrop = "Maize";
    }

    // Display the recommendation
    result.innerHTML = `
        <h3>🌱 Recommended Crop: ${recommendedCrop}</h3>
        <p>Based on the details you entered.</p>
        <p><strong>Soil:</strong> ${soil}</p>
        <p><strong>Season:</strong> ${season}</p>
        <p><strong>Previous Crop:</strong> ${previousCrop}</p>
        <p><strong>Rainfall:</strong> ${rainfall}</p>
        <p><em>This is a sample rule-based suggestion, not an agricultural or ML-validated prediction.</em></p>
    `;

});
