async function loadRestaurants() {

    try {
        const response = await fetch("restaurants.json");

        if (!response.ok) {
            throw new Error("Failed to load restaurant data");
        }

        const restaurants = await response.json();

        const restaurantList =
            document.getElementById("restaurantList");

        restaurantList.innerHTML = "";

        restaurants.forEach(function(restaurant) {

            const card = document.createElement("div");

            card.className = "card";

            card.innerHTML = `
                <h2>${restaurant.name}</h2>
                <p><b>Category:</b> ${restaurant.category}</p>
                <p><b>Location:</b> ${restaurant.location}</p>
            `;

            restaurantList.appendChild(card);

        });

    } catch (error) {

        document.getElementById("restaurantList").innerHTML =
            "<p>Error loading restaurant details!</p>";

        console.log(error);

    }
}