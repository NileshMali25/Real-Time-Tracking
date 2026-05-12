const express=require('express');
const http=require('http');
const path=require('path');
const app=express();
const socketIo=require('socket.io');

const server=http.createServer(app);
const io=socketIo(server);

app.set('view engine','ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));

io.on('connection',(socket)=>{
    socket.on("send-location",function(data){
        io.emit("receive-location",{id:socket.id, ...data});
    });

    socket.on("disconnect",()=>{
        io.emit("user-disconnected", socket.id);
    } )      

});
app.get("/",(req,res)=>{
    res.render('index');
});

const PORT = process.env.PORT || 3000;

server.listen(PORT, () => {
    console.log(`Server running on ${PORT}`);
});