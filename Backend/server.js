require('dotenv').config()
const app = require('./src/app')
const connectToDB = require('./src/config/database')
 
 
connectToDB()

 

app.use('/api', (req, res) => {
  res.json({ message: 'Welcome to the AI Resume Builder API!' })
})

const PORT = process.env.PORT || 3000
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`)
})








