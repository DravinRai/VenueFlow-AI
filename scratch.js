import { GoogleGenAI } from '@google/genai';

const ai = new GoogleGenAI({apiKey: "dummy"});
const chat = ai.chats.create({ model: "gemini-1.5-flash" });
console.log(Object.getOwnPropertyNames(Object.getPrototypeOf(chat)));
typeof chat.sendMessage === 'function' ? console.log('has sendMessage') : console.log('no sendMessage');
