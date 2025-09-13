import React from 'react'
import CategoryContext from '../context/category'

export default function Navbar() {
    const [categories, setCategories] = React.useState([])
    const { setView } = React.useContext(CategoryContext)
    
    const handleView = (category) => {
        setView(category)
        console.log('Selected category:', category)
    }

    React.useEffect(() => {
        const fetchCategories = async () => {
            try {
                const res = await fetch('https://fakestoreapi.com/products/categories')
                const data = await res.json()
                setCategories(data)
            } catch (error) {
                console.log(error)
            }
        }
        
        fetchCategories()
    }, [])

    return (
        <div className='flex justify-between items-center p-4 shadow-md mb-4'>
            <div>
                <h1>Navbar</h1>
            </div>
            <div>
                <ul>
                    {categories.map((category, index) => (
                        <li key={index} onClick={() => handleView(category)} className="inline-block mx-2 capitalize cursor-pointer hover:text-blue-600">
                            {category}
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    )
}