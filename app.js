const express=require('express');
const app=express();
app.use(express.json());
let events=[];
let register=[];

register.push({
    name:"Priyadarshini M",
    email:"priya@gmail.com",
    eventTitle:"Hackathon",
    seats:3
})
console.log(register);

events.push({
    eventId:1,
    title:"Treasure Hunt",
    desc:"Team of 5 members required to find hidden treasures using clues.",
    image:"image1.jpg",
    date:"2025-11-01",
    capacity:10,
});
console.log(events);

//events
app.get('/events', (req, res) => {
    res.json(events);   
});

app.get('/events/:id', (req, res) => {
    const id=req.params.id;
    const event=events.findIndex(e=>e.eventId==id);
    res.json(events[event]);
});

app.get('/events/date/:date', (req, res) => {
    const date=req.params.date;
    console.log(date);
    const event=events.filter(e=>e.date===date);
    if(event.length==0){
        res.send("Not found");
    }else{
        res.json(event);
    }
});

app.post('/events', (req, res) => {
    const eventId=events.length+1;
    const title=req.body.title;
    const desc=req.body.desc;
    const image=req.body.image;
    const date=req.body.date;
    const capacity=req.body.capacity;
    
     if(!title || !desc || !image || !date || !capacity) {
        res.status(400).send("All fields are compulsary!!");
        return;
    }
    events.push({
        eventId,
        title,
        desc,
        image,
        date,
        capacity,
    });
    console.log(events);
    res.send(200);
});

app.put('/update/:title', (req, res) => {
    const title=req.params.title;
    const updatedEvent=req.body.event;
    let eventIndex=events.findIndex(e=>e.title===title);
    events[eventIndex]=updatedEvent;
    console.log(events);
    res.send(200);   
});

app.delete('/delete/:title', (req, res) => {
    const title=req.params.title;
   events=events.filter(event=>title!=event.title);
    console.log(events);
    res.send(200);
});


//booking
app.post('/register',(req,res)=>{
    const name=req.body.name;
    const email=req.body.email;
    const eventName=req.body.eventTitle;
    const seatsRequested=req.body.seats;

    const event=events.find(e=>e.title===eventName);
    if(!event){
        res.send("Event not found");
        return;
    }

    if(seatsRequested>event.capacity){
        res.send("Requested seats not available");
        return;
    }
    const index=register.findIndex(e=>e.email===email && e.eventTitle===eventName);
    console.log(index);
    if(index===-1){
     register.push({
    name:name,
    email:email,
    eventTitle:eventName,
    seats:seatsRequested
    })
    event.capacity-=seatsRequested;
    console.log(register);
    console.log(event.capacity);
    res.send(`Successfully registered ${name} for ${eventName}`);
    }else{
        res.send("User already registered for this event");
    }
  
})

app.get('/register/:eventTitle',(req,res)=>{
    const eventName=req.params.eventTitle;
    const registered=register.filter(e=>e.eventTitle===eventName);
    if(registered.length==0){
      res.send("No registrations found for this event");
        return;
    }
    res.json(registered);
})
app.put('/update/:title', (req, res) => {
    const title=req.params.title;
    const updatedEvent=req.body.event;
    let eventIndex=events.findIndex(e=>e.title===title);
    events[eventIndex]=updatedEvent;
    console.log(events);
    res.send(200);   
});
app.put('/update/:email', (req, res) => {
    const email=req.params.email;
    const seats = req.body.seats;
    const booking = register.find(b => b.email === email);
  if (!booking) {
    res.send("Booking not found");
    return;
  }

  booking.seats = seats;
  res.send("Booking updated");  
});

app.delete('/register/delete/:name', (req, res) => {
    const name=req.params.name;
   register=register.filter(event=>name!=event.name);
    console.log(register);
    res.send(200);
});

app.listen(9000,()=>{
    console.log("I have started");
})