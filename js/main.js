// (function getApi() {
//     var xhttp = new XMLHttpRequest();
//     xhttp.onreadystatechange = function() {
//         if (this.readyState == 4 && this.status == 200) {
//             var element = this.responseText;
//             var haneen = JSON.parse(element);
//             var data = haneen.products;
            
//              var myText = "";
//              for(var i =0; i<data.length; i++){

//              var cartoona =
//                               `
//                 <div class="col-md-4 mb-4 text-center">
//                 <img src="${data[i].images[0]}" style="height:359px" class = img-fluid>
//                 <h2>${data[i].title}</h2>
//                 <h5>${data[i].category}</h5>
//                 <h5>${data[i].price}$</h5>
                
//                  </div>

//                  `;
//                  myText = myText + cartoona;
                   
  
  

//         }
//         document.querySelector(".test").innerHTML = myText ;
//     }
// }

//     xhttp.open("Get", "https://dummyjson.com/products",true);
//     xhttp.send();
// } )();

// (async function getApi() {
//   var element = await fetch ('https://jsonplaceholder.typicode.com/photos');
//   var data = await element.json();
//   var myText = "";
//   for(var i =0; i<data.length; i++){

//  var cartoona =
//                    `
//                 <div class="col-md-4 mb-4 text-center">
//                 <img src="${data[i].url}" class = img-fluid>
//                 <h2>${data[i].title}</h2>
//                 <h5>${data[i].id}</h5>
//                  </div>

//                  `;
//                  myText = myText + cartoona;
                   
//   }
//   document.querySelector(".test").innerHTML = myText ;



// })();

(fetch("https://forkify-api.jonas.io/api/v2/recipes?search=pizza")
.then(function(element) {
    return element.json();
})
.then(function(haneen) {
    var data = haneen.data.recipes;
    var myText = "";
    for(var i =0; i<data.length; i++){

 var cartoona =
                   `
                <div class="col-md-4 mb-4 text-center">
                <img src="${data[i].image_url}" style="height:359px" class = img-fluid>
                <h2>${data[i].title}</h2>
                <h5>${data[i].publisher}</h5>
                 </div>

                 `;
                 myText = myText + cartoona;
                   
  }
  document.querySelector(".test").innerHTML = myText ;

}))();