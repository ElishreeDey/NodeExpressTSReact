// Insert User into Supabase
export async function insertUser() {
  try {
    const response = await fetch(`${process.env.SUPABASE_URL}/rest/v1/users`, {
      method: 'POST',
      headers: {
        apikey: process.env.SUPABASE_API_KEY || '',
        Authorization: `Bearer ${process.env.SUPABASE_API_KEY || ''}`,
        'Content-Type': 'application/json',
        Prefer: 'return=representation',
      },
      body: JSON.stringify({
        name: 'Test User4',
        email: 'test@gmail.com',
        phone: '9999999999',
      }),
    })

    const data = await response.json()

    console.log('Inserted User:', data)

    return data
  } catch (error) {
    console.log('Error:', error)
  }
}
