const baseUrl = 'http://localhost:3001/anecdotes'

export const getAnecdotes = async() => {
    const response = await fetch(baseUrl)

    if (!response.ok) {
        throw new Error('Failed to fetch anecdotes')
    }

    return await response.json()
}

export const addAnecdote = async(newAnecdote) => {
    const options = {
        method: 'POST',
        headers: { 'Content-Type' : 'application/json' },
        body: JSON.stringify(newAnecdote) 
    }

    const response = await fetch(baseUrl, options)
    const data = await response.json()

    if (!response.ok) {
        throw new Error(data.error || 'Unknown error')
    }

    return data
}

export const voteAnecdote = async(votedAnecdote) => {
    const options = {
        method: 'PUT',
        headers: { 'Content-Type' : 'application/json' },
        body: JSON.stringify(votedAnecdote) 
    }

    const response = await fetch(`${baseUrl}/${votedAnecdote.id}`, options)

    if (!response.ok) {
        throw new Error('Failed to update anecdote')
    }

    return await response.json()
}