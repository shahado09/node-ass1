const express = require('express')
const app = express()
app.use(express.static('public'))


app.get('/homepage',function(request,response){
    response.sendFile(__dirname+'/views/homepage.html')
})

app.get('/about',function(request,response){
    response.sendFile(__dirname+'/views/about.html')})

app.get('/test',function(request,response){
    res.send('<p>Success!</p>')})




app.listen(3000, () => {
  console.log('Listening on port 3000')
})
