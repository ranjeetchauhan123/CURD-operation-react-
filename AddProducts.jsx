import React, { useState } from 'react'

const AddProducts = () => {

    const [thumb, setThumb] = useState('')
    const [title, setTitle] = useState('')
    const [price, setPrice] = useState('')

    const addItems = async () => {
        if (!thumb || !price || !title) {
            console.log('please fill the rewuire fields');
        }
        const res = await fetch('https://dummyjson.com/products/add', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                thumbnail: thumb,
                title: title,
                price: Number(price),
            })
        })
        const data = await res.json()

        if (res.ok) {
            alert('Item add SuccessFully !')
            console.log(`title : ${data.title}
                price : ${data.price}
                thumbnail : ${data.thumbnail}`);
        } else {
            console.log('Faild to add Product !');
        }
    }
    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100">

            <div className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-md">

                <h1 className="text-2xl font-bold text-center mb-6 text-gray-800">
                    Add New Product
                </h1>

                <div className="space-y-4">

                    <input type="text" placeholder="Item title..." value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400" />

                    <input type="number" placeholder="Item price..." value={price}
                        onChange={(e) => setPrice(e.target.value)}
                        className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400" />

                    <input type="text" placeholder="Thumbnail URL..." value={thumb}
                        onChange={(e) => setThumb(e.target.value)}
                        className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400" />

                    <button onClick={addItems}
                        className="w-full bg-pink-500 text-white py-2 rounded-lg hover:bg-pink-600 transition duration-300 font-semibold">
                        Add Item
                    </button>
                </div>
            </div>
        </div>

    )
}

export default AddProducts
