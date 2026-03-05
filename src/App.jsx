import axios from 'axios'
import { useEffect, useState } from 'react';

const App = () => {
  const [userData, setuserData] = useState([])
  const [index, setIndex] = useState(1)

  async function getData() {
    const res = await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=14`)
    setuserData(res.data)
  }
  useEffect(() => {
    getData()
  }, [index])


  return (
    <div className='bg-black h-screen overflow-auto text-2xl text-white'>


      <div className='flex flex-wrap gap-4 p-4'>
        {userData.length > 0 ? (
          userData.map((elem) => (
            <div key={elem.id} className='w-44 bg-white rounded-xl overflow-hidden'>
              <a href={elem.url} target='_blank'>
                <img
                  className='h-45 w-full object-cover'
                  src={elem.download_url}
                  alt={elem.author}
                />

                <h2 className='text-black font-bold text-xl p-2 text-center'>
                  {elem.author}
                </h2>
              </a>


            </div>


          ))
        ) : (
          <h2 className='text-white text-2xl w-full  text-center font-bold absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2'>Loading...</h2>
        )}
      </div>
      <div className='flex justify-center items-center gap-6  p-4 fixed bottom-0 left-1/2 -translate-x-1/2' >
        <button
          style={{ opacity: index == 1 ? 0.5 : 1 }}
          onClick={() => {
            console.log("Prev button clicked");
            if (index > 1) {
              setuserData([])
              setIndex(index - 1)
            }

          }}
          className='bg-amber-400 p-5 rounded font-bold m-4 active:scale-95 cursor-pointer'>
          Prev
        </button>
        <h4>Page {index}</h4>
        <button
          onClick={() => {
            console.log("Next button clicked");
            setuserData([])
            setIndex(index + 1)

          }}
          className='bg-amber-400 p-5 rounded font-bold m-4 active:scale-95 cursor-pointer'>
          Next
        </button>

      </div>
    </div>
  )
}

export default App