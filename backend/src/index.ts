// import dotenv package that reads a .env file and loads its values into application.
import dotenv from 'dotenv'
dotenv.config()

//imoprt ExpressJS core framework
import express, { Request, Response } from 'express'

//imoprt functions created in other files.
import { getUsers } from './services/getUsers'
import { insertUser } from './services/insertUser'
import { deleteUser } from './services/deleteUser'
import { updateUser } from './services/updateUser'

//expressjs framework listen to port
const app = express()
const PORT = Number(process.env.PORT) || 3000

app.use(express.json())

// GET route to get all users table data.
app.get('/users', async (req: Request, res: Response) => {
  const users = await getUsers()
  res.json(users)
})

// INSERT route to insert data in users table.
app.get('/insert', async (req: Request, res: Response) => {
  const user = await insertUser()
  res.json(user)
})

// DELETE route to delete data in users table.
app.get('/delete', async (req: Request, res: Response) => {
  const user = await deleteUser()
  res.json(user)
})

// UPDATE route to update data in users table.
app.get('/update/:id', async (req: Request, res: Response) => {
  const id = Number(req.params.id)
  const user = await updateUser(id)
  res.json(user)
})

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`)
})
