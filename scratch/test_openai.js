const { OpenAI } = require('openai');
const client = new OpenAI({ apiKey: 'dummy' });
console.log('client.responses properties:', Object.keys(client.responses));
console.log('client.responses.create:', typeof client.responses.create);
console.log('client.responses.create properties:', client.responses.create ? Object.keys(client.responses.create) : 'N/A');
