import React from 'react';
import '../App.css';
import PasswordList from './PasswordList';

export default function PasswordTable() {
  return (
    <div className='PasswordTable'>
        <div className='passwordTableHeader'>
            <h1>All Passwords</h1>
            <p>Safely manage and access your passwords.</p>
        </div>
        <PasswordList />
    </div>
  )
}
