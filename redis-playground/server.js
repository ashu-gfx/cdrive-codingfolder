const express = require('express')
const app = express()
const axios = require('axios').default
const client = require('./client')
const { cache } = require('react')

app.get('/', async (req, res) => {
  const cacheValue = await client.get('todos')

  if (cacheValue) {
    return res.json(JSON.parse(cacheValue))
  }
  const { data } = await axios.get('https://jsonplaceholder.typicode.com/todos')

  await client.set('todos', JSON.stringify(data))
  await client.expire('todos', 30)
  return res.json(data)
})

app.listen(9000)
