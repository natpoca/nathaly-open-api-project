// --- Dog API Fetch ---

function getRandomDog() {
fetch("https://api.thedogapi.com/v1/images/search")
    .then(function (response) {
        return response.json();
    })
    .then(function (data) {

        const dogImage = document.getElementById("dog-image");

        dogImage.src = data[0].url;
    })
        .catch(function(error) {
            console.error("Error fetching dog data:", error);
        });
    }

    // --- Dog Gallery Fetch ---

function getDogGallery() {

    fetch("https://api.thedogapi.com/v1/images/search?limit=5")
        .then(function (response) {
            return response.json();
        })
        .then(function (data) {

            console.log("Dog gallery data", data);

            const gallery = document.getElementById("dog-gallery");

            gallery.innerHTML = "";

            data.forEach(function (dog) {
                const img = document.createElement("img");

                img.src = dog.url;
                img.width = 200;

                gallery.appendChild(img);
            });
        })
        .catch(function (error) {
            console.error("Error fetching dog gallery data:", error);
        });
}
getRandomDog();