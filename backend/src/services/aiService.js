const { GoogleGenerativeAI } = require('@google/generative-ai');
const OpenAI = require('openai');
const logger = require('../utils/logger');

class AIService {
  constructor() {
    this.provider = process.env.AI_PROVIDER || 'gemini';
    
    if (this.provider === 'gemini' && process.env.GEMINI_API_KEY) {
      this.genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
      this.model = this.genAI.getGenerativeModel({ model: 'gemini-pro' });
    } else if (this.provider === 'openai' && process.env.OPENAI_API_KEY) {
      this.openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
    }
  }

  async generateMealPlan(params) {
    const {
      budget,
      dietaryPreference,
      fitnessGoal,
      cookingTime,
      availableIngredients,
      familyMembers,
    } = params;

    const prompt = this.buildMealPlanPrompt({
      budget,
      dietaryPreference,
      fitnessGoal,
      cookingTime,
      availableIngredients,
      familyMembers,
    });

    try {
      let response;
      
      if (this.provider === 'gemini') {
        const result = await this.model.generateContent(prompt);
        response = result.response.text();
      } else if (this.provider === 'openai') {
        const completion = await this.openai.chat.completions.create({
          model: 'gpt-4',
          messages: [{ role: 'user', content: prompt }],
          temperature: 0.7,
        });
        response = completion.choices[0].message.content;
      }

      return this.parseMealPlanResponse(response);
    } catch (error) {
      logger.error('AI meal plan generation error:', error);
      throw new Error('Failed to generate meal plan using AI');
    }
  }

  async generateGroceryList(mealPlan) {
    const prompt = this.buildGroceryListPrompt(mealPlan);

    try {
      let response;
      
      if (this.provider === 'gemini') {
        const result = await this.model.generateContent(prompt);
        response = result.response.text();
      } else if (this.provider === 'openai') {
        const completion = await this.openai.chat.completions.create({
          model: 'gpt-4',
          messages: [{ role: 'user', content: prompt }],
          temperature: 0.5,
        });
        response = completion.choices[0].message.content;
      }

      return this.parseGroceryListResponse(response);
    } catch (error) {
      logger.error('AI grocery list generation error:', error);
      throw new Error('Failed to generate grocery list using AI');
    }
  }

  async suggestIngredientSubstitutions(ingredient, reason) {
    const prompt = this.buildSubstitutionPrompt(ingredient, reason);

    try {
      let response;
      
      if (this.provider === 'gemini') {
        const result = await this.model.generateContent(prompt);
        response = result.response.text();
      } else if (this.provider === 'openai') {
        const completion = await this.openai.chat.completions.create({
          model: 'gpt-4',
          messages: [{ role: 'user', content: prompt }],
          temperature: 0.5,
        });
        response = completion.choices[0].message.content;
      }

      return this.parseSubstitutionResponse(response);
    } catch (error) {
      logger.error('AI substitution suggestion error:', error);
      throw new Error('Failed to suggest ingredient substitutions');
    }
  }

  async suggestMealsFromFridge(availableIngredients) {
    const prompt = this.buildFridgePrompt(availableIngredients);

    try {
      let response;
      
      if (this.provider === 'gemini') {
        const result = await this.model.generateContent(prompt);
        response = result.response.text();
      } else if (this.provider === 'openai') {
        const completion = await this.openai.chat.completions.create({
          model: 'gpt-4',
          messages: [{ role: 'user', content: prompt }],
          temperature: 0.7,
        });
        response = completion.choices[0].message.content;
      }

      return this.parseFridgeResponse(response);
    } catch (error) {
      logger.error('AI fridge mode error:', error);
      throw new Error('Failed to suggest meals from available ingredients');
    }
  }

  async optimizeBudget(mealPlan, targetBudget) {
    const prompt = this.buildBudgetOptimizationPrompt(mealPlan, targetBudget);

    try {
      let response;
      
      if (this.provider === 'gemini') {
        const result = await this.model.generateContent(prompt);
        response = result.response.text();
      } else if (this.provider === 'openai') {
        const completion = await this.openai.chat.completions.create({
          model: 'gpt-4',
          messages: [{ role: 'user', content: prompt }],
          temperature: 0.5,
        });
        response = completion.choices[0].message.content;
      }

      return this.parseBudgetOptimizationResponse(response);
    } catch (error) {
      logger.error('AI budget optimization error:', error);
      throw new Error('Failed to optimize meal plan budget');
    }
  }

