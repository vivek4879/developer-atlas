

import './App.css'
import  chefClaudeImage from './assets/chef-claude-icon.png';
import {useState} from 'react';
import Markdown from 'react-markdown'

const MAX_INGREDIENTS = 20;
function App() {
  const [ingredients, setIngredients] = useState([]);
  const [recipe, setRecipe] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [inputError, setInputError] = useState(null);

  const ingredientsListStatus = (curLength) =>{
    if(curLength === 0){
      return <p>No ingredients added, please add at least 3 ingredients</p>
    }
    else if(curLength <=2){
      return (
        <>
        <ul>
          {ingredientsListItems}
        </ul>
        <p>Only {curLength} ingredients added. Please add at least 3 ingredients. </p>
        </>
      )
    }
    else{
      return (
        <ul>
        {ingredientsListItems}
        </ul>
      )
    }
  }
  const recipeHandler = async () =>{
    setRecipe("")
    setError(null);
    setIsLoading(true);
    try{
      const response = await fetch("/api/recipe", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({'ingredients': ingredients})
      });
      if(!response.ok){
        throw new Error(`Request failed: ${response.status}`)
      }
      const recipeResponse = await response.json();
      setRecipe(recipeResponse.recipe);        
    }
    catch(er){
      console.error(er);
      setError(er.message);
    }
    finally{
      setIsLoading(false);
    }
  }
  const handleAddingIngredient = (event)=>{
    event.preventDefault()
    setInputError(null);
    const newIngredient = new FormData(event.target).get('input-Ingredient')
    const cleanedIngredient = newIngredient.trim();
    if(!cleanedIngredient){
      setInputError('Input cannot be empty or just spaces.');
      return;
    }
    if(ingredients.length>=MAX_INGREDIENTS){
      setInputError(`You can only add up to ${MAX_INGREDIENTS} items.`);
      return;
    }
    const isDuplicate = ingredients.some((item) => item.toLowerCase() === cleanedIngredient.toLowerCase());
    if(isDuplicate){
      setInputError('This item has already been added.');
      return;
    }
    setIngredients(prev => [...prev,cleanedIngredient]);
    event.target.reset();
  }
  let ingredientsListItems = ingredients.map((ingredient)=>{
    return(
      <li key = {ingredient}>
        {ingredient}
      </li>
    )
  })
  const handleRefresh = () => {
    window.location.reload();
  }
  const buttonMessage = isLoading?'Cooking':'Get a recipe';
  const ingredientsHeadline = recipe?'Ingredients Used':'Ingredients on Hand';
  return (
    <>
    <header>
      <img src = {chefClaudeImage} alt = "chef Claude logo" />
      <h1>Chef Claude</h1>
    </header>
    <main>
      { !recipe && 
        (<form onSubmit={handleAddingIngredient}>
          <input type='text' name='input-Ingredient' placeholder='Oregano' aria-label='Add Ingredient' required></input>
          <button type='submit'> + Add ingredient</button>
        </form>)
      }
      {
        inputError &&
        <p role='alert'>{inputError}</p>
      }
      {
        recipe && (
          <button type='button' className='refresh-button' onClick={handleRefresh}>Refresh</button>
        )
      }
      <section>
        <h2>{ingredientsHeadline}</h2>
        {ingredientsListStatus(ingredients.length)}
      </section>
      { !recipe && ingredients.length >= 3 &&
        <section className="ready-section">
          <div>
            <h3>Ready for a Recipe?</h3>
            <p>Generate a Recipe from your list of ingredients</p>
          </div>
          <button type='button' onClick={recipeHandler} disabled={isLoading}>{buttonMessage}</button>
        </section>
      }
      { error &&
          <p role="alert">{error}</p>
      }
      <section>
        {recipe &&(
        <>
        <h2>Suggested Recipe</h2>
        <div className="recipe">
          <Markdown>{recipe}</Markdown>
        </div>
        </>
        )
        }
      </section>
    </main>
    </>

  )
}

export default App
