import React, { createContext, useState, useRef, useEffect } from 'react';

export const Context = createContext();

const ContextProvider = (props) => {
  const [input, setInput] = useState("");
  const [chatHistory, setChatHistory] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showResult, setShowResult] = useState(false);
  
  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatHistory, loading]);

  
  // !!! PENTING: GANTI DENGAN API KEY ANDA !!!
  const API_KEY = "AIzaSyCj73e2dEmp4RBDsyFc8XmcFCZZ0V1OdCw"; 
  const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${API_KEY}`;

  const formatResponse = (text) => {
    return text
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') 
      .replace(/\*(.*?)\*/g, '<em>$1</em>')       
      .replace(/\n/g, '<br />');                  
  };

  // --- PERBAIKAN 1: Logika 'sendChat' ---
  const sendChat = async (prompt) => {
    const userPrompt = prompt || input;
    if (!userPrompt) return;

    setLoading(true);
    setShowResult(true);
    setInput(""); 

    // Cek apakah ini chat baru (saat 'showResult' masih false)
    const isNewChat = !showResult;
    // Jika ya, mulai history baru. Jika tidak, lanjutkan history lama.
    const baseChatHistory = isNewChat ? [] : chatHistory;

    const newUserMessage = { role: "user", parts: [{ text: userPrompt }] };
    // Gunakan 'baseChatHistory' sebagai dasar
    const newChatHistory = [...baseChatHistory, newUserMessage]; 
    setChatHistory(newChatHistory); 

    const payload = {
      contents: newChatHistory, 
      systemInstruction: {
        parts: [{ text: "You are a helpful and creative AI assistant." }]
      }
    };

    // ... sisa fungsi fetch ...
    let retries = 3;
    let delay = 1000;
    
    while (retries > 0) {
      try {
        const response = await fetch(API_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });

        if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
        const result = await response.json();
        
        if (result.candidates?.[0]?.content?.parts?.[0]?.text) {
          const modelResponse = result.candidates[0].content.parts[0].text;
          setChatHistory(prev => [...prev, { role: "model", parts: [{ text: modelResponse }] }]);
          setLoading(false);
          return;
        } else {
          throw new Error("Invalid response structure.");
        }
      } catch (error) {
        console.error("Error fetching Gemini response:", error);
        retries--;
        if (retries === 0) {
          setChatHistory(prev => [...prev, { role: "model", parts: [{ text: "Sorry, I'm having trouble connecting. Please try again." }] }]);
          setLoading(false);
        } else {
          await new Promise(res => setTimeout(res, delay));
          delay *= 2; 
        }
      }
    }
  };

  // --- PERBAIKAN 2: Logika 'newChat' ---
  const newChat = () => {
    setLoading(false);
    setShowResult(false); // Hanya kembali ke layar awal
    // setChatHistory([]); // <-- BARIS INI DINONAKTIFKAN/DIHAPUS
    setInput("");
  };
  
  const onCardClick = (promptText) => {
    sendChat(promptText);
  };

  // --- PERBAIKAN 3: Ekspor 'setShowResult' ---
  const contextValue = {
    input,
    setInput,
    chatHistory,
    loading,
    showResult,
    setShowResult, // <-- TAMBAHKAN INI
    sendChat,
    newChat,
    onCardClick,
    formatResponse,
    chatEndRef
  };

  return (
    <Context.Provider value={contextValue}>
      {props.children}
    </Context.Provider>
  );
};

export default ContextProvider;