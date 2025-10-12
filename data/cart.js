export const cart = [
    
]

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
      quantity : 1

    })}
}
