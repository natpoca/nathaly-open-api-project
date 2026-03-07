// --- Dog API Fetch ---

fetch("https://api.thedogapi.com/v1/images/search")
    .then(function (response) {
        return response.json();
    })
    .then(function (data) {
        console.log("Dog API Response:", data);

        const dogImage = document.getElementById("dog-image");

        dogImage.src = data[0].url;
    })
    .catch(function(error) {
        console.error("Error fetching dog data:", error);
    });