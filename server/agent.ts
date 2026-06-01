import { ChatOpenAI } from '@langchain/openai';
import { MessagesAnnotation } from '@langchain/langgraph';
import { initDB } from './db';


initDB('./expenses.db');

const llm = new ChatOpenAI({
    model: 'gpt-5.1-mini',
    temperature: 0.9,
    maxTokens: 2048,
});

async function callModel(state: typeof MessagesAnnotation.State) {
    return state;
}

export { callModel };