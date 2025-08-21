

  

 const apiData =  fetch('https://dummyjson.com/products')
  .then((response) => {
    // console.log(response.json())
    return response.json();
  })
  .then((data) => {
    console.log(data);
  })


  



//   with function
// function getApiData() {
//     return fetch('https://dummyjson.com/products')
//       .then(res => res.json())
//       .then(data => {
//         console.log('Fetched data:', data);
//         return data;
//       })
//       .catch(error => {
//         console.error('Error fetching products:', error);
//       });
//   }
//   getApiData();
 
  

 

 
