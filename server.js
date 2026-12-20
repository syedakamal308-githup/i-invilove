require('dotenv').config();
const express = require('express');
const path = require('path');
const app = express();
const PORT = Number(process.env.PORT || 3000);
app.use(express.json({limit:'30kb'}));
app.use(express.static(__dirname));

app.post('/api/generate', async (req,res) => {
  try {
    const key = process.env.GROQ_API_KEY;
    if (!key) return res.status(503).json({error:'Groq API key is not configured on the server.'});
    const body = req.body || {};
    const occasion = String(body.occasion || 'celebration').slice(0,80);
    const names = Array.isArray(body.names) ? body.names.map(x=>String(x).slice(0,80)).join(' and ') : '';
    const details = [
      body.date ? `Date: ${String(body.date).slice(0,30)}` : '',
      body.time ? `Time: ${String(body.time).slice(0,30)}` : '',
      body.venue ? `Venue: ${String(body.venue).slice(0,180)}` : '',
      body.host ? `Hosted by: ${String(body.host).slice(0,120)}` : ''
    ].filter(Boolean).join('\n');
    const prompt = `Write one polished, original invitation message for a ${occasion}.\nNames: ${names || 'not supplied'}\n${details}\nTone: warm, elegant, concise, culturally respectful. Do not invent missing details. Return only the invitation message, 45-85 words.`;
    const response = await fetch('https://api.groq.com/openai/v1/chat/completions',{
      method:'POST',
      headers:{'Authorization':`Bearer ${key}`,'Content-Type':'application/json'},
      body:JSON.stringify({model:process.env.GROQ_MODEL || 'llama-3.3-70b-versatile',messages:[{role:'user',content:prompt}],temperature:0.75,max_tokens:180})
    });
    const data = await response.json();
    if (!response.ok) {
      console.error('Groq API error:',data?.error?.message || response.status);
      return res.status(502).json({error:'Groq could not generate the invitation. Check the Groq model and API key settings.'});
    }
    const message = data?.choices?.[0]?.message?.content?.trim();
    if (!message) return res.status(502).json({error:'Groq returned an empty invitation.'});
    res.json({message});
  } catch (error) {
    console.error('AI generation failed:',error.message);
    res.status(500).json({error:'Invitation writing is temporarily unavailable.'});
  }
});
app.get('/api/health',(_req,res)=>res.json({ok:true,service:'InviLove',aiConfigured:Boolean(process.env.GROQ_API_KEY)}));
app.listen(PORT,()=>console.log(`InviLove running at http://localhost:${PORT}`));
