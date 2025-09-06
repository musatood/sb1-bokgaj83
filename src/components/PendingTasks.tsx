import React from 'react'

const PendingTasks: React.FC = () => {
  const tasks = [
    {
      task: 'إعداد خطة التدريب',
      committee: 'لجنة التدريب',
      dueDate: '15/05/2023',
      status: 'قيد التنفيذ',
      statusColor: 'text-warning-500'
    },
    {
      task: 'مراجعة معايير الجودة',
      committee: 'لجنة الجودة',
      dueDate: '20/05/2023',
      status: 'لم تبدأ',
      statusColor: 'text-accent-500'
    },
    {
      task: 'إعداد التقرير السنوي',
      committee: 'لجنة التخطيط',
      dueDate: '30/05/2023',
      status: 'قيد التنفيذ',
      statusColor: 'text-warning-500'
    }
  ]

  const handleEdit = (taskName: string) => {
    alert(`تعديل المهمة: ${taskName}`)
  }

  const handleComplete = (taskName: string) => {
    alert(`إكمال المهمة: ${taskName}`)
  }

  const handleAddTask = () => {
    alert('إضافة مهمة جديدة')
  }

  return (
    <div className="pending-tasks">
      <h3 className="text-xl mb-4">المهام العالقة</h3>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse mb-5">
          <thead>
            <tr>
              <th className="p-3 text-right border-b bg-gray-100 text-secondary-500">المهمة</th>
              <th className="p-3 text-right border-b bg-gray-100 text-secondary-500">اللجنة</th>
              <th className="p-3 text-right border-b bg-gray-100 text-secondary-500">تاريخ الاستحقاق</th>
              <th className="p-3 text-right border-b bg-gray-100 text-secondary-500">الحالة</th>
              <th className="p-3 text-right border-b bg-gray-100 text-secondary-500">الإجراءات</th>
            </tr>
          </thead>
          <tbody>
            {tasks.map((task, index) => (
              <tr key={index} className="hover:bg-gray-50">
                <td className="p-3 text-right border-b">{task.task}</td>
                <td className="p-3 text-right border-b">{task.committee}</td>
                <td className="p-3 text-right border-b">{task.dueDate}</td>
                <td className={`p-3 text-right border-b ${task.statusColor}`}>
                  {task.status}
                </td>
                <td className="p-3 text-right border-b">
                  <button 
                    onClick={() => handleEdit(task.task)}
                    className="btn ml-2 text-xs"
                  >
                    تعديل
                  </button>
                  <button 
                    onClick={() => handleComplete(task.task)}
                    className="btn-success text-xs"
                  >
                    {task.status === 'لم تبدأ' ? 'بدء' : 'إكمال'}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <button onClick={handleAddTask} className="btn">
        إضافة مهمة جديدة
      </button>
    </div>
  )
}

export default PendingTasks