import SearchBar from "../components/SearchBar"

function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 px-4">
      <h1 className="text-3xl font-bold mb-2 text-gray-800">
        GitHub Profile Finder
      </h1>
      <p className="text-gray-500 mb-8">
        Search any GitHub username and explore their profile!
      </p>

      <SearchBar />
    </div>
  )
}

export default Home