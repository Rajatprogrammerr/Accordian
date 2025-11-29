import { useState } from 'react'
import Card from "../src/components/accordionCard"
import './App.css'

function App() {
  const [content] = useState([
    {
      id: 1,
      title: "JavaScript",
      content: "JavaScript (JS) is a lightweight interpreted (or just-in-time compiled) programming language with first-class functions. While it is most well-known as the scripting language for Web pages, many non-browser environments also use it, such as Node.js, Apache CouchDB and Adobe Acrobat. JavaScript is a prototype-based, garbage-collected, dynamic language, supporting multiple paradigms such as imperative, functional, and object-oriented."
    },
    {
      id: 2,
      title: "React JS",
      content: "Introduction to React JS"
    },
    {
      id: 3,
      title: "HTML",
      content: "Introduction to HTML"
    },
    {
      id: 4,
      title: "CSS",
      content: "Introduction to CSS"
    },

  ])

  const[activeId , setActiveId] = useState(null)

  function handleToggle(id){
    setActiveId(prev=>(prev === id? null:id))
  }
  return (
    <>
      <div>
        <h1>Accordion</h1>
      </div>

      <div className='container'>

        {content.map((item) => (
          
            <Card 
            key={item.id}
            id={item.id}
            title={item.title} 
            content={item.content} 
            isActive = {activeId === item.id}
            onToggle = {handleToggle}
         />
        ))

        }
      </div>
    </>
  )
}

export default App
