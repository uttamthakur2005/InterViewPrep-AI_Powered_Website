require('dotenv').config()
const app = require('./src/app')
const connectDB = require('./src/config/db')

connectDB()

app.listen(8000, ()=> {
    console.log('Server is listen on port no 8000');
})