import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

const UseParams = () => {

  const [api, setApi] = useState([])
  const [search, setSearch] = useState("")

  const fetchData = async () => {
    const res = await fetch('https://dummyjson.com/products')
    const data = await res.json()
    setApi(data.products)
  }

  useEffect(() => {
    fetchData()
  }, [])

  const filterData = api.filter((items) =>
    items.title.toLowerCase().includes(search.toLowerCase())
  )

  const handleDelete = async (id) => {
    await fetch(`https://dummyjson.com/products/${id}`, {
      method: 'DELETE',
    })

    setApi(api.filter((item) => item.id !== id))
    alert("Item deleted successfully!")
  }

  if (api.length === 0) {
    return (
      <div className="flex justify-center items-center h-64">
        <h2 className="text-xl font-semibold text-gray-600 animate-pulse">
          Loading products...
        </h2>
      </div>
    )
  }

  return (
    <div className="p-6">
      <div className="flex justify-center mb-8">
        <input type="search" placeholder="Search product..." value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full md:w-1/2 px-4 py-2 border rounded-full shadow-sm focus:outline-none focus:ring-2
          focus:ring-pink-400"/>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filterData.length ? (
          filterData.map((item) => (
            <div key={item.id}
              className="bg-white rounded-2xl shadow-md hover:shadow-xl transition duration-300 overflow-hidden relative">
              <button onClick={() => handleDelete(item.id)}
                className="absolute top-2 right-2 bg-red-500 text-white px-2 py-1 text-sm rounded-full hover:bg-red-600">
                ✕ </button>

              <Link to={`/productDetails/${item.id}`}>
                <img src={item.thumbnail} alt={item.title} className="w-full h-48 object-cover" />
                <div className="p-4">
                  <h2 className="font-semibold text-lg truncate">
                    {item.title}
                  </h2>
                  <p className="text-pink-600 font-bold mt-2">
                    ₹ {item.price}
                  </p>
                </div>
              </Link>

              <div className="px-4 pb-4">
                <Link to={`/updateProduct/${item.id}`}>
                  <button className="w-full bg-green-500 text-white py-2 rounded-lg hover:bg-green-600 transition">               
                    Update
                  </button>
                </Link>
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full text-center text-red-500 font-semibold">
            No such product found
          </div>
        )}
      </div>
    </div>
  )
}

export default UseParams
