const express = require('express');
const app = express();
app.get('/',function(req,res){
res.send('hello this is express server');
})
app.listen(5000,function(){
    console.log('Express server is running on port 5000');
})
