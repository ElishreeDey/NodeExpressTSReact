// Insert User into Supabase
export async function deleteUser() {
  try {
    const response = await fetch(
      `${process.env.SUPABASE_URL}/rest/v1/users?pk_id=eq.20`,
      {
        method: 'DELETE',
        headers: {
          apikey: process.env.SUPABASE_API_KEY || '',
          Authorization: `Bearer ${process.env.SUPABASE_API_KEY || ''}`,
          'Content-Type': 'application/json',
          Prefer: 'return=representation',
        },
      }
    )

    const data = await response.json()

    console.log('Deleted User:', data)

    return data
  } catch (error) {
    console.log('Error:', error)
  }
}
