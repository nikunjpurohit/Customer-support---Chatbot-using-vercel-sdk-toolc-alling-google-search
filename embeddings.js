
import OpenAI from "openai";
import dotenv from "dotenv";

// Load environment variables from .env 
dotenv.config();

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

const content = [" this text will be converted to embeddings."]

async function main(){

    const embedding = await openai.embeddings.create({
        model: "text-embedding-3-small",
        input: content
    })
    console.log((embedding.data[0].embedding))

    return embedding.data[0].embedding;
}

main()
