function getAllProducts(){
  fetch('https://fakestoreapi.com/products')
  .then(response => response.json())
  .then(data => {
    console.log(data);
    data.forEach(prod => {
        printAllProducts(prod);
    });
    
  });


}

function printAllProducts(product){

  let divEle =  document.createElement("div");
  divEle.style.width="300px";
  divEle.style.boxShadow="0 0 10px red";
  divEle.style.margin="10px";
  divEle.style.padding="15px";
  divEle.style.textAlign="center";

  let prodImg= document.createElement("img");
  prodImg.src=product.image;
  prodImg.height='250';
  prodImg.width='250';

   let productHeading = document.createElement("h4");
   productHeading.innerText = product.title;
   productHeading.style.color='green';

   let price = document.createElement("h3");
   price.innerText = `Price : ${product.price}`;
   price.style.color='red';

   let button = document.createElement("button");
   button.innerText="Add To Cart";
   button.classList.add("btn"); 


  divEle.appendChild(prodImg);
  divEle.appendChild(productHeading);
  divEle.appendChild(price);
  divEle.appendChild(button);


  document.querySelector("#allProducts").appendChild(divEle);

}