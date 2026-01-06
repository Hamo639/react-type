

export const validationProduct=(product:{title:string,description:string,imageURL:string,price:string})=>{
  const imageUrlRegex =
  /^(https?:\/\/.*\.(?:png|jpg|jpeg|gif|webp|svg))$/.test(product.imageURL)
const errors:{title:string,description:string,imageURL:string,price:string}={
  title:"",
  description:"",
  imageURL:"",
  price:"",
}
if (!product.title.trim()||product.title.length<10||product.title.length>50) {
  errors.title="product title not validate"
}
if (!product.description.trim()||product.description.length<10||product.description.length>200) {
  errors.description="product description not validate"
}
if(!product.imageURL.trim()||!imageUrlRegex){
  errors.imageURL="product ImageUrl not validate"
}
if(!product.price.trim()||isNaN(Number(product.price))){
  errors.price="product price not validate"
}


return errors
}
