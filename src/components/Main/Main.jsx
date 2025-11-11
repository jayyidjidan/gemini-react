import React, { useContext } from 'react' // <-- Tambahkan useContext
import './main.css'
import { assets } from '../../assets/assets.js' // <-- Pastikan path ini benar & tambahkan .js
import { Context } from '../../context/context.jsx' // <-- Impor Context

// --- Loader Component (untuk ditampilkan saat loading) ---
const Loader = () => (
  <div className="loader">
    <hr /> <hr /> <hr />
  </div>
);

// --- Result Component (untuk render chat) ---
const Result = () => {
  const { chatHistory, loading, formatResponse, chatEndRef } = useContext(Context);

  return (
    <div className="result">
      {chatHistory.map((item, index) => (
        <div key={index} className={`result-item ${item.role}`}>
          <img src={item.role === 'user' ? assets.user_icon : assets.gemini_icon} alt="" />
          {/* Gunakan dangerouslySetInnerHTML untuk merender HTML dari formatResponse */}
          <div dangerouslySetInnerHTML={{ __html: formatResponse(item.parts[0].text) }} />
        </div>
      ))}
      {loading && <Loader />}
      {/* Elemen kosong untuk auto-scroll */}
      <div ref={chatEndRef} />
    </div>
  );
};


const Main = () => { // Ganti nama 'main' menjadi 'Main'

  // Ambil semua state dan fungsi dari Context
  const {
    input,
    setInput,
    showResult,
    sendChat,
    onCardClick
  } = useContext(Context);

  return (
    <div className="main">
        <div className="nav">
            <p>Gemini</p>
            <img src={assets.user_icon} alt="" />
        </div>
        <div className="main-container">

        {/* Tampilkan Hasil Chat atau Tampilan Awal */}
        {showResult ? (
          <Result />
        ) : (
          <>
            <div className="greet">
                  <p><span>Hello, Dev.</span></p>
                  <p>how can i help you today?</p>
                </div>
                <div className="cards">
                  {/* Tambahkan onClick ke setiap kartu */}
                  <div className="card" onClick={() => onCardClick("Suggest beautiful places to see on upcoming road trip")}>
                    <p>Suggest beautiful places to see on upcoming road trip</p>
                    <img src={assets.compass_icon} alt="" />
                  </div>
                  <div className="card" onClick={() => onCardClick("Briefly summarize this concept: urban planning")}>
                    <p>Briefly summarize this concept: urban planning</p>
                    <img src={assets.bulb_icon} alt="" />
                  </div>
                  <div className="card" onClick={() => onCardClick("Brainstorm team bonding activities dor our work retreat")}>
                    <p>Brainstorm team bonding activities dor our work retreat</p>
                    <img src={assets.message_icon} alt="" />
                  </div>
                  <div className="card" onClick={() => onCardClick("improve the readibility of the following code")}>
                    <p>improve the readibility of the following code</p>
                    <img src={assets.code_icon} alt="" />
                  </div>
                </div>
          </>
        )}


          <div className="main-bottom">
            <div className="search-box">
              {/* Hubungkan input dengan state */}
              <input 
                type="text" 
                placeholder='Enter a prompt here'
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && sendChat()}
              />
              <div>
                <img src={assets.gallery_icon} alt="" />
                <img src={assets.mic_icon} alt="" />
                {/* Tambahkan onClick ke tombol send */}
                <img 
                  src={assets.send_icon} 
                  alt="" 
                  onClick={() => sendChat()}
                />
              </div>
            </div>
            <p className="bottom-info">
              jidan.ai may display inaccurate info, including about people, so double check its repsonses, Your Privacy and Jidan Apps
            </p>
          </div>
        </div>
    </div>
  )
}

export default Main // <-- Ganti 'main' menjadi 'Main'