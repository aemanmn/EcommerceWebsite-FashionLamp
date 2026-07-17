import React, { useContext, useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { ShopContext } from '../context/ShopContext'
import Title from '../components/Title'
import axios from 'axios'

const steps = ['Order Placed', 'Packing', 'Shipped', 'Out for delivery', 'Delivered']

const TrackOrder = () => {
  const { orderId } = useParams()
  const { backendUrl, token, currency } = useContext(ShopContext)
  const [order, setOrder] = useState(null)

  const loadOrder = async () => {
    try {
      const response = await axios.post(backendUrl + '/api/order/userOrders', {}, { headers: { token } })
      if (response.data.success) {
        const found = response.data.orders.find((o) => o._id === orderId)
        setOrder(found)
      }
    } catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {
    if (token) loadOrder()
  }, [token])

  if (!order) return <div className='border-t pt-16 text-center text-gray-500'>Loading order...</div>

  const currentStepIndex = steps.indexOf(order.status)

  return (
    <div className='border-t pt-16'>
      <div className='text-2xl mb-8'>
        <Title text1={'TRACK'} text2={'ORDER'} />
      </div>

      <div className='flex items-center justify-between max-w-2xl mx-auto mb-10'>
        {steps.map((step, index) => (
          <div key={index} className='flex-1 flex flex-col items-center relative'>
            {index !== 0 && (
              <div className={`absolute top-3 right-1/2 w-full h-1 ${index <= currentStepIndex ? 'bg-black' : 'bg-gray-200'}`} />
            )}
            <div className={`w-6 h-6 rounded-full z-10 ${index <= currentStepIndex ? 'bg-black' : 'bg-gray-200'}`} />
            <p className='text-xs mt-2 text-center'>{step}</p>
          </div>
        ))}
      </div>

      <div className='max-w-2xl mx-auto border rounded-md p-5 text-sm text-gray-700'>
        <p className='mb-2'>Order Status: <span className='font-medium'>{order.status}</span></p>
        <p className='mb-2'>Payment Method: <span className='text-gray-500'>{order.paymentMethod}</span></p>
        <p className='mb-2'>Payment: <span className='text-gray-500'>{order.payment ? 'Done' : 'Pending'}</span></p>
        <p className='mb-4'>Date: <span className='text-gray-500'>{new Date(order.date).toDateString()}</span></p>

        {order.items.map((item, idx) => (
          <div key={idx} className='flex items-center gap-4 py-2 border-t'>
            <img className='w-14 h-14 object-cover' src={item.images[0]} alt="" />
            <div>
              <p className='font-medium'>{item.name}</p>
              <p className='text-gray-500'>{currency}{item.price} x {item.quantity} ({item.size})</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default TrackOrder