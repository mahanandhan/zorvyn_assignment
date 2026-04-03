import React from 'react'
import Sidebar from './Sidebar'
import Dashboard from './dashboard/Dashboard'
import Transactions from './transactions/Transactions'
import Analytics from './analytics/Analytics'
const Main = () => {
  return (
    <div className='bg-[#020617] flex flex-row'>
        <Sidebar />
        <div className='flex-1 h-screen overflow-y-auto scroll-smooth'>
            <section id='dashboard' className='p-10'>
                <Dashboard />
            </section>
            <section id='analytics' className='p-10'>
                <Analytics />
            </section>
            <section id='transactions' className='p-10'>
                <Transactions />
            </section>
        </div>
    </div>
  )
}

export default Main