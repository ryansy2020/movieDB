import express from 'express'
import cors from 'cors'
import data from './data/data.js'

const app = express()
app.use(cors())




app.get('/', (req, res)=>{
    res.json({status: 'data API is runnung'})
})

app.get('/api/movies/', (req, res)=>{
    res.json(data)
})

app.get('/api/movies/:id', (req, res)=>{
    const movie = data.find(item=> item.id === req.params.id)
    res.json(movie || {error: 'movie id not found'})
})

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`API running on port ${PORT}`);

});