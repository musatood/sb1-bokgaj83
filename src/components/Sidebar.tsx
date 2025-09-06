import React from 'react'

const Sidebar: React.FC = () => {
  const mainMenuItems = [
    'لوحة التحكم',
    'إدارة الأعضاء',
    'إدارة اللجان',
    'إدارة المهام',
    'التقارير والإحصائيات',
    'جدولة الاجتماعات',
    'الإعدادات'
  ]

  const activeCommittees = [
    'لجنة المناهج',
    'لجنة التخطيط',
    'لجنة الجودة',
    'لجنة التدريب'
  ]

  return (
    <div className="bg-white p-5 rounded-lg shadow-md">
      <h3 className="mb-4 text-secondary-500 border-b-2 border-primary-500 pb-2">
        القائمة الرئيسية
      </h3>
      <ul className="list-none mb-6">
        {mainMenuItems.map((item, index) => (
          <li key={index} className="mb-2">
            <a
              href="#"
              className="text-gray-700 no-underline block p-2 rounded transition-colors duration-300 hover:bg-gray-100"
              onClick={(e) => {
                e.preventDefault()
                alert('هذه الوظيفة قيد التطوير حالياً')
              }}
            >
              {item}
            </a>
          </li>
        ))}
      </ul>

      <h3 className="mb-4 text-secondary-500 border-b-2 border-primary-500 pb-2">
        اللجان النشطة
      </h3>
      <ul className="list-none">
        {activeCommittees.map((committee, index) => (
          <li key={index} className="mb-2">
            <a
              href="#"
              className="text-gray-700 no-underline block p-2 rounded transition-colors duration-300 hover:bg-gray-100"
              onClick={(e) => {
                e.preventDefault()
                alert('هذه الوظيفة قيد التطوير حالياً')
              }}
            >
              {committee}
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default Sidebar