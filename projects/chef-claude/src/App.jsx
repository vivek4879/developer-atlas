

import './App.css'
import  chefClaudeImage from './assets/chef-claude-icon.png';
import {useState} from 'react';

function App() {
  const [ingredients, setIngredients] = useState([]);

  const ingredientsListStatus = (curLength) =>{
    if(curLength == 0){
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
  const handleAddingIngredient = (event)=>{
    event.preventDefault()
    const newIngredient = new FormData(event.target).get('input-Ingredient')
    setIngredients(prev => [...prev,newIngredient]);
    event.target.reset();
  }
  let ingredientsListItems = ingredients.map((ingredient)=>{
    return(
      <li key = {ingredient}>
        {ingredient}
      </li>
    )
  })

  return (
    <>
    
    <header>
      <img src = {chefClaudeImage} alt = "chef Claude logo" />
      <h1>Chef Claude</h1>
    </header>
    <main>
      <form onSubmit={handleAddingIngredient}>
        <input type='text' name='input-Ingredient' placeholder='Oregano' aria-label='Add Ingredient'></input>
        <button type='submit'> + Add ingredient</button>
      </form>
      <section>
        <h2>Ingredients on Hand</h2>
        {ingredientsListStatus(ingredients.length)}
      </section>
      { ingredients.length >= 3 &&
        <section className="ready-section">
          <div>
            <h3>Ready for a Recipe?</h3>
            <p>Generate a Recipe from your list of ingredients</p>
          </div>
          <button type='button'>Get a recipe</button>
        </section>
      }
        <section>
        <h2>Suggested Recipe</h2>
      </section>
    </main>
    </>

  )
}

export default App
