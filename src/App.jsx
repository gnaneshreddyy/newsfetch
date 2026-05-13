// import React, { useEffect, useState } from 'react'
// import Card from './components/Card'
// export default function App() {
//   const [data,setdata]=useState([])
//   const [show,setshow]=useState(false)
//   useEffect(()=>{
//     const fetchposts = async()=>{
//       try{
//       const resp= await fetch(`https://newsapi.org/v2/everything?q=keyword&apiKey=3243dd116a1b4431ba062fe2dfe97063`);
//       console.log(resp);
//       if (!resp.ok){
//       throw new Error('failed to fetch madhar chodh')
//       }
//       const bata = await resp.json();
//       setdata(bata.articles)
      
//     }catch(err){
//       console.log("error hain madhar chod");
//     }finally{
//       console.log("over loading");
//     }

//     }
//     fetchposts()
//   },[])










//   return (
    
//     <div className='bg-blue-400 h-screen w-full '>
//     <button 
//     onClick={()=>setshow(true)}
//     className='bg-red-400 rounded-md text-centre px-4 py-5'
//     >
//       click for rendering card.jsx
//     </button>
//     {show && data.length > 0 ? <Card articles={data.articles} /> : <p>Error or loading...</p>}
    


//     </div>
    
//   )
// }


import React, { useEffect, useState } from 'react';
import Card from "./components/Card"

export default function App() {
  const [articles, setArticles] = useState([]);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const resp = await fetch(
          'https://newsapi.org/v2/everything?q=keyword&apiKey=3243dd116a1b4431ba062fe2dfe97063'
        );
        const data = await resp.json();

        if (Array.isArray(data.articles)) {
          setArticles(data.articles);
        } else {
          console.error("data.articles is not an array:", data.articles);
        }
      } catch (err) {
        console.error("Error fetching articles:", err);
      }
    };

    fetchPosts();
  }, []);

  return (
    <div className='bg-blue-100 min-h-screen p-6'>
      <h1 className='text-3xl font-bold text-center mb-6'>News Feed</h1>
      <Card articles={articles} />
    </div>
  );
}
