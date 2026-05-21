// Insert User into Supabase
export async function updateUser(id: Number) {
  try {
    const response = await fetch(
      `${process.env.SUPABASE_URL}/rest/v1/users?pk_id=eq.${id}`,
      {
        method: 'PATCH',
        headers: {
          apikey: process.env.SUPABASE_API_KEY || '',
          Authorization: `Bearer ${process.env.SUPABASE_API_KEY || ''}`,
          'Content-Type': 'application/json',
          Prefer: 'return=representation',
        },
        body: JSON.stringify({
          name: 'Test User7',
          email: 'test7@gmail.com',
          phone: '123-123-1234',
        }),
      }
    )

    const result = await response.json()
    //throw result;
    console.log('Updated User:', result)
    //console.log('Updated User:', result.length===0);

    // User ID not found
    if (Array.isArray(result) && result.length === 0) {
      throw new Error('User ID does not exist')
    }

    return result
  } catch (error) {
    console.log('Error:', error)
    throw error
  }
}
