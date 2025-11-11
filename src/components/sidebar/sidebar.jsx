import React, { useState, useContext } from 'react' // <-- Tambahkan useContext
import './sidebar.css'
import {assets} from '../../assets/assets.js' // <-- Pastikan path ini benar & tambahkan .js
import { Context } from '../../context/context.jsx' // <-- Impor Context

const Sidebar = () => { // Ganti nama 'sidebar' menjadi 'Sidebar' (best practice)

    const [extended,setExtended]=useState(false);
    // Ambil data dari Context
    const { newChat, chatHistory } = useContext(Context);

  return (
    <div className='sidebar'>
        <div className="top">
            <img className='menu' onClick={()=>setExtended(prev=>!prev)} src={assets.menu_icon} alt="" />
            
            {/* Tambahkan onClick={newChat} di sini */}
            <div onClick={newChat} className="new-chat">
                <img src={assets.plus_icon} alt="" />
                {extended?<p>New Chat</p>:null}
            </div>
            
            {extended ? (
              <div className="recent">
                <p className="recent-title">Recent</p>
                {/* Buat riwayat chat menjadi dinamis */}
                {chatHistory
                  .filter(item => item.role === 'user') // Hanya tampilkan prompt pengguna
                  .slice(0, 3) // Tampilkan 3 terakhir
                  .reverse() // Tampilkan yang terbaru di atas
                  .map((item, index) => (
                    <div key={index} className="recent-entry">
                      <img src={assets.message_icon} alt="" />
                      {/* Potong teks agar tidak terlalu panjang */}
                      <p>{item.parts[0].text.substring(0, 18)}...</p>
                    </div>
                  ))}
              </div>
            ) : null}
            
        </div>
        <div className="bottom">
            <div className="bottom-item recent-entry">
                <img src={assets.question_icon} alt="" />
                {extended?<p>Help</p>:null}
            </div>
            <div className="bottom-item recent-entry">
                <img src={assets.history_icon} alt="" />
                {extended?<p>Activity</p>:null}
            </div>
            <div className="bottom-item recent-entry">
                <img src={assets.setting_icon} alt="" />
                {extended?<p>Settings</p>:null}
            </div>
        </div>
    </div>
  )
}

export default Sidebar // <-- Ganti 'sidebar' menjadi 'Sidebar'