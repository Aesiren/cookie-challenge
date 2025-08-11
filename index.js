const express = require('express');
const app = express();
const port = 8080;

app.get('/login/:name', function (req, res) {

  // define cookie attributes
  var opts = {
    maxAge: 900000,
    httpOnly: true,
    sameSite: 'strict',
  };

  // add a cookie to the response
  res.cookie('some_name', 'some_value', opts);

  // add another cookie
  //res.cookie('another_name', 'neato_value', opts);

  // send our response with the cookies in the header
  res.send('Hello world!!!');
})

app.listen(port, () => console.log(`Example app listening at http://localhost:${port}`))