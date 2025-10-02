let redBtn = document.getElementById("red");
let blueBtn = document.getElementById("blue");
let blackBtn = document.getElementById("black");
let foto = document.getElementById("foto");

redBtn.onclick = function() {
    foto.src = "../../assets/sudadera_nike_gris.png";
}

blueBtn.onclick = function() {
    foto.src = "../../assets/arkana_blue_md.jpg";
}

blackBtn.onclick = function() {
    foto.src = "../../assets/sudadera_nike_negra.png";
}

function calculate(){
  var result = document.getElementById("result");

  var weight = parseInt(document.getElementById("weight").value);
  document.getElementById("weight-val").textContent = weight + " kg";

  var height = parseInt(document.getElementById("height").value);
  document.getElementById("height-val").textContent = height + " cm";

  result.textContent = category;

  if( weight < 70 && height < 159 ){
      category = "XS";
      result = "XS"
      result.style.color = "#ffc44d";
  }
  else if( weight < 80 && height < 169 ){
      category = "S";
      result = "S";
      result.style.color = "#0be881";
  }
  else if( weight < 90 && height < 179 ){
      category = "M";
      result = "M";
      result.style.color = "#ff884d";
  }
  else if( weight < 100 && height < 189 ){
      category = "L";
      result = "L";
      result.style.color = "#ff5e57";
  }
  else if( weight < 110 && height < 199 ){
    category = "XL";
    result = "XL";
    result.style.color = "#ff5e57";
}
else if( weight < 120 && height < 209 ){
  category = "XXL";
  result = "XXL";
  result.style.color = "#ff5e57";
}
else{
  category = "3XL";
  result = "3XL";
  result.style.color = "#ff5e57";
}
  document.getElementById("category").textContent = category;
}






