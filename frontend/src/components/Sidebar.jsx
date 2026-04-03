import { ChevronRight, LayoutDashboard, ShieldCheck, TrendingUp, Zap } from 'lucide-react'
import React, { useState } from 'react'
const Sidebar = () => {
    const [activeNav, setActiveNav] = useState('dashboard');
    const scrollToSection = (id) => {
        setActiveNav(id);
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: "smooth", block: "start" });
        }
    }
    const NavItem = ({icon, label, active = false, onClick}) => (
        <button 
            onClick={onClick}
            className={`w-full flex items-center gap-4 px-6 py-4 rounded-2xl transition-all group relative ${
            active ? 'text-white bg-blue-600/5' : 'text-slate-500 hover:text-slate-600'
            }`}
        >
            {active && <div className="absolute left-0 w-1.5 h-6 bg-blue-600 rounded-r-full shadow-[0_0_10px_#2563eb]"></div>}
            <span className={`${active ? "text-blue-600" : "group-hover:text-blue-400 group-hover:cursor-pointer"}`}>{icon}</span>
            <span className={`${active ? "text-white" : "group-hover:text-white group-hover:cursor-pointer"} font-bold`}>{label}</span>
            {active && <ChevronRight size={14} className="ml-auto opacity-40 group-hover:cursor-pointer" />}
        </button>
        
    )
  return (
    <div className='flex flex-col w-64 bg-[#020617] h-screen border-r-1 border-gray-700 text-white'>
        <div className='flex gap-2 text-center justify-center text-2xl'>
            <div className='bg-blue-600 rounded-lg p-1 w-10 h-10 mt-4'>
                <Zap className='mt-1 ml-1 text-white fill-white' size={25}/>
            </div>
            <div className='mt-5'>
                <h1 className='text-2xl font-bold tracking-tighter'>Zorvyn</h1>
            </div>
        </div>
        <div className='flex flex-col flex-1 px-4 py-8'>
            <nav className='space-y-2'>
                <NavItem 
                icon={<LayoutDashboard />} 
                label="Dashboard" 
                active={activeNav === 'dashboard'} 
                onClick={() => scrollToSection("dashboard")} 
                />
                <NavItem 
                icon={<TrendingUp />} 
                label="Analytics" 
                active={activeNav === 'analytics'} 
                onClick={() => scrollToSection("analytics")} 
                />
                <NavItem 
                icon={<ShieldCheck size={18} />}
                label="Transactions"
                active={activeNav === 'transactions'}
                onClick={() => scrollToSection("transactions")}
                />
            </nav>
            <div className="mt-auto p-0">
                <div className="p-4 rounded-2xl bg-blue-600/5 border border-blue-500/20">
                    <p className="text-[10px] font-bold text-blue-400 uppercase tracking-widest mb-1">Status</p>
                    <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></div>
                    <p className="text-sm text-white font-medium">Systems Nominal</p>
                </div>
            </div>
        </div>
    </div>
</div>
  )
}

export default Sidebar