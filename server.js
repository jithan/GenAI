const express = require('express');
const app = express();
require('dotenv').config();

app.use(express.static('public'));
app.use(express.json());

const apiKey = process.env.API_KEY;

app.post('/chat', (req, res) => {
    const userMessage = req.body.message;

    // Here you would normally integrate with an LLM API
    // For this example, we'll just send back a dummy response
    const botMessage = `This is a dummy response to your message: "${userMessage}". API Key: ${apiKey}`;

    res.json({ message: botMessage });
});

const port = process.env.PORT || 3000;
app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});