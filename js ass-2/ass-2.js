const all_drinks = () => {
  let url = `https://www.thecocktaildb.com/api/json/v1/1/search.php?s=c`;
  fetch(url)
    .then(res => res.json())
    .then(data => {
      display_drink(data.drinks.slice(0, 8)); 
    })
    .catch(err => console.error("Error fetching drinks:", err));
};

const display_drink = (drinks) => {
  const drinkContainer = document.getElementById("drinksContainer");
  drinkContainer.innerHTML = ""; 

  if (!drinks || drinks.length === 0) {
    drinkContainer.innerHTML = `<p>No drinks found!</p>`;
    return;
  }

  drinks.forEach(element => {
    const div = document.createElement("div");
    div.classList.add("drink-card");

    div.innerHTML = `
      <img src="${element.strDrinkThumb}" alt="${element.strDrink}" />
      <h5>${element.strDrink}</h5>
      <p>${element.strCategory}</p>
      <p>${element.strInstructions.slice(0, 15)}...</p>
      <button onclick="handle_cart('${element.strDrink}')">Add to Group</button>
      <button onclick="details_drink('${element.idDrink}')">Details</button>
    `;

    drinkContainer.appendChild(div);
  });
};

let groupDrinks = [];

const handle_cart = (drinkName) => {
  if (groupDrinks.length >= 7) {
    alert("You cannot add more than 7 drinks to the group!");
    return;
  }
  if (!groupDrinks.includes(drinkName)) {
    groupDrinks.push(drinkName);
    updateGroupList();
  }
};

const updateGroupList = () => {
  const groupContainer = document.getElementById("groupContainer");
  groupContainer.innerHTML = "";
  groupDrinks.forEach(drink => {
    const p = document.createElement("p");
    p.textContent = drink;
    groupContainer.appendChild(p);
  });

  document.getElementById("groupCount").innerText = groupDrinks.length;
};

const search_drinks = () => {
  let searchText = document.getElementById("searchInput").value.trim();
  let url = `https://www.thecocktaildb.com/api/json/v1/1/search.php?s=${searchText}`;

  fetch(url)
    .then(res => res.json())
    .then(data => {
      if (!data.drinks) {
        document.getElementById("drinksContainer").innerHTML = `<p>No drinks found!</p>`;
      } else {
        display_drink(data.drinks);
      }
    })
    .catch(err => console.error("Error searching drinks:", err));
};

const details_drink = (id) => {
    let x=parseInt(id);
    console.log(x);
    fetch(`https://www.thecocktaildb.com/api/json/v1/1/lookup.php?i=${id}`)
    .then(res => res.json())
    .then(data => {
     data.drinks.forEach(drink => {

            document.getElementById("modal-body").innerHTML = `
                <img class="img-fluid rounded m-1" src="${drink.strDrinkThumb}" alt="${drink.strDrink}">
                <h4>Details</h4>
                <p><b>Category:</b> ${drink.strCategory}</p>
                <p><b>Alcoholic:</b> ${drink.strAlcoholic}</p>
                <p><b>Instructions:</b> ${drink.strInstructions}</p>
            `;
        });

        const modal = new bootstrap.Modal(document.getElementById("detailsModal"));
        modal.show();
    });
};

document.getElementById("searchBtn").addEventListener("click", search_drinks);


all_drinks();
