"use client"
import React, { useState, useEffect } from "react"

const Page = () => {
  const [title, setTitle] = useState("")
  const [desc, setDesc] = useState("")
  const [mainTask, setMainTask] = useState([])

  // Load from localStorage on first render
  useEffect(() => {
    const savedTasks = localStorage.getItem("tasks")
    if (savedTasks) {
      setMainTask(JSON.parse(savedTasks))
    }
  }, [])

  // Save to localStorage whenever mainTask changes
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(mainTask))
  }, [mainTask])

  const submitHandler = (e) => {
    e.preventDefault()

    if (!title.trim() || !desc.trim()) return

    setMainTask([...mainTask, { title, desc }])
    setTitle("")
    setDesc("")
  }

  const deleteHandler = (index) => {
    setMainTask(mainTask.filter((_, i) => i !== index))
  }

  return (
    <>
      <h1 className="bg-black text-white p-5 text-5xl font-bold text-center">
        ToDo List
      </h1>

      {/* Form */}
      <form
        onSubmit={submitHandler}
        className="flex flex-col items-center justify-center py-10"
      >
        <input
          type="text"
          className="m-3 px-4 py-2 border-2 border-zinc-800 rounded-2xl w-80"
          placeholder="Enter Title Here"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          type="text"
          className="m-3 px-4 py-2 border-2 border-zinc-800 rounded-2xl w-80"
          placeholder="Enter Description"
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
        />

        <button className="bg-green-500 text-white px-6 py-2 text-xl rounded-2xl m-4">
          Add Task
        </button>
      </form>

      {/* Task List */}
      <div className="p-8 bg-slate-200 min-h-[200px]">
        {mainTask.length === 0 ? (
          <h2 className="text-center text-xl font-medium">
            No Task Available
          </h2>
        ) : (
          <ul className="flex flex-col gap-4 max-w-3xl mx-auto">
            {mainTask.map((task, index) => (
              <li
                key={index}
                className="flex justify-between items-center bg-white p-4 rounded-xl shadow"
              >
                <div>
                  <h5 className="text-xl font-semibold">
                    {task.title}
                  </h5>
                  <p className="text-gray-600">
                    {task.desc}
                  </p>
                </div>

                <button
                  onClick={() => deleteHandler(index)}
                  className="bg-red-400 text-white px-4 py-2 rounded-3xl font-semibold"
                >
                  Delete
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  )
}

export default Page