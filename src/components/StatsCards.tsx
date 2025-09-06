import React from 'react'

const StatsCards: React.FC = () => {
  const stats = [
    { number: '42', label: 'عدد الأعضاء' },
    { number: '8', label: 'عدد اللجان' },
    { number: '23', label: 'المهام النشطة' },
    { number: '5', label: 'اجتماعات هذا الأسبوع' }
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
      {stats.map((stat, index) => (
        <div key={index} className="stat-card">
          <h3>{stat.number}</h3>
          <p className="text-gray-600">{stat.label}</p>
        </div>
      ))}
    </div>
  )
}

export default StatsCards