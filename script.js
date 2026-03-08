let title = document.getElementById("title");
let price = document.getElementById("price");
let taxes = document.getElementById("taxes");
let ads = document.getElementById("ads");
let discount = document.getElementById("discount");
let total = document.getElementById("total");
let count = document.getElementById("count");
let category = document.getElementById("category");
let sumbit = document.getElementById("sumbit");

let mood = "create";
let tmp;

// calculate the total of price
function getTotal() {
  if (price.value != "") {
    let result = +price.value + +ads.value + +taxes.value - +discount.value;
    total.innerHTML = result;
    total.style.background = "#040";
  } else {
    total.innerHTML = "";
    total.style.background = "red";
  }
}

//create
let datapro;
if (localStorage.product != null) {
  datapro = JSON.parse(localStorage.product);
} else {
  datapro = [];
} // to keep saveing the data whatever happen

sumbit.onclick = function () {
  let newPro = {
    title: title.value,
    price: price.value,
    taxes: taxes.value,
    ads: ads.value,
    discount: discount.value,
    total: total.innerHTML,
    count: count.value,
    category: category.value,
    //create an object
  };

  if (
    title.value != "" &&
    price.value != "" &&
    category.value != "" &&
    newPro.count < 100
  ) {
    if (mood === "create") {
      if (newPro.count > 1) {
        for (let i = 1; i < newPro.count; i++) datapro.push(newPro);
      } else {
        datapro.push(newPro);
      } //push the data to the array
    } else {
      datapro[tmp] = newPro;
      mood = "create";
      sumbit.innerHTML = "Create";
      count.style.display = "block";
    }
    clearData();
  }

  localStorage.setItem("product", JSON.stringify(datapro));
  //we save the data in the array 'datapro' under the item 'product'
  //clear the writing data
  showData(); //print the old data
};
//clear input
function clearData() {
  title.value = "";
  price.value = "";
  ads.value = "";
  taxes.value = "";
  discount.value = "";
  total.innerHTML = "";
  count.value = "";
  category.value = "";
}

//read
function showData() {
  getTotal();
  let table = ""; //empty table
  for (let i = 0; i < datapro.length; i++) {
    //for loop will visite all the product one by one
    table += ` <tr>
                     <td>${i + 1}</td>
                     <td>${datapro[i].title}</td>
                     <td>${datapro[i].price}</td>
                     <td>${datapro[i].taxes}</td>
                     <td>${datapro[i].ads}</td>
                     <td>${datapro[i].discount}</td>
                     <td>${datapro[i].total}</td>
                     <td>${datapro[i].category}</td>
                     <td><button onclick="updateData(${i})" id="update">update</button></td>
                    <td><button onclick="deleteData(${i})" id="delete">delete</button></td>


                </tr>`; //write html code
  }

  document.getElementById("tbody").innerHTML = table; //put the code in the html file so it can be printed
  let btnDelete = document.getElementById("deleteAll"); //this part use to delete all the data
  if (datapro.length > 0) {
    //if he found data he will show the button
    btnDelete.innerHTML = `
    <button onclick="deleteAll()" >delete All (${datapro.length - 1})</button>

        `;
  } else {
    btnDelete.innerHTML = "";
  }
}
showData(); //print the new data

//delete
function deleteData(i) {
  datapro.splice(i, 1); //will delete from the array
  localStorage.product = JSON.stringify(datapro); //will update the local storage
  showData(); //reload the new data
}

//delete all
function deleteAll() {
  localStorage.clear(); //delete the array
  datapro.splice(0); //delete all
  showData(); //print the new result
}

//update
function updateData(i) {
  title.value = datapro[i].title;
  price.value = datapro[i].price;
  ads.value = datapro[i].ads;
  taxes.value = datapro[i].taxes;
  discount.value = datapro[i].discount;
  getTotal();
  count.style.display = "none";
  category.value = datapro[i].category;
  sumbit.innerHTML = "Update";
  mood = "update";
  tmp = i;
  scroll({
    top: 0,
    behavior: "smooth",
  });
}
//search
let searchMood = "title";

function getSearchMood(id) {
  let search = document.getElementById("search");
  if (id == "searchTitle") {
    searchMood = "title";
    search.placeholder = "Search By Title";
  } else {
    searchMood = "category";
    search.placeholder = "Search By Categroy";
  }
  search.focus();
  search.value = "";
  showData();
}

function searchData(value) {
  let table = "";

  if (searchMood == "title") {
    for (let i = 0; i < datapro.length; i++) {
      if (datapro[i].title.includes(value)) {
        table += ` <tr>
                    <td>${i}</td>
                    <td>${datapro[i].title}</td>
                    <td>${datapro[i].price}</td>
                    <td>${datapro[i].taxes}</td>
                    <td>${datapro[i].ads}</td>
                    <td>${datapro[i].discount}</td>
                    <td>${datapro[i].total}</td>
                    <td>${datapro[i].category}</td>
                    <td><button onclick="updateData(${i})">update</button></td>
                    <td><button onclick="deleteData(${i})">delete</button></td>
                </tr>`;
      }
    }
  } else {
    for (let i = 0; i < datapro.length; i++) {
      if (datapro[i].category.includes(value)) {
        table += ` <tr>
                    <td>${i}</td>
                    <td>${datapro[i].title}</td>
                    <td>${datapro[i].price}</td>
                    <td>${datapro[i].taxes}</td>
                    <td>${datapro[i].ads}</td>
                    <td>${datapro[i].discount}</td>
                    <td>${datapro[i].total}</td>
                    <td>${datapro[i].category}</td>
                    <td><button onclick="updateData(${i})">update</button></td>
                    <td><button onclick="deleteData(${i})">delete</button></td>
                </tr>`;
      }
    }
  }

  document.getElementById("tbody").innerHTML = table;
  clearData();
}

//clean data
