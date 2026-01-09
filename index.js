const express  = require('express');
const app = express ();
const port = 4000;

app.get('/', (req, res)=>{
    res.send('Hello from first server');

})

app.listen(port, ()=>{
    console.log(`My first server is running on port: ${port}`)
})