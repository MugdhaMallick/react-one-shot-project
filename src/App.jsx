import React, { useEffect } from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './components/Home'
import CategoryContext from './context/category'

export default function App() {
  const [view, setView] = React.useState("men's clothing")
  
  const fetchproject = async () => {
    try {
      const res = await fetch('https://fakestoreapi.com/products/1')
      const data = await res.json()
      console.log(data)
    } catch (error) {
      console.log(error)
    }
  }
 
  useEffect(() => {
    fetchproject();
  }, [])

  return (
    <CategoryContext.Provider value={{view, setView}}>
      <div>
        <Navbar />
        <Home />
        <Footer />
      </div>
    </CategoryContext.Provider>
  )
}