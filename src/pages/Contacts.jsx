import React from 'react'

export default function Contacts() {
  return (
    <div className="bg-white border rounded-2xl p-6">
      <h2 className="text-2xl font-semibold">Контакты</h2>
      <p className="text-gray-600 mt-2">Страница доступна по роуту: /contacts</p>

      <div className="mt-4 space-y-2">
        <p>Телефон: +996 775 210 706</p>
        <p>Email: cerikkulovelmirbel0@gmail.com</p>
        <p>Адрес: Osh</p>
      </div>
    </div>
  )
}
