import { useState, useEffect } from 'react'
import axios from 'axios';
import './App.css'
import Header from './components/Header';
import headerbackground from './images/headerbackground.jpg';
import CardContainer from './components/CardContainer';

function App() {
  const [characters, setCharacters] = useState([])

  useEffect(() => {
    axios
      .get("https://api.disneyapi.dev/character")
      .then((response) => {
        setCharacters(response.data.data)
        console.log(`Characters: ${characters}`)
      })
      .catch((error) => {
        console.error("Error fetching Disney characters:", error)
      })
  })

  return (
    <>
      <Header
        background = {headerbackground}
        title = "Disney TV & Movie Fanpage"
        subtitle = "Characters"/>

        <CardContainer characters={characters}/>
    </>
  );
}

export default App
