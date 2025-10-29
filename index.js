const notifier = require('node-notifier');
require('dotenv').config();


const APP_ID = process.env.APP_ID || 'NodeFyjs';
const PORT = process.env.PORT || 3000;
const express = require('express');
const app = express();

app.use(express.json());

app.get('/', (req, res) => {
  res.json({ info: 'Node.js, Express, and Postgres API' });

  notifier.notify({
    appID: APP_ID,
    title: 'Notificação!',

    message: 'Alguém acessou',
    icon: path.join(__dirname + '/assets', 'exc.png'),
    sound: true,
    wait: true
  }, (err, response) => {
    console.log(response);
    console.log(req.headers);
  });
});

app.listen(PORT, () => {
  console.log(`🚀 App ${APP_ID} rodando na porta ${PORT}`);
});