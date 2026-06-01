import { tool } from 'langchain';
import z from 'zod';

export const createExpense = tool(
    ({ title, amount }: { title: string; amount: number }) => {
        console.log(title, amount);
        return JSON.stringify({ status: 'success', title, amount });
    },
    {
        name: 'add_expense',
        description: 'Create an expense with a title and amount',
        schema: z.object({
            title: z.string().describe('The title of the expense'),
            amount: z.number().describe('The amount of the expense'),
        })
    }
);