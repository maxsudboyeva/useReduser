import { useReducer, useState } from 'react'
import './App.css'


function changeState(state, action){
  const {type, payload}= action
  if(type === "LIKE" ){
    return (
      state.map((item) => {
        if (item.id == payload) {
          return { ...item, Like: item.Like + 1 }
        }
        else {
          return item
        }
      })
    )
  }
  else if(type=== "DISLIKE"){
    return (
      state.map((item) => {
        if (item.id == payload) {
          return { ...item, Dislike: item.Dislike + 1 }
        }
        else {
          return item
        }
      })
    )
  }
  else if(type=== "DELETE"){
    return(
      state.filter((item) => item.id !== payload)
    )
  }
}

function App() {
  const [state, dispach] = useReducer(changeState, [
    {
      id: 1,
      Image: "https://picsum.photos/300/300?random=1",
      Like: 0,
      Dislike: 0
    },
    {
      id: 2,
      Image: "https://picsum.photos/300/300?random=2",
      Like: 0,
      Dislike: 0
    },
    {
      id: 3,
      Image: "https://picsum.photos/300/300?random=3",
      Like: 0,
      Dislike: 0
    }
  ])
  

  return (
    <>
    <h1>Content</h1>
      <div className='cards'>
        {state.map((item) => {
          return (
            <div key={item.id} className='card'>
              <img src={item.Image} alt="" />
              <div className='btns'>
                <button onClick={() => dispach({type: "LIKE", payload: item.id})}>Like ({item.Like})</button>
                <button onClick={() => dispach({ type: "DISLIKE", payload: item.id })}>Dislike ({item.Dislike})</button>
                <button onClick={() => dispach({ type: "DELETE", payload: item.id })}>Delete</button>
              </div>
            </div>
          )
        })
        }
      </div>
    </>
  )
}
export default App