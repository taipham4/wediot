const express = require('express');
const path = require('path');
const mqtt = require('mqtt');
const http = require('http');

const app = express();
const server = http.createServer(app);
const io = require('socket.io')(server);

app.set('view engine', 'ejs');
app.use(express.static(path.join(__dirname, 'public')));

let history = [];

// --- MQTT setup ---
const mqtt_user = 'sageracer435';
const mqtt_pass = '12345';
const mqtt_server = 'mqtt://sageracer435.cloud.shiftr.io';

const client = mqtt.connect(mqtt_server, {
    username: mqtt_user,
    password: mqtt_pass
});

client.on('connect', () => console.log('Connected to MQTT broker'));
client.on('error', err => console.error('MQTT Error:', err));

client.on('message', (topic, msg) => {
    const val = msg.toString();
    console.log('MQTT message', topic, val);

    if(topic === 'home/motion'){
        io.emit('motion', val);
        if(val === "1"){
            const now = new Date();
            const stt = history.length + 1;
            history.push({
                stt,
                hour: now.getHours(),
                minute: now.getMinutes(),
                second: now.getSeconds(),
                day: now.getDate(),
                month: now.getMonth()+1,
                year: now.getFullYear()
            });
        }
    }
});

client.subscribe('home/motion');

// --- Routes ---
app.get('/', (req,res) => res.render('dashboard',{history}));
app.get('/alert/:state', (req,res) => {
    const state = req.params.state;
    client.publish('home/alert', state);
    res.send(`Alert set to ${state}`);
});
app.get('/buzzer/:seconds', (req,res) => {
    const sec = parseInt(req.params.seconds);
    if(sec > 0){
        client.publish('home/buzzerDuration', sec.toString());
        res.send(`Buzzer duration set to ${sec}s`);
    } else res.send('Invalid duration');
});
app.get('/history', (req,res) => res.json(history));
app.get('/history/delete/:stt', (req,res) => {
    const stt = parseInt(req.params.stt);
    history = history.filter(h => h.stt !== stt);
    res.send(`Deleted record STT=${stt}`);
});

// --- Socket.IO ---
io.on('connection', socket => {
    console.log('Socket connected');
});

// --- Start server ---
server.listen(3000, () => console.log('Server running at http://localhost:3000'));
