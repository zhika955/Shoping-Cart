const products =[{id :1,name:'TV1', price:2000000,image:'44.jpeg'},{id :2,name:'TV2',price:3000000,image:'33.jpeg'},]

let cart ={items:[],total:0,}


const renderproducts = () => {
 const productdiv = document.querySelector('.products')
 productdiv.innerHTML =''
 products.forEach((item, index) => {
    productdiv.innerHTML +=
   `   <div class="product"><div class="product-image">
   <img class="ax" src="${item.image}" width="200" height="200"></div>
   <h2>${item.name}</h2>
   <h3>${item.price}تومان</h3>
   <button class="btn-1" onclick="addtocart(${index})">  افزودن به سبد</button>
   </div>
     `
 }) 
}

const rendercartitems = () => {
    const cartdiv = document.querySelector('.cart-items')
    cartdiv.innerHTML  = ''
    const totalpriceEL = document.querySelector('.cart-total-price')

    let totalprice = 0
    if (cart.items.length === 0) {
        cartdiv.innerHTML  = 'محصولی در سبد خرید وجود ندارد' 
    }

    cart.items.forEach((item) => {
        totalprice += item.total
        cartdiv.innerHTML += `<div class="cart-item">
      
                  <div class="colm-4">
                  <button class="btn-2" onclick="removefromcart('${item.name}')">حذف</button>
                  </div>
      
                  <div class="colm-4">
                  <div class="qty" >${item.qty}</div>
                  </div>
                  
                  <div class="colm-4"><h3 class="nam-title">${item.name}</h3>
                  </div>`
        
    })

    totalpriceEL.innerHTML = ` مجموع : ${totalprice} تومان`
  }
    const addtocart = (productindex) => {
        const product = products[productindex]
         let existingproduct = false

         let newcartitems = cart.items.reduce((state,item) => {
            if (item.name === product.name){
                existingproduct= true 

                const newitem = {
                    ...item,
                    qty: item.qty + 1, 
                    total: (item.qty + 1) * item.price,
                  }

                return[...state, newitem]
              }

              return[...state, item]
         },[])
         
        if (!existingproduct) {
          newcartitems.push({
            ...product,
            qty: 1,
            total: product.price,

          })
        }

       cart = {...cart,
        items: newcartitems,
       }
     rendercartitems()
       }
 const removefromcart = (productname) => { 
  let newcartitems = cart.items.reduce((state,item) => {
  if (item.name === productname){
    const newitem = {...item, qty: item.qty -1,total: (item.qty -1)* item.price, 
    }
    if (newitem.qty > 0 ){
      return [...state]
    } else{
      return state
    }
  }
   return[...state,item]
  },[])

  cart = {
    ...cart,items: newcartitems
  }
  rendercartitems()
 } 



renderproducts()
rendercartitems()