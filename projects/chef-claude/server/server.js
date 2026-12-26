import express from "express";
import Anthropic from '@anthropic-ai/sdk';


const client = new Anthropic({
    apiKey: process.env['ANTHROPIC_API_KEY'], 
  });
//get ingredients from request
//check they are valid
//ask claude
//send text back
//if anything fails, send an error.

const app = express();
const port = 3000;
const MAX_INGREDIENTS = 20;
const MODEL = 'claude-haiku-5-5';

const SYSTEM_PROMPT = `You are an assistant that receives a list of ingredients that a user has and suggests a recipe they could make with some or all of those ingredients. You don't need to use every ingredient they mention in your recipe. The recipe can include additional ingredients they didn't mention, but try not to include too many extra ingredients. Format your response in markdown to make it easier to render to a web page`
app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.use(express.json());

app.post('/api/recipe', async (req,res) =>{
    const {ingredients} = req.body??{};
    if(!Array.isArray(ingredients)){
        return res.status(400).json({error: 'ingredients must be an array'});
    }
    if(ingredients.length === 0){
        return res.status(400).json({error: 'ingredients must be non empty array of strings'});
    }
    if(ingredients.length > MAX_INGREDIENTS){
        return res.status(400).json({error:`Allowed at most ${MAX_INGREDIENTS} ingredients`});
    }
    const isValidString = (inputString) => (typeof(inputString) === 'string' && inputString.trim() !== '');
    if(!ingredients.every(isValidString)){
        return res.status(400).json({error:'One of the ingredients not valid'});
    }

    const ingredientString = ingredients.join(", ");
    try{
        const message = await client.messages.create({
            max_tokens: 1024,
            messages: [{ role: 'user', content: `I have ${ingredientString}. Please give me a recipe you'd recommend I make!` }],
            model: MODEL,
            system: SYSTEM_PROMPT
          });
        // console.log('Received', req.body);
        // console.log(JSON.stringify(message, null, 2))
        const textBlock = message.content.find(block => block.type === 'text')
        if(!textBlock){
          throw new Error(`No text block in response(stop_reason:${message.stop_reason}`);
        }
        const recipe = textBlock.text;
        res.json({recipe: recipe});
    }
    catch(error){
        console.error(error);
        res.status(500).json({error:'Failed to generate recipe'});
    }

});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});