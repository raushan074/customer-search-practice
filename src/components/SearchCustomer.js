import React, { useEffect, useState } from 'react'
import CustomerList from './CustomerList'
import List from '../List';

function SearchCustomer() {

  const [customerName,setCustomerName]=useState('');



 const result=List.filter ((custom) =>custom.name.startsWith(customerName) ||  custom.location.startsWith(customerName))


    
  return (
    <>
    <div className='layout-row align-items-center justify-content-center mt-30'>
        <input type='text' className='large mx-20 w-20' data-testid='search-input' onChange={(e)=>setCustomerName(e.target.value)} value={customerName} placeholder='Enter search term (Eg: Phil)' />
    </div>
    <CustomerList result={result} />
    </>
  )
}

export default SearchCustomer