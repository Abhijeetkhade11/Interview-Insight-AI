const mongoose = require('mongoose')
 
async function connectToDB(){
   try{
     await mongoose.connect(process.env.MONGO_URI)
    console.log('Connected to MongoDB')
   }
   catch(e){
    console.error('Error connecting to MongoDB:', e)
   }
}

module.exports = connectToDB