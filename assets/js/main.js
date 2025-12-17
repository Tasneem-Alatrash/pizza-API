const xhr = new XMLHttpRequest();
xhr.open("GET", "https://forkify-api.herokuapp.com/api/search?q=pizza");
xhr.send();
xhr.onreadystatechange = function () {
  if (xhr.readyState === 4) {
    const response = JSON.parse(xhr.responseText);
    const data = response.recipes;
    const result = data
      .map((recipe) => {
        return `
        <div class="col-md-4">
                    <div class="card p-3">
                        <img src="${recipe.image_url}" class="card-img-top"
                            alt="">
                        <div class="card-body">
                            <h5 class="card-title">${recipe.title}</h5>
                           
                        </div>
                    </div>
                </div>
      `;
      })
      .join(" ");
    document.querySelector(".menu-section .row").innerHTML = result;
  }
};
