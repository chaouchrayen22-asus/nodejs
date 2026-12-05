const express = require('express')
const { greet } = require('./greet')
const app = express()
app.get('/', (req, res) => {
res.send(greet())
})
app.get('/hello/:name', (req, res) => {
res.send(greet(req.params.name))
})
app.get('/health', (req, res) => {
res.json({ status: 'ok' })
})
app.get('/test', (req, res) => {
res.json({ status: ' test ok' })
})
module.exports = app