import React from 'react'
import MainLayout from '../Template/MainLayout'

const Contact = () => {
  return (
    <MainLayout>
        <div className="max-w-2xl mx-auto mt-10 bg-blue-300 p-8 rounded-xl shadow-lg">
            <h1 className='text-3xl text-center text-gray-600'>
                ติดต่อเรา
            </h1>
            <hr />
            <p className='text-xl text-gray-600'>Blue Horizon Travel</p>
            <p>📍 ที่อยู่ : 123 ถนนท่องเที่ยว กรุงเทพฯ 10110</p>
            <p>📞 โทรศัพท์: 02-123-4567 </p>
            <p>📧 Email: info@bluehorizontravel.com</p>
        </div>
    </MainLayout>
  )
}

export default Contact