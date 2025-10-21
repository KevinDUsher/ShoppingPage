export async function getItems(){
  const res = await fetch('https://fakestoreapi.com/products');
  const json = await res.json();
  return categorize(json);
}

function categorize(data){
  if(data == null){return;}
  let cat = [];
  let index = -1;
  let currentCat = null;
  for(let i = 0; i < data.length; i++){
    if(currentCat != data[i].category){
      index++;
      currentCat = data[i].category;
      cat.push({category: data[i].category, items: [{title: data[i].title ,imageurl: data[i].image, price: data[i].price}]});
    }
    else{
      cat[index].items.push({title: data[i].title ,imageurl: data[i].image, price: data[i].price});
    }
  }
  return cat;
}