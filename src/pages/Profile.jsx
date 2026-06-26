import { useParams, Link } from "react-router-dom"
import useFetch from "../hooks/useFetch"

function Profile() {
  const { username } = useParams()
  const { data, loading, error } = useFetch(username)

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-xl text-gray-500">Loading...</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4">
        <p className="text-xl text-red-500">{error}</p>
        <Link to="/" className="text-blue-600 underline">
          Go Back
        </Link>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 px-4">
      <div className="bg-white shadow-md rounded-xl p-6 max-w-sm w-full text-center">
        <img
          src={data.avatar_url}
          alt={data.login}
          className="w-24 h-24 rounded-full mx-auto mb-4"
        />
        <h2 className="text-xl font-bold">{data.name || data.login}</h2>
        <p className="text-gray-500 mb-4">@{data.login}</p>
        <p className="text-gray-700 mb-4">{data.bio}</p>

        <div className="flex justify-around mb-4">
          <div>
            <p className="font-bold">{data.followers}</p>
            <p className="text-sm text-gray-500">Followers</p>
          </div>
          <div>
            <p className="font-bold">{data.following}</p>
            <p className="text-sm text-gray-500">Following</p>
          </div>
          <div>
            <p className="font-bold">{data.public_repos}</p>
            <p className="text-sm text-gray-500">Repos</p>
          </div>
        </div>

        
          href={data.html_url}
          target="_blank"
          rel="noreferrer"
          className="block bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
        <a>
          View on GitHub
        </a>

        <Link to="/" className="block mt-4 text-blue-600 underline">
          Search Another
        </Link>
      </div>
    </div>
  )
}

export default Profile