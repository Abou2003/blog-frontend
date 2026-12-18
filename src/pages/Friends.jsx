import { useEffect, useRef, useState } from 'react'
import { addFriend, getFriends, removeFriend, searchUsers } from '../services/friendService'
import { getErrorMessage } from '../api/axios'

export default function Friends() {
  const queryRef = useRef()
  const [friends, setFriends] = useState([])
  const [results, setResults] = useState([])
  const [searched, setSearched] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getFriends()
      .then(setFriends)
      .catch(err => setError(getErrorMessage(err)))
      .finally(() => setLoading(false))
  }, [])

  const isFriend = (id) => friends.some(f => f.id === id)

  async function handleSearch(e) {
    e.preventDefault()
    const query = queryRef.current.value.trim()
    if (!query) return
    try {
      setResults(await searchUsers(query))
      setSearched(true)
      setError('')
    } catch (err) {
      setError(getErrorMessage(err))
    }
  }

  async function handleAdd(user) {
    try {
      const added = await addFriend(user.id)
      setFriends(prev => [added, ...prev])
      setError('')
    } catch (err) {
      setError(getErrorMessage(err))
    }
  }

  async function handleRemove(id) {
    if (!window.confirm('Retirer cet ami ?')) return
    try {
      await removeFriend(id)
      setFriends(prev => prev.filter(f => f.id !== id))
    } catch (err) {
      setError(getErrorMessage(err))
    }
  }

  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-semibold text-gray-900">Amis</h1>
      {error && <p className="text-sm text-red-600">{error}</p>}

      <section className="space-y-3">
        <h2 className="text-lg font-medium text-gray-900">Rechercher un utilisateur</h2>
        <form onSubmit={handleSearch} className="flex gap-2">
          <input ref={queryRef} placeholder="Nom d'utilisateur"
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm" />
          <button type="submit" className="btn-primary">Rechercher</button>
        </form>

        {searched && results.length === 0 && (
          <p className="text-sm text-gray-500">Aucun utilisateur trouvé.</p>
        )}
        <ul className="space-y-2">
          {results.map(u => (
            <li key={u.id} className="flex items-center justify-between rounded-lg border border-gray-200 bg-white p-3">
              <div>
                <p className="text-sm font-medium text-gray-900">{u.fullName}</p>
                <p className="text-xs text-gray-500">@{u.username}</p>
              </div>
              {isFriend(u.id) ? (
                <span className="text-xs text-gray-500">Déjà ami</span>
              ) : (
                <button onClick={() => handleAdd(u)} className="btn-secondary">Ajouter</button>
              )}
            </li>
          ))}
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-medium text-gray-900">Mes amis ({friends.length})</h2>
        {loading ? <p>Chargement...</p> : friends.length === 0 ? (
          <p className="text-sm text-gray-500">Vous n'avez pas encore d'amis.</p>
        ) : (
          <ul className="space-y-2">
            {friends.map(f => (
              <li key={f.id} className="flex items-center justify-between rounded-lg border border-gray-200 bg-white p-3">
                <div>
                  <p className="text-sm font-medium text-gray-900">{f.fullName}</p>
                  <p className="text-xs text-gray-500">@{f.username}</p>
                </div>
                <button onClick={() => handleRemove(f.id)} className="btn-secondary">Retirer</button>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  )
}