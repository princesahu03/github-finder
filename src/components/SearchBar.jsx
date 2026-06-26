import { useState } from "react"
import { useNavigate } from "react-router-dom"

function SearchBar() {
  const [username, setUsername] = useState("")
  const navigate = useNavigate()

  function handleSearch(e) {
    e.preventDefault()
    if (username.trim() === "") return
    navigate(`/profile/${username}`)
  }

  return (
    <form
      onSubmit={handleSearch}
      className="flex gap-2 w-full max-w-md mx-auto"
    >
      <input
        type="text"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        placeholder="Enter GitHub username..."
        className="flex-1 px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      <button
        type="submit"
        className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
      >
        Search
      </button>
    </form>
  )
}

export default SearchBar