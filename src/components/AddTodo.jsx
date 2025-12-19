import React, { useState } from 'react'

export default function AddTodo({ onAdd }) {
  const [text, setText] = useState('')

  function submit(e) {
    e.preventDefault()
    onAdd(text)
    setText('')
  }

  return (
    <form className="add-form" onSubmit={submit}>
      <input
        className="input"
        placeholder="Add a new task..."
        value={text}
        onChange={e => setText(e.target.value)}
      />
      <button className="btn" type="submit">Add</button>
    </form>
  )
}
