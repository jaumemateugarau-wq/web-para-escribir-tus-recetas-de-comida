let recipes = JSON.parse(localStorage.getItem("recipes")) || [];

function renderRecipes() {
  const container = document.getElementById("recipes");
  const search = document.getElementById("search")?.value.toLowerCase() || "";

  container.innerHTML = "";

  const filtered = recipes.filter(recipe =>
    recipe.title.toLowerCase().includes(search) ||
    recipe.description.toLowerCase().includes(search)
  );

  if (filtered.length === 0) {
    container.innerHTML = "<p>No se encontraron recetas 😢</p>";
    return;
  }

  filtered.forEach((recipe, index) => {
    container.innerHTML += `
      <div class="recipe">
        <h3>${recipe.title}</h3>
        <p>${recipe.description}</p>
        ${recipe.image ? `<img src="${recipe.image}" />` : ""}
        <button onclick="deleteRecipe(${index})">Eliminar</button>
      </div>
    `;
  });
}

function addRecipe() {
  const title = document.getElementById("title").value;
  const description = document.getElementById("description").value;
  const imageInput = document.getElementById("image");

  if (!title || !description) {
    alert("Completa todos los campos");
    return;
  }

  const reader = new FileReader();

  reader.onload = function () {
    const newRecipe = {
      title,
      description,
      image: reader.result || null
    };

    recipes.push(newRecipe);
    localStorage.setItem("recipes", JSON.stringify(recipes));

    document.getElementById("title").value = "";
    document.getElementById("description").value = "";
    document.getElementById("image").value = "";

    renderRecipes();
  };

  if (imageInput.files[0]) {
    reader.readAsDataURL(imageInput.files[0]);
  } else {
    reader.onload();
  }
}

function deleteRecipe(index) {
  recipes.splice(index, 1);
  localStorage.setItem("recipes", JSON.stringify(recipes));
  renderRecipes();
}

// inicial
renderRecipes();