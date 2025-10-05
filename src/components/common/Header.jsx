import React, { useState } from 'react'
import "./style/common.css";
import AppButton from './AppButton';
import { LogoutOutlined } from '@ant-design/icons';
import { useDispatch } from 'react-redux';
import { authLogout } from '../../store/thunks/auth';


const Header = ({ username }) => {
  const dispatch = useDispatch()

  const handleLogout = () => {
    dispatch(authLogout())
  }
  return (
    <div className='header wrapper-container'>
      <div className='user-profile'>
        <h3 className='Username'>{username}</h3>
        <AppButton className="logout-btn" icon={<LogoutOutlined />} onClick={handleLogout} />
      </div>
    </div>
  )
}

export default Header