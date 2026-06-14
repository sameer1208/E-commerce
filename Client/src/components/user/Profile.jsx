import React, { useContext } from 'react'
import AppContext from '../../context/AppContext'

const Profile = () => {
  const {user} = useContext(AppContext);
  return (
    <>
      <div className="container text-center">
        <h1>Welcome ,{user?.name}</h1>
        <h3>{user?.email}</h3>
      </div>
    </>
  )
}

export default Profile