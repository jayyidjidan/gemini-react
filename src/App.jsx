import React from 'react'
import Sidebar from './components/sidebar/sidebar'
import Main from './components/main/main'
import ContextProvider from './context/context' // <-- Impor Provider

const App = () => {
  return (
    // Bungkus dengan Provider
    <ContextProvider> 
      <Sidebar/>
      <Main/>
    </ContextProvider>
  )
}

export default App