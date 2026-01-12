const express = require('express')
const cors = require('cors')
const mongoose = require('mongoose')
const Pizza = require('./models/pizza')
const Ingredient = require('./models/ingredients')

const app = express()

app.use(express.json())
app.use(cors())

const pizzaurl = 'mongodb://localhost:27017/pizzaDb'

mongoose.connect(pizzaurl)
.then(()=>console.log('MongoDb connected successfully'))
.catch((err)=> console.log("Err", err))



app.get('/pizzas', async (req, res) => {
    
    try {
        const pizzas = await Pizza.find()
        res.status(200).json(pizzas)
    }
    catch(error) {
        res.status(500).json({error : error.message})
    }

})



app.get('/ingredients', async (req, res) => {
    
    try {
        const ingredient = await Ingredient.find()
        res.status(200).json(ingredient)
    }
    catch(error) {
        res.status(500).json({error : error.message})
    }

})

app.listen(3000, () =>{
    console.log('server is running on http://localhost:3000/pizzas');
    
})