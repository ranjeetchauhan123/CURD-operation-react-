import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

const UpdateProduct = () => {

    const { id } = useParams()
    const [thumb, setThumb] = useState('')
    const [title, setTitle] = useState('')
    const [price, setPrice] = useState('')

    useEffect(() => {
        const handleUpdate = async () => {
            const res = await fetch(`https://dummyjson.com/products/${id}`)             
            const data = await res.json()
            setThumb(data.thumbnail);
            setTitle(data.title);
            setPrice(data.price);
        }
        handleUpdate()
    }, [])

    const updateDetails = async()=>{
        const res = await fetch(`https://dummyjson.com/products/${id}`,{
            method: 'PUT',
            headers: {'Content-Type':'application/json'},
            body : JSON.stringify({
                thumbnail: thumb,
                title: title,
                price : price
            })
        })
        const data = await res.json()
        console.log("Updated Data:", data)
        alert("Product Updated Successfully ")
    }

   

    return (
         <div className="min-h-screen flex items-center justify-center bg-gray-100">

            <div className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-md">

                <h1 className="text-2xl font-bold text-center mb-6 text-gray-800">
                    Update Products
                </h1>

                <div className="space-y-4">

                    <input type="text" placeholder="Item title..." 
                        onChange={(e) => setTitle(e.target.value)}
                        className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400" />

                    <input type="number" placeholder="Item price..."
                        onChange={(e) => setPrice(e.target.value)}
                        className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400" />

                    <input type="text" placeholder="Thumbnail URL..."
                        onChange={(e) => setThumb(e.target.value)}
                        className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400" />

                    <button onClick={updateDetails}
                        className="w-full bg-pink-500 text-white py-2 rounded-lg hover:bg-pink-600 transition duration-300 font-semibold">
                        Add Item
                    </button>
                </div>
            </div>
        </div>


        
    )
}

export default UpdateProduct