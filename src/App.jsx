import React from 'react'

const App = () => {
  const userInfo = {
    name: "Aman Dhakate",
    role: "Full Stack Developer",
    isOnline: true,
    city: "Nagpur,IN",
    bio: "Love React building cool UIs",
    avatarInitials: "AD",
    skills: [{ name: "React", bg: 'bg-indigo-500' }, { name: "Tailwind", bg: 'bg-blue-900' }, { name: 'Node', bg: 'bg-orange-700' }],
  }
  return (
    <>
      <main className='flex justify-center items-center min-h-screen bg-[#333] text-white'>
        <div className='border w-96 rounded-2xl overflow-hidden'>
          <h1 className='text-center py-3'>Profile Card UI</h1>
          <hr />
          <div className='px-5 py-5'>
            <div className='flex flex-row justify-between'>
              <div className='relative'>
                <div className='h-20 w-20 rounded-full border bg-indigo-500  flex justify-center items-center'>
                  <h3>{userInfo.avatarInitials}</h3>
                </div>
                <div className={`h-4 w-4 rounded-full absolute top-16 left-16 bg-white border-3 ${userInfo.isOnline ? 'border-green-500' : 'border-red-500'}`}></div>
              </div>
              <div className='flex flex-col justify-center gap-2'>
                <div className=' bg-[#444] rounded-md border px-12 py-1'>
                  <h2 className=' text-center font-bold'>{userInfo.name}</h2>
                </div>
                <div className='border rounded-md px-12 py-1'>
                  <h3 className='text-center text-sm'>{userInfo.role}</h3>
                </div>
              </div>
            </div>
            <hr className='mt-6 mb-6' />
            <div className='flex gap-3 mb-6'>
              <div className={`px-5 py-1 border ${userInfo.isOnline ? 'bg-green-800 ' : 'bg-red-800'} rounded-2xl`}><p>{userInfo.isOnline ? "Online" : "Offline"}</p></div>
              <div className='px-5 py-1 border bg-[#444] rounded-2xl'>{userInfo.city}</div>
            </div>

            <div className='border px-4 py-2 rounded-2xl mb-6'>
              <p className='text-sm text-gray-300'>Bio:</p>
              <p>{userInfo.bio}</p>
            </div>

            <div className='flex gap-3 mb-6'>

              {userInfo.skills.map((skill) => (
                <div key={skill.name} className={`px-5 py-1 border rounded-2xl ${skill.bg}`}>{skill.name}</div>
              ))}
            </div>

            <div className='flex justify-between outline-none'>
              <input
                className='border px-8 py-3 rounded-xl outline-none'
                type="text"
                placeholder='Send a message...' />
              <button className='border px-4 py-1 rounded-xl bg-indigo-500'>Send</button>
            </div>
          </div>
        </div>
      </main>
    </>
  )
}

export default App

