


//     let products = [];
   
//     const container = document.getElementById('products-container');
  
//     fetch('https://dummyjson.com/products')
//       .then((response) => response.json())
//       .then((data) => {
//         products = data.products;
       
        
       
        
  
//         products.forEach(product => {
         
         
        
          
//         //   productDiv.innerHTML = `
//         //     <div class="image-container">
//         //       <img src="${product.thumbnail}" alt="${product.title}" />
//         //       <div class="para">
//         //         <p class="Movie-name">${product.title}</p>
//         //         <p class="overview-name">${product.description}</p>
//         //          <p class ="price-name">${product.price}</p>
//         //       </div>
//         //     </div>
//         //   `;
//         //    container.appendChild(productDiv);
//         allData(product)
//         });
        
       
//         const searchBtn = document.getElementById("searchBtn");
  
//         searchBtn.addEventListener("click", () => {
           
       
//   const filteredData =    search();
//           container.innerHTML = '';
  
//           filteredData.forEach(product => {
//             // const productDiv = document.createElement('div');
           
//             // productDiv.innerHTML = `
//             //   <div class="image-container">
//             //     <img src="${product.thumbnail}" alt="${product.title}" />
//             //     <div class="para">
//             //       <p class="Movie-name">${product.title}</p>
//             //       <p class="overview-name">${product.description}</p>
//             //        <p class ="price-name">${product.price}</p>
//             //     </div>
//             //   </div>
//             // `;
//             // return container.appendChild(productDiv);
//             allData(product)
//           });

//         });

//         const sortSelect = document.getElementById("sortBy");

// sortSelect.addEventListener("change", () => {
//   const selectedOption = sortSelect.value;
// //   let sortedProducts = [...products]; 
// let sortedProducts = products;
// // keep original array
//   if (selectedOption === "atoz") {
//     sortedProducts.sort((a, b) => a.price - b.price); 
//   } else if (selectedOption === "ztoa") {
//     sortedProducts.sort((a, b) => b.price - a.price); 
//   }

//   container.innerHTML = '';

//   sortedProducts.forEach(product => {
//     // const productDiv = document.createElement('div');
   
   
// allData(product)


//   });
// });
// // price range select starts from here


// const priceRange = document.getElementById("priceRange");
// const priceValue = document.getElementById("priceValue");

// priceRange.addEventListener("input", () => {
//   const selectedPrice = parseInt(priceRange.value);
//   priceValue.textContent = selectedPrice;

//   const filteredByPrice = products.filter(product => product.price <= selectedPrice);

//   container.innerHTML = '';

//   filteredByPrice.forEach(chirag => {
//     allData(chirag);
//   });
// });

//       });
//       function allData(product){
//         const productDiv = document.createElement('div');
//         productDiv.classList.add('poster-container');

//         productDiv.innerHTML = `
//         <div class="image-container">
//           <img src="${product.thumbnail}" alt="${product.title}" />
//           <div class="para">
//             <p class="Movie-name">${product.title}</p>
//             <p class="overview-name">${product.description}</p>
//              <p class ="price-name">${product.price}</p>
//           </div>
//         </div>
//       `;
//       container.appendChild(productDiv);

//       }



//       function search(){
//         const searchInput = document.getElementById("searchInput");

//         const searchData = searchInput.value.toLowerCase();
//         const filteredData = products.filter(product =>
//           product.title.toLowerCase().includes(searchData)
//         );
// return filteredData;
//     }







let products = [];

const container = document.getElementById('products-container');

fetch('https://dummyjson.com/products')
  .then((response) => response.json())
  .then((data) => {
    products = data.products;
 

    products.forEach(product => {
      allData(product);
    });

    const searchBtn = document.getElementById("searchBtn");
    searchBtn.addEventListener("click", () => {
    //   const filteredData = search(products);
    //   const filteredByPrice = filterByPrice(filteredData);
    //   const sortedProducts = sortProducts(filteredByPrice);
      allFilters()

    //   container.innerHTML = '';
    // sortedProducts.forEach(product => allData(product));
    });

    const sortSelect = document.getElementById("sortBy");
    sortSelect.addEventListener("change", () => {

    //   const sortedProducts = sortProducts(products);
    //   const filteredData = search(sortedProducts);
    //   const filteredByPrice = filterByPrice(filteredData);
      allFilters()

    //   container.innerHTML = '';
    //   filteredByPrice.forEach(product => allData(product));
    });

    const priceRange = document.getElementById("priceRange");
    // const priceValue = document.getElementById("priceValue");
    priceRange.addEventListener("input", () => {
    //   const filteredByPrice = filterByPrice(products);
    //   const filteredData = search(filteredByPrice);
    //   const sortedProducts = sortProducts(filteredData);

      allFilters()

      ;
      
    //   container.innerHTML = '';
    //   sortedProducts.forEach(product => allData(product));
    });
  });

