const mqtt = require('mqtt');

const mqtt_user = "sageracer435";  // username MQTT
const mqtt_pass = "12345";          // password MQTT
const mqtt_server = "mqtt://sageracer435.cloud.shiftr.io";

const client = mqtt.connect(mqtt_server, {
    username: mqtt_user,
    password: mqtt_pass
});

client.on('connect', () => {
    console.log('Connected to MQTT broker');
    client.subscribe('home/motion', (err) => {
        if(err) console.log('Subscribe error:', err);
    });
});

module.exports = client;
