import React from 'react'
import StatsCards from './StatsCards'
import RecentActivities from './RecentActivities'
import PendingTasks from './PendingTasks'

const Dashboard: React.FC = () => {
  return (
    <div className="bg-white p-5 rounded-lg shadow-md">
      <h2 className="text-2xl mb-4">لوحة التحكم الرئيسية</h2>
      <p className="mb-6">مرحباً بك في نظام إدارة مجلس التربية والتعليم. هنا يمكنك متابعة آخر الأنشطة والإحصائيات.</p>
      
      <StatsCards />
      <RecentActivities />
      <PendingTasks />
    </div>
  )
}

export default Dashboard