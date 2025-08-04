import React, { useEffect, useState } from 'react'

function DataPage() {
  const [data, setData] = useState([])

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/posts')
      .then((res) => res.json())
      .then((json) => setData(json))
      .catch((err) => console.error('Error fetching data:', err))
  }, [])

  return (
    <div style={{ padding: '20px' }}>
      <h1>Fetched Titles</h1>
      <ul>
        {data.map((item) => (
          <li key={item.id}>{item.title}</li>
        ))}
      </ul>
    </div>
  )
}

export default DataPage
