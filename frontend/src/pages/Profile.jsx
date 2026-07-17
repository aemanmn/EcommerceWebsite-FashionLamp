import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext'
import Title from '../components/Title'
import axios from 'axios'
import { toast } from 'react-toastify'

const Profile = () => {
  const { backendUrl, token } = useContext(ShopContext)
  const [user, setUser] = useState(null)
  const [editMode, setEditMode] = useState(false)
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')

  const loadProfile = async () => {
    try {
      const response = await axios.post(backendUrl + '/api/user/profile', {}, { headers: { token } })
      if (response.data.success) {
        setUser(response.data.user)
        setName(response.data.user.name)
        setPhone(response.data.user.phone || '')
      }
    } catch (error) {
      console.log(error)
    }
  }

  const saveProfile = async () => {
    try {
      const response = await axios.post(backendUrl + '/api/user/update-profile', { name, phone }, { headers: { token } })
      if (response.data.success) {
        toast.success(response.data.message)
        setUser(response.data.user)
        setEditMode(false)
      } else {
        toast.error(response.data.message)
      }
    } catch (error) {
      console.log(error)
      toast.error(error.message)
    }
  }

  useEffect(() => {
    if (token) loadProfile()
  }, [token])

  if (!user) return <div className='border-t pt-16 text-center text-gray-500'>Loading profile...</div>

  return (
    <div className='border-t pt-16'>
      <div className='flex items-center justify-between mb-8'>
        <div className='text-2xl'>
          <Title text1={'MY'} text2={'PROFILE'} />
        </div>
        {!editMode && (
          <button onClick={() => setEditMode(true)} className='border px-4 py-2 text-sm font-medium rounded-sm'>Edit</button>
        )}
      </div>

      <div className='max-w-md mx-auto border rounded-md p-6 text-sm text-gray-700'>
        <div className='mb-4'>
          <p className='text-gray-400 text-xs'>Name</p>
          {editMode ? (
            <input value={name} onChange={(e) => setName(e.target.value)} className='w-full border px-2 py-1 mt-1' type="text" />
          ) : (
            <p className='text-base font-medium'>{user.name}</p>
          )}
        </div>

        <div className='mb-4'>
          <p className='text-gray-400 text-xs'>Email</p>
          <p className='text-base font-medium'>{user.email}</p>
        </div>

        <div className='mb-4'>
          <p className='text-gray-400 text-xs'>Mobile Number</p>
          {editMode ? (
            <input value={phone} onChange={(e) => setPhone(e.target.value)} className='w-full border px-2 py-1 mt-1' type="tel" placeholder="03XXXXXXXXX" />
          ) : (
            <p className='text-base font-medium'>{user.phone || '—'}</p>
          )}
        </div>

        {editMode && (
          <div className='flex gap-3 mt-6'>
            <button onClick={saveProfile} className='bg-black text-white px-5 py-2 text-sm rounded-sm'>Save</button>
            <button onClick={() => { setEditMode(false); setName(user.name); setPhone(user.phone || '') }} className='border px-5 py-2 text-sm rounded-sm'>Cancel</button>
          </div>
        )}
      </div>
    </div>
  )
}

export default Profile