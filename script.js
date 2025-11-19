const basket = [];
// make a new empty box called 'basket'
// we will put all the fruits that the user adds into this box later

function addFruit() {
  // this function will run when the user clicks the "Add Fruit" button

  const fruit = prompt("Please enter a fruit:");
  // show a pop-up box asking the user to type a fruit name
  // whatever the user types will be saved inside the variable called 'fruit'
  
  if (!fruit) {
    // if the user didn’t type anything (fruit is empty)
    alert("Please enter a fruit!");
    // show a message telling them to type something
    return; 
    // stop the function here (don’t continue)
  }

  basket.push(fruit);
  // put the new fruit into the basket (add to the list)
  alert(`${fruit} added to basket!`) //this give result in popup
  
  //document.getElementById("basket-message").textContent = `${fruit} added to basket!`;
  // change the text inside the <p id="basket-message"> part of the webpage to say “(fruit name) added to basket!”
  //this code for result under view basket button
}

function viewBasket() {
  // this function will run when the user clicks the "View Basket" button

  const message = document.getElementById("basket-message");
  // find the <p> tag on the page with id="basket-message"
  // so we can change its text later

  if (basket.length === 0) {
    // check if the basket is empty (no fruits inside)
    alert("Your basket is empty"); //this result is in popup

    //message.textContent = "Your basket is empty.";
    // this will show message at the page (under view basket)
  
  } else {
    // if the basket has fruits
    alert("Fruits in your basket:\n" + basket.join("\n")); //this result is in popup
    
    //message.textContent = "Fruits in your basket:\n" + basket.join("\n");
    // show the list of fruits inside the <p> tag under view basket button
    // the "\n" means make a new line between each fruit
  }
}
