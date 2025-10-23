export let cart = JSON.parse(localStorage.getItem('cart'))
if(!cart){
  cart = [
    {
      productId: 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
      quantity: 2,
      deliveryoptionId : '1'
    },{
      productId: '15b6fc6f-327a-4ec4-896f-486349e85a3d',
      quantity: 1,
      deliveryoptionId : '2'
    }
]
}


function savetolocalStorage(){
  localStorage.setItem('cart',JSON.stringify(cart))
}

export function addtoCart(productId){

    let matchingIterm;

    cart.forEach((cartIterm)=>{
      if(productId===cartIterm.productId){
         matchingIterm = cartIterm
      }
    })

    if(matchingIterm){
      matchingIterm.quantity+=1;
    }else{  
      cart.push({
      productId: productId,
      quantity : 1,
      deliveryoptionId: '1'

    })}
    savetolocalStorage();
  }

  export function removefromCart (productId){
    const newcart = []
    cart.forEach((cartItem)=>{
      if(cartItem.productId !== productId){
        newcart.push(cartItem)
        
      }
    })
    cart = newcart;
    savetolocalStorage();
  }

  export function updatedeliveryOption (productId,deliveryOptionId){
     let matchingIterm;

    cart.forEach((cartIterm)=>{
      if(productId===cartIterm.productId){
         matchingIterm = cartIterm
      }
    })

    matchingIterm.deliveryoptionId = deliveryOptionId

    savetolocalStorage();
  }