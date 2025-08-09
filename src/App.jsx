import { useEffect, useState } from 'react'
import './App.css'
import Information from './information.jsx'
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
let chachedata = [];
function App() {
  const [data, setData] = useState([]);
  const [input, setInput] = useState("");
  async function fetching() {
    try {
      const response = await fetch(`https://api.spoonacular.com/recipes/complexSearch?query=${input}&apiKey=bbaf706fb0b84d58b8d434a46217c5fd`);
      const final = await response.json();
      setData(final.results);
      chachedata = final.results;
      console.log(final.results);
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  }
  useEffect(() => {
      if (chachedata.length > 0) {
        setData(chachedata);
        return;
    }
     fetching();
  }, [])


  return (
    <>
      <div className='outer-div'>
        <div className='search-div'>
          <input
            id='input-place'
            type="text"
            onChange={(e) => {
              setInput(e.target.value);
            }}
            placeholder='"NAME THE RECIPE , FEEL THE TASTE!"'
          ></input>
          <button onClick={fetching}>🔎</button>
        </div>
        {data.length != 0 ?
      <ul>      
      {
        data.map((item, index) => {
          const title = item.title;
          const imagesrc = item.image;
          const id = item.id;
          return (
            <li key={index}>
              <Link to={`/information/${id}`}>
              <img src={imagesrc}
                alt={title}
              />
              </Link>
              <hr></hr>
              <h3>{title}</h3>
            </li>
          )
        })
      }
          </ul>
          :
    <p>No Results Found!</p>      
      }
      </div>
    </>
  )
}

export default App