function allData(product) {
  const productDiv = document.createElement('div');
  productDiv.classList.add('poster-container');
  productDiv.innerHTML = `
    <div class="image-container">
      <img src="${product.thumbnail}" alt="${product.title}" />
      <div class="para">
        <p class="Movie-name">${product.title}</p>
        <p class="overview-name">${product.description}</p>
        <p class ="price-name">${product.price}</p>
      </div>
    </div>
  `;
  container.appendChild(productDiv);
}

function search(products) {
  const searchInput = document.getElementById("searchInput");
  const searchData = searchInput.value.toLowerCase();
  return products.filter(product => product.title.toLowerCase().includes(searchData));
}



function sortProducts(sortedProducts) {
  const sortSelect = document.getElementById("sortBy");
  const selectedOption = sortSelect.value;
//   let sortedProducts = [...products];

  if (selectedOption === "atoz") {
    sortedProducts.sort((a, b) => a.price - b.price);
  } else if (selectedOption === "ztoa") {
    sortedProducts.sort((a, b) => b.price - a.price);
  }

  return sortedProducts;
}


function filterByPrice(products) {
  const priceRange = document.getElementById("priceRange");
  const priceValue = document.getElementById("priceValue");
  const selectedPrice = parseInt(priceRange.value);
  priceValue.textContent = selectedPrice;

  return products.filter(product => product.price <= selectedPrice);
}


function allFilters(){

    const filteredByPrice = filterByPrice(products);
    const filteredData = search(filteredByPrice);
    const sortedProducts = sortProducts(filteredData);
    container.innerHTML = '';
    sortedProducts.forEach(product => allData(product));


}


// this is the simplest method for this

// let products = [];

// const container = document.getElementById('products-container');

// fetch('https://dummyjson.com/products')
//   .then((response) => response.json())
//   .then((data) => {
//     products = data.products;
//     applyAllFilters();

//     document.getElementById("searchBtn").addEventListener("click", applyAllFilters);
//     document.getElementById("sortBy").addEventListener("change", applyAllFilters);
//     document.getElementById("priceRange").addEventListener("input", applyAllFilters);
//   });

// function allData(product) {
//   const productDiv = document.createElement('div');
//   productDiv.classList.add('poster-container');
//   productDiv.innerHTML = `
//     <div class="image-container">
//       <img src="${product.thumbnail}" alt="${product.title}" />
//       <div class="para">
//         <p class="Movie-name">${product.title}</p>
//         <p class="overview-name">${product.description}</p>
//         <p class ="price-name">${product.price}</p>
//       </div>
//     </div>
//   `;
//   container.appendChild(productDiv);
// }

// function search(productsToFilter) {
//   const searchInput = document.getElementById("searchInput");
//   const searchData = searchInput.value.toLowerCase();
//   return productsToFilter.filter(product => product.title.toLowerCase().includes(searchData));
// }

// function sortProducts(productsToSort) {
//   const sortSelect = document.getElementById("sortBy");
//   const selectedOption = sortSelect.value;
//   let sortedList = [...productsToSort];

//   if (selectedOption === "atoz") {
//     sortedList.sort((a, b) => a.price - b.price);
//   } else if (selectedOption === "ztoa") {
//     sortedList.sort((a, b) => b.price - a.price);
//   }

//   return sortedList;
// }

// function filterByPrice() {
//   const priceRange = document.getElementById("priceRange");
//   const priceValue = document.getElementById("priceValue");
//   const selectedPrice = parseInt(priceRange.value);
//   priceValue.textContent = selectedPrice;

//   return products.filter(product => product.price <= selectedPrice);
// }

// function applyAllFilters() {
//   let filteredByPrice = filterByPrice();
//   let filteredBySearch = search(filteredByPrice);
//   let finalResults = sortProducts(filteredBySearch);

//   container.innerHTML = '';
//   finalResults.forEach(product => allData(product));
// }









  
  