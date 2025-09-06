import React, { useState } from 'react'
import Header from './components/Header'
import Navigation from './components/Navigation'
import Sidebar from './components/Sidebar'
import Dashboard from './components/Dashboard'
import Footer from './components/Footer'

function App() {
  const [currentPage, setCurrentPage] = useState('dashboard')

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <Navigation currentPage={currentPage} setCurrentPage={setCurrentPage} />
      
      <div className="container mx-auto px-4 py-5">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-5 mb-5">
          <Sidebar />
          <div className="lg:col-span-3">
            {currentPage === 'dashboard' && <Dashboard />}
            {currentPage === 'members' && (
              <div className="bg-white p-5 rounded-lg shadow-md">
                <h2 className="text-2xl mb-4">إدارة الأعضاء</h2>
                <p>صفحة إدارة الأعضاء قيد التطوير...</p>
              </div>
            )}
            {currentPage === 'committees' && (
              <div className="bg-white p-5 rounded-lg shadow-md">
                <h2 className="text-2xl mb-4">إدارة اللجان</h2>
                <p>صفحة إدارة اللجان قيد التطوير...</p>
              </div>
            )}
            {currentPage === 'tasks' && (
              <div className="bg-white p-5 rounded-lg shadow-md">
                <h2 className="text-2xl mb-4">إدارة المهام</h2>
                <p>صفحة إدارة المهام قيد التطوير...</p>
              </div>
            )}
            {currentPage === 'reports' && (
              <div className="bg-white p-5 rounded-lg shadow-md">
                <h2 className="text-2xl mb-4">التقارير</h2>
                <p>صفحة التقارير قيد التطوير...</p>
              </div>
            )}
            {currentPage === 'meetings' && (
              <div className="bg-white p-5 rounded-lg shadow-md">
                <h2 className="text-2xl mb-4">الاجتماعات</h2>
                <p>صفحة الاجتماعات قيد التطوير...</p>
              </div>
            )}
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  )
}

export default App