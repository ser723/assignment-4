/**CSC 372-01 -Assignment 4: Event Handling
  Name: Sarah Robinson
  Date: 09.26.2025

   This script initializes dish cards with "Add to Favorites" buttons,
   handles click events to toggle a dish's favorite status, and manages a
   summary list of favorite dishes along with a running total price.
  */

//Global Variable to track total price
let currentTotalPrice =0.00;

// Function to run on page load to initialize all dish elecemnts
function initializeDishes() {
    // Select all dish elements using the class selector
    const dishElements = document.querySelectorAll('.dish');

    //Loop through each dish element
    dishElements.forEach(dish => {
        //Create and append the Price Tag
        createPriceTag(dish);

        //Create and append the Favorites Button
        const favoriteButton = createFavoriteButton();
        dish.appendChild(favoriteButton);
    
        //Attach the main event handler function to the button 
        favoriteButton.addEventListener('click', toggleFavorite);
    });
}   

//Helper function to create and append the price tag to a dish element
function createPriceTag(dishElement) {  
    //Get price from data attribute
    const price = dishElement.dataset.price;

    //Create new <p> element for price tag
    const priceTag = document.createElement('p');
    priceTag.textContent = `Price: $${price}`;
    priceTag.classList.add('price-tag');// Add a class for styling

    //Append it to the dish
    dishElement.appendChild(priceTag);
}

//Helper function to create the button
function createFavoriteButton() {
    const button = document.createElement('button');
    button.textContent = 'Add to Favorites';
    return button;
}

//The main event handler function (uses 'e' for event object)
function toggleFavorite(e){
    //'e.target' is the button that was clicked
    const button = e.target;

    //The dish element is the button's parent assuming the structure is consistent
    //We need the parent of the button's parent, which is the <figure class="dish">
    const dish = button.closest('.dish');

    //Check if the dish is currently a favorite
    const isFavorite = dish.classList.contains('is-favorite');

    //Get dish data
    const name = dish.dataset.name;
    const price = parseFloat(dish.dataset.price);

     if (isFavorite) {
        // --- REMOVE FROM FAVORITES LOGIC (isFavorite is true) ---

        //  Update visual highlight and button text
        dish.classList.remove('is-favorite');
        button.textContent = 'Add to Favorites';

        //  Remove from Summary List and update total
        removeFromSummary(name, price); 
    } else {
        // --- ADD TO FAVORITES LOGIC (isFavorite is false) ---
        
        // 1. Update visual highlight and button text
        dish.classList.add('is-favorite');
        button.textContent = 'Remove from Favorites';

        //  Add to Summary List and update total
        addToSummary(name, price); // Logic for adding a favorite
    }
 }

 //Function to add a dish to the summary list and update total price
function addToSummary(name, price) {
    const favoritesList = document.getElementById('favorites-list');

    //Create a new list item (li)
    const listItem = document.createElement('li');
    
    //Setup unique id on the list item for easy removal later on
    const safeNameId = name.replace(/\s/g, '-').toLowerCase();
    
   // Each dish's name and price
    listItem.id = `fav-${safeNameId}`; 
    listItem.textContent = `${name} - $${price.toFixed(2)}`;

    //Append the new element to the <ul>
    favoritesList.appendChild(listItem);

    //Update the running total price
    updateTotalPrice(price, 'add');
}
//Function to remove a dish from the summary list and update total price
function removeFromSummary(name, price) {
    //Find the specific <li> element using the unique id
    const safeNameId = name.replace(/\s/g, '-').toLowerCase();
    const listItem = document.getElementById(`fav-${safeNameId}`);
    

    //Remove the element if it exists
    if (listItem) {
        listItem.remove();
    }

    //Update the running total price
    updateTotalPrice(price, 'subtract');
}

//Function to update the running total displayed on the page
function updateTotalPrice(amount, operation) {
    if (operation === "add") {
        currentTotalPrice += amount;
    } else if (operation === "subtract") {
        currentTotalPrice -= amount;        
    }

    //Select the span element
    const totalPriceSpan = document.getElementById('total-price');

    //Ensure total is not negative (in case of logic errors) and update text
    if (currentTotalPrice < 0) currentTotalPrice = 0.00;

    //Format the price to two decimal place and update the DOM
    totalPriceSpan.textContent = `$${currentTotalPrice.toFixed(2)}`;
}

//***Intitialization*** 
//Call the function to start the entire process when the script loads
//The 'defer' attribute in the HTML ensures this runs after the DOM is ready
initializeDishes();


