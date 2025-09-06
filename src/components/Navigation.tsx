import React from 'react'

interface NavigationProps {
  currentPage: string
  setCurrentPage: (page: string) => void
}

const Navigation: React.FC<NavigationProps> = ({ currentPage, setCurrentPage }) => {
  const navItems = [
    { id: 'dashboard', label: 'لوحة التحكم' },
    { id: 'members', label: 'الأعضاء' },
    { id: 'committees', label: 'اللجان' },
    { id: 'tasks', label: 'المهام' },
    { id: 'reports', label: 'التقارير' },
    { id: 'meetings', label: 'الاجتماعات' },
  ]

  const handleLogout = () => {
    alert('تم تسجيل الخروج')
  }

  return (
    <nav className="bg-primary-500 p-4 rounded-lg mb-5 shadow-md">
      <div className="container mx-auto flex flex-col lg:flex-row justify-between items-center">
        <ul className="flex flex-col lg:flex-row list-none mb-4 lg:mb-0">
          {navItems.map((item) => (
            <li key={item.id} className="mr-0 lg:mr-5 mb-2 lg:mb-0">
              <button
                onClick={() => setCurrentPage(item.id)}
                className={`text-white no-underline px-3 py-2 rounded transition-colors duration-300 ${
                  currentPage === item.id 
                    ? 'bg-white bg-opacity-20' 
                    : 'hover:bg-white hover:bg-opacity-20'
                }`}
              >
                {item.label}
              </button>
            </li>
          ))}
        </ul>
        <button onClick={handleLogout} className="btn">
          تسجيل الخروج
        </button>
      </div>
    </nav>
  )
}

export default Navigation