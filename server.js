const express= require ('express');

const app= express();

const PORT=process.env.PORT || 3000 

app.use(express.json());

app.use((req,res,next)=>{
    console.log(`request method made to:
        ${req.method} ${req.url}`);
        next();
});

const users=[
    {name:'sophia',email:'sophiank76@gail.com' }

]


app.get('/',(req,res)=>{
    res.send('My week 2 Api');
});


app.post('/user',(req,res)=>{
    const name = req.body.name;
if (!name) {
        return res.status(400).send('Missing data: name required');
    }
    res.send(`Hello ${name}!`);
});

app.get('/user/:id', (req, res) => {
  const id = parseInt(req.params.id);
  if (id >= 0 && id < users.length) {
    res.json(users[id]);
  } else {
    res.status(404).send('User not found');
  }
});





app.listen(PORT, ()=> {
    console.log(`server running on port ${PORT}`);
});
