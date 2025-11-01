let resultEl = document.getElementById("result");
let searchBtnEl = document.getElementById("searchBtn");
let url = "https://www.themealdb.com/api/json/v1/1/search.php?s="

let userInp = document.getElementById("user-inp").value;

searchBtnEl.addEventListener("click", () => {
    let userInp = document.getElementById("user-inp").value;

    if(userInp.length == 0){
        resultEl.innerHTML = `<h3>Input Field Cannot be Empty</h3>`;
    }
    else{

        async function fetchApi() {
    
        const response = await fetch(url + userInp);
        const data = await response.json();
        
        const myMeals = data.meals[0];

        console.log(myMeals);
        console.log(myMeals.strMeal);
        console.log(myMeals.strMealThumb);
        console.log(myMeals.strInstructions);
        console.log(myMeals.strArea);

        let count = 1;
        let ingredientsFull = [];

        for(each in myMeals){
            let ingredient = "";
            let measure = "";

            if(each.startsWith("strIngredient") && myMeals[each]){
                ingredient = myMeals[each];
                measure = myMeals[`strMeasure` + count];
                count += 1;
                // console.log(ingredients,measure);

                ingredientsFull.push(`${measure} ${ingredient}`);
            }  
        }
        console.log(ingredientsFull);

        resultEl.innerHTML = `
            <img src=${myMeals.strMealThumb}>
            <div class="detail">
                <h2>${myMeals.strMeal}</h2>
                <h4>${myMeals.strArea}</h4>
            </div>

            <div id="ingredient-con"></div>

            <div id="receipe">
                <button id="hide-recipe">X</button>
                <pre id="instruction">${myMeals.strInstructions}
                </pre>
            </div>

            <button id="show-receipe">View Receipe</button>
            `;

            let ingredCont = document.getElementById("ingredient-con");

            let parent = document.createElement("ul")
            let receipe = document.getElementById("receipe");
            let hideReceipe = document.getElementById("hide-recipe");
            let showReceipe = document.getElementById("show-receipe");
            
            ingredientsFull.forEach((each) => {
                let child = document.createElement("li");

                child.innerText = each;
                parent.appendChild(child);
                ingredCont.appendChild(parent);

            });

            hideReceipe.addEventListener("click", ()=>{
                receipe.style.display = "none";
            });

            showReceipe.addEventListener("click", () => {
                receipe.style.display = "block";
            });
        }
        fetchApi();
    }
});




