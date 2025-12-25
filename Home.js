function changeTextAndBackground(){
    
   var mainEle = document.querySelector("main");
   var h1 = document.querySelector("main h1");
   var p = document.querySelector("main p");
  
   setInterval(()=>{
     
     if(h1.textContent == "Spark Bit Smiles With Every Play Time."){
        mainEle.style.backgroundImage = "url(https://www.bing.com/th/id/OIP.A3bxcphouD-6eA2WJimKiAHaEo?w=236&h=211&c=8&rs=1&qlt=90&o=6&cb=ucfimg1&dpr=1.5&pid=3.1&rm=2&ucfimg=1)";
        h1.textContent = "Differences in Detail In querySelector And getElementById";
        p.textContent  = "getElementById('my-id') only accepts an ID string without # querySelector('#my-id') accepts any CSS selector (ID with #, classes with .btn, attributes like [data-x], combinators, pseudo-classes, etc.).";
    }else if(h1.textContent == "Differences in Detail In querySelector And getElementById"){
        mainEle.style.backgroundImage = "url('https://tse3.mm.bing.net/th/id/OIP.yckFkG7V9rOV3sVRT3W3ywHaEo?w=248&h=180&c=7&r=0&o=7&cb=ucfimg2&dpr=1.5&pid=1.7&rm=3&ucfimg=1')";
        h1.textContent = "Spark Bit Smiles With Every Play Time.";
        p.textContent  = "getElementById('my-id') only accepts an ID string with";
    }
   },3000);
}