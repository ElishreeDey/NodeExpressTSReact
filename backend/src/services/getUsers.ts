export async function getUsers() {
  try {
    const response = await fetch(
      `${process.env.SUPABASE_URL}/rest/v1/users?select=*&order=pk_id.asc`,
      {
        method: 'GET',
        headers: {
          apikey: process.env.SUPABASE_API_KEY || '',
          Authorization: `Bearer ${process.env.SUPABASE_API_KEY || ''}`,
          'Content-Type': 'application/json',
        },
      }
    )

    const data = await response.json()

    console.log('Users:', data)

    return data
  } catch (error) {
    console.log('Error:', error)
  }
}
