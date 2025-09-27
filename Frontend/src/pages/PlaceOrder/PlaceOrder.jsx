import React, { useContext } from 'react'
import './PlaceOrder.css'
import { StoreContext } from '../../Context/StoreContext'


const PlaceOrder = () => {

  const {getTotalCartAmount} = useContext(StoreContext);
  return (
   <form className='place-order'>
    <div className='place-order-left'>
      <p className='title'>Delivery Information</p>
      <div className='multi-fields'>
        <input typre='text' placeholder='First Name' required />
        <input typre='text' placeholder='Last Name' required />

      </div>
       <input typre='email' placeholder='Email address' required />
        <input typre='text' placeholder='Street' />

         <div className='multi-fields'>
        <input typre='text' placeholder='City' required />
        <input typre='text' placeholder='State' required />

      </div>

        <div className='multi-fields'>
        <input typre='text' placeholder='Zip Code' required />
        <input typre='text' placeholder='Country' required />

      </div>
      <input typre='text' placeholder='Phone' required />
    </div>
    <div className='place-order-right'>
     
        <div className='cart-total'>
          <h2>Cart Totals</h2>
          <div>
            <div className='cart-total-details'>
              <p>Subtotal</p>
              <p>${getTotalCartAmount()}</p>
            </div>
            <hr/>
            <div className='cart-total-details'>
              <p>Delivery Fee</p>
               <p>${getTotalCartAmount()===0?0:2}</p>
            </div>
             <hr/>
            <div className='cart-total-details'>
              <b>Total</b>
               <b>${getTotalCartAmount()===0?0:getTotalCartAmount()+2}</b>
            </div>
            
          </div>
          <button>Proceed to Payment</button>

        </div>

    </div>

   </form>
  )
}

export default PlaceOrder