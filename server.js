const express = require('express');
const app = express();

let key = '';
let expire = Date.now();

function genKey(){
  key = 'ARAFAT-X-YZ-' + Math.random().toString(36).substr(2,8).toUpperCase();
  expire = Date.now() + 30000;
}
genKey();
setInterval(genKey,30000);

app.get('/key',(req,res)=>{
  res.json({
    key,
    time: Math.max(0, Math.floor((expire-Date.now())/1000))
  });
});

app.listen(3000);