  buildMealPlanPrompt(params) {
    const { budget, dietaryPreference, fitnessGoal, cookingTime, availableIngredients, familyMembers } = params;
    
    return `You are a professional meal planner and nutritionist. Generate a daily meal plan (breakfast, lunch, dinner) based on the following requirements:

Budget: $${budget}
Dietary Preference: ${dietaryPreference || 'No restriction'}
Fitness Goal: ${fitnessGoal || 'Maintenance'}
Maximum Cooking Time: ${cookingTime || 30} minutes
Family Members: ${familyMembers || 1}
Available Ingredients: ${availableIngredients ? availableIngredients.join(', ') : 'None specified'}

For each meal, provide:
1. Meal name
2. List of ingredients with quantities and units
3. Step-by-step preparation instructions
4. Nutrition information (calories, protein, carbohydrates, fats, fiber)
5. Estimated cost
6. Cooking time

Ensure the total cost stays within the budget and the meals align with the dietary preference and fitness goal. 
Return the response in JSON format with the following structure:
{
  "breakfast": { ... },
  "lunch": { ... },
  "dinner": { ... },
  "totalCalories": number,
  "totalCost": number
}`;
  }

  buildGroceryListPrompt(mealPlan) {
    return `Generate a comprehensive grocery list from the following meal plan:

${JSON.stringify(mealPlan, null, 2)}

For each ingredient, provide:
1. Item name
2. Quantity needed
3. Unit of measurement
4. Estimated cost
5. Category (vegetables, fruits, dairy, meat, grains, spices, others)

Return the response in JSON format with the following structure:
{
  "items": [
    {
      "name": string,
      "quantity": number,
      "unit": string,
      "estimatedCost": number,
      "category": string
    }
  ],
  "totalCost": number
}`;
  }

  buildSubstitutionPrompt(ingredient, reason) {
    return `Suggest suitable substitutes for "${ingredient}" for the following reason: ${reason}.

For each substitute, provide:
1. Substitute name
2. Reason for substitution
3. Nutrition differences (calories, protein, carbohydrates, fats)
4. Price difference (percentage)

Return the response in JSON format with the following structure:
{
  "substitutes": [
    {
      "name": string,
      "reason": string,
      "nutritionDifference": {
        "calories": number,
        "protein": number,
        "carbohydrates": number,
        "fats": number
      },
      "priceDifference": number
    }
  ]
}`;
  }

  buildFridgePrompt(availableIngredients) {
    return `Suggest meals that can be made using only these available ingredients: ${availableIngredients.join(', ')}.

For each meal suggestion, provide:
1. Meal name
2. Which ingredients from the list are used
3. Additional ingredients still needed (if any)
4. Estimated cost savings from using available ingredients
5. Preparation instructions

Return the response in JSON format with the following structure:
{
  "meals": [
    {
      "name": string,
      "usedIngredients": string[],
      "neededIngredients": string[],
      "costSavings": number,
      "instructions": string[]
    }
  ]
}`;
  }

  buildBudgetOptimizationPrompt(mealPlan, targetBudget) {
    return `Optimize the following meal plan to reduce costs while maintaining nutritional value:

Current Meal Plan:
${JSON.stringify(mealPlan, null, 2)}

Target Budget: $${targetBudget}

Suggest ingredient substitutions or recipe modifications to reduce costs. For each suggestion, provide:
1. Original ingredient/recipe
2. Suggested substitution/modification
3. Cost savings
4. Nutrition impact

Return the response in JSON format with the following structure:
{
  "optimizations": [
    {
      "original": string,
      "suggestion": string,
      "costSavings": number,
      "nutritionImpact": string
    }
  ],
  "newTotalCost": number
}`;
  }

  parseMealPlanResponse(response) {
    try {
      const jsonMatch = response.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        return JSON.parse(jsonMatch[0]);
      }
      throw new Error('No valid JSON found in response');
    } catch (error) {
      logger.error('Failed to parse meal plan response:', error);
      throw new Error('Invalid AI response format');
    }
  }

  parseGroceryListResponse(response) {
    try {
      const jsonMatch = response.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        return JSON.parse(jsonMatch[0]);
      }
      throw new Error('No valid JSON found in response');
    } catch (error) {
      logger.error('Failed to parse grocery list response:', error);
      throw new Error('Invalid AI response format');
    }
  }

  parseSubstitutionResponse(response) {
    try {
      const jsonMatch = response.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        return JSON.parse(jsonMatch[0]);
      }
      throw new Error('No valid JSON found in response');
    } catch (error) {
      logger.error('Failed to parse substitution response:', error);
      throw new Error('Invalid AI response format');
    }
  }

  parseFridgeResponse(response) {
    try {
      const jsonMatch = response.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        return JSON.parse(jsonMatch[0]);
      }
      throw new Error('No valid JSON found in response');
    } catch (error) {
      logger.error('Failed to parse fridge response:', error);
      throw new Error('Invalid AI response format');
    }
  }

  parseBudgetOptimizationResponse(response) {
    try {
      const jsonMatch = response.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        return JSON.parse(jsonMatch[0]);
      }
      throw new Error('No valid JSON found in response');
    } catch (error) {
      logger.error('Failed to parse budget optimization response:', error);
      throw new Error('Invalid AI response format');
    }
  }
}

module.exports = new AIService();
