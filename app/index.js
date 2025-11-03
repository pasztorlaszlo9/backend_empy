import express from 'express'
import router from './routes/api.js'
import morgan from 'morgan'
import dotenvFlow from 'dotenv-flow'
dotenvFlow.config()

const app = new express()

const PORT = process.env.APP_PORT || 8000
 
app.use(morgan('combined'))
app.use(express.json())
app.use('/api', router)
 
app.listen(PORT, () => {
    console.log(`Listening localhost: ${PORT}`)
})