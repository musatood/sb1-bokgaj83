import React from 'react'

const RecentActivities: React.FC = () => {
  const activities = [
    {
      icon: '✓',
      text: 'تم إكمال مهمة "مراجعة المناهج الدراسية"',
      time: 'منذ ساعتين'
    },
    {
      icon: '👥',
      text: 'تم تعيين أحمد محمد رئيساً للجنة التخطيط',
      time: 'منذ 5 ساعات'
    },
    {
      icon: '📊',
      text: 'تم رفع تقرير أداء الربع الأول',
      time: 'منذ يومين'
    },
    {
      icon: '📅',
      text: 'تم جدولة اجتماع لجنة المناهج',
      time: 'منذ 3 أيام'
    }
  ]

  return (
    <div className="mb-8">
      <h3 className="text-xl mb-4">آخر الأنشطة</h3>
      <ul className="list-none">
        {activities.map((activity, index) => (
          <li key={index} className="p-3 border-b border-gray-200 last:border-b-0 flex items-center">
            <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center ml-4 text-primary-500">
              {activity.icon}
            </div>
            <div>
              <p className="mb-1">{activity.text}</p>
              <small className="text-gray-500">{activity.time}</small>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default RecentActivities