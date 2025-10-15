import {cart,removefromCart,updatedeliveryOption} from '../data/cart.js'
import { products } from '../data/products.js'
import { formateCurrancy } from './utils/money.js';
import dayjs from 'https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js';
import { deliveryOptions } from '../data/deliveryOptions.js';

const today = dayjs()
const deliverydate = today.add(7,'days')
console.log(deliverydate.format('dddd, MMMM D'));

function renderorderSummery (){

let cartsummeryHTML = '';

cart.forEach((cartIterm)=>{
    const productId = cartIterm.productId;

    let matchingProduct;
    products.forEach((product)=>{
        if(product.id === productId){
            matchingProduct = product
        }
    })

    const delivertoptionId = cartIterm.deliveryoptionId;

    let deliveryOption;

    deliveryOptions.forEach((option)=>{
        if(option.id === delivertoptionId){
          deliveryOption = option
        }
    })

     const today = dayjs();
    const deliveryDate = today.add(
      deliveryOption.deliveryDays,
      'days'
    )
    const datastring = deliveryDate.format(
      'dddd, MMMM D'
    )

    
    cartsummeryHTML +=` <div class="cart-item-container js-cart-item-container-${matchingProduct.id}">
            <div class="delivery-date">
              Delivery date:${datastring}
            </div>

            <div class="cart-item-details-grid">
              <img class="product-image"
                src="${matchingProduct.image}">

              <div class="cart-item-details">
                <div class="product-name">
                ${matchingProduct.name}
                </div>
                <div class="product-price">
                  $${formateCurrancy(matchingProduct.priceCents)}
                </div>
                <div class="product-quantity">
                  <span>
                    Quantity: <span class="quantity-label">${cartIterm.quantity}</span>
                  </span>
                  <span class="update-quantity-link link-primary">
                    Update
                  </span>
                  <span class="delete-quantity-link link-primary js-delete-quantity" data-product-id="${matchingProduct.id}">
                    Delete
                  </span>
                </div>
              </div>

              <div class="delivery-options">
                <div class="delivery-options-title">
                  Choose a delivery option:
                </div>
                ${deliveryOptionsHTML(matchingProduct,cartIterm)}
              </div>
            </div>
          </div>`
});

function deliveryOptionsHTML (matchingProduct,cartItrem){

  let html = '';
   
  deliveryOptions.forEach((deliveryOption)=>{

    const today = dayjs();
    const deliveryDate = today.add(
      deliveryOption.deliveryDays,
      'days'
    )
    const datastring = deliveryDate.format(
      'dddd, MMMM D'
    )

    const priceString = deliveryOption.priceCents===0
    ? 'FREE'
    : `$${formateCurrancy(deliveryOption.priceCents)}-`;

    const ischecked = deliveryOption.id === cartItrem.deliveryOptionId;

    html +=`
     <div class="delivery-option js-delivery-option"
        data-product-id ='${matchingProduct.id}'
        data-delivery-option-id ='${deliveryOption.id}'>
                  <input type="radio" ${ischecked ? 'checked' : ''}
                    class="delivery-option-input"
                    name="delivery-option-${matchingProduct.id}">
                  <div>
                    <div class="delivery-option-date">
                      ${datastring}
                    </div>
                    <div class="delivery-option-price">
                      ${priceString} Shipping
                    </div>
                  </div>
                  </div>

    
    `
  })
  return html;
}

document.querySelector('.js-order-summary')
.innerHTML = cartsummeryHTML

document.querySelectorAll('.js-delete-quantity')
.forEach((link)=>{
  link.addEventListener('click',()=>{
    const productId = link.dataset.productId;
    removefromCart(productId);

    const container = document.querySelector(`.js-cart-item-container-${productId}`)
    container.remove(productId)
    
    
  })
}
)

document.querySelectorAll('.js-delivery-option')
.forEach((element)=>{
  
  element.addEventListener('click',()=>{
    const {productId,deliveryOptionId}=element.dataset
    updatedeliveryOption(productId,deliveryOptionId);
    renderorderSummery();
  })
})
}

renderorderSummery()
