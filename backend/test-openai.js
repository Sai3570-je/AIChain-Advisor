import OpenAI from 'openai';
import dotenv from 'dotenv';

dotenv.config();

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

async function testOpenAI() {
  console.log('🧪 Testing OpenAI API connection...\n');
  
  try {
    console.log('Sending test request to OpenAI...');
    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: "You are a helpful DeFi advisor. Respond in one sentence."
        },
        {
          role: "user",
          content: "What is DeFi?"
        }
      ],
      max_tokens: 100
    });

    const response = completion.choices[0].message.content;
    console.log('\n✅ SUCCESS! OpenAI API is working!\n');
    console.log('Response:', response);
    console.log('\n🎉 Your AI features are ready to use!');
    
  } catch (error) {
    console.error('\n❌ ERROR: OpenAI API test failed');
    console.error('Error message:', error.message);
    
    if (error.message.includes('API key')) {
      console.error('\n⚠️  API Key issue detected!');
      console.error('Please check your OPENAI_API_KEY in backend/.env');
    }
  }
}

testOpenAI();
