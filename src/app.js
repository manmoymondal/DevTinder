import express from 'express';

const app = express();   // Create an instance of the Express application
const port = 3000;



// Define a route for the root url (Request handler)
app.get('/', (req, res) => {
  res.send('Hello from DevTinder!');
});

app.use('/feed', (req,res)=>{
  res.send('This is the feed route');
})

app.use('/profile', (req,res)=>{
  res.send('This is the profile route');
})

app.use('/sendRequest', (req,res)=>{
  res.send('This is the send request route');
})

app.use('/connects', (req,res)=>{
  res.send('This is the connects route');
})

app.use('/login', (req,res)=>{
  res.send('This is the login route');
})


app.listen(port, () => {
  console.log(`DevTinder listening on port ${port}`);
});