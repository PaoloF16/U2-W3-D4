const btnImg = document.getElementById("btnLoad1img")
const btnImg2 = document.getElementById("btnLoad2img")
const rowContainer = document.getElementById("card-container")
const form = document.getElementById("search-form")
const input = document.getElementById("input-search")

const urlImg = "https://api.pexels.com/v1/search?query=hamsters"
const urlImg2 = "https://api.pexels.com/v1/search?query=wave"
const inputSearchImg = "https://api.pexels.com/v1/search?query="
const apiKey = "b04JQDhSAKfeNZ9Byc5MwVNRbFO3EGRHtzyzqd39mxIPLi9IGW7yoA4Q"

btnImg.addEventListener("click", () => {
  fetch(urlImg, {
    headers: {
      Authorization: apiKey,
    },
  })
    .then((response) => {
      if (!response.ok) {
        throw new Error("Error en la respuesta de la API")
      }
      return response.json()
    })
    .then((data) => {
      rowContainer.innerHTML = ""

      data.photos.forEach((photo) => {
        const col = document.createElement("div")
        col.classList.add("col-md-4")

        const card = document.createElement("div")
        card.classList.add("card", "mb-4", "shadow-sm")

        const img = document.createElement("img")
        img.classList.add("bd-placeholder-img", "card-img-top")
        img.src = photo.src.medium
        img.alt = photo.photographer

        card.appendChild(img)

        const cardBody = document.createElement("div")
        cardBody.className = "card-body"

        const title = document.createElement("h5")
        title.className = "card-title"
        title.textContent = photo.photographer

        const text = document.createElement("p")
        text.className = "card-text"
        text.textContent = `Photo by ${photo.photographer}`

        const cardFooter = document.createElement("div")
        cardFooter.className =
          "d-flex justify-content-between align-items-center"

        const btnContainer = document.createElement("div")
        btnContainer.className = "btn-group"

        const viewBtn = document.createElement("button")
        viewBtn.className = "btn btn-sm btn-outline-secondary"
        viewBtn.textContent = "View"

        const editBtn = document.createElement("button")
        editBtn.className = "btn btn-sm btn-outline-secondary"
        editBtn.textContent = "Hide"

        btnContainer.appendChild(viewBtn)
        btnContainer.appendChild(editBtn)
        cardFooter.appendChild(btnContainer)

        cardBody.appendChild(title)
        cardBody.appendChild(text)
        cardBody.appendChild(cardFooter)

        card.appendChild(cardBody)
        col.appendChild(card)
        rowContainer.appendChild(col)

        editBtn.addEventListener("click", () => {
          col.remove()
        })
      })
    })
    .catch((error) => {
      console.log("Error en la conexión con la API:", error)
    })
})

btnImg2.addEventListener("click", () => {
  fetch(urlImg2, {
    headers: {
      Authorization: apiKey,
    },
  })
    .then((response) => {
      if (!response.ok) {
        throw new Error("Error en la respuesta de la API")
      }
      return response.json()
    })
    .then((data) => {
      rowContainer.innerHTML = ""

      data.photos.forEach((photo) => {
        const col = document.createElement("div")
        col.classList.add("col-md-4")

        const card = document.createElement("div")
        card.classList.add("card", "mb-4", "shadow-sm")

        const img = document.createElement("img")
        img.classList.add("bd-placeholder-img", "card-img-top")
        img.src = photo.src.medium
        img.alt = photo.photographer

        card.appendChild(img)

        const cardBody = document.createElement("div")
        cardBody.className = "card-body"

        const title = document.createElement("h5")
        title.className = "card-title"
        title.textContent = photo.photographer

        const text = document.createElement("p")
        text.className = "card-text"
        text.textContent = `Photo by ${photo.photographer}`

        const cardFooter = document.createElement("div")
        cardFooter.className =
          "d-flex justify-content-between align-items-center"

        const btnContainer = document.createElement("div")
        btnContainer.className = "btn-group"

        const viewBtn = document.createElement("button")
        viewBtn.className = "btn btn-sm btn-outline-secondary"
        viewBtn.textContent = "View"

        const editBtn = document.createElement("button")
        editBtn.className = "btn btn-sm btn-outline-secondary"
        editBtn.textContent = "Hide"

        btnContainer.appendChild(viewBtn)
        btnContainer.appendChild(editBtn)
        cardFooter.appendChild(btnContainer)

        cardBody.appendChild(title)
        cardBody.appendChild(text)
        cardBody.appendChild(cardFooter)

        card.appendChild(cardBody)
        col.appendChild(card)
        rowContainer.appendChild(col)

        editBtn.addEventListener("click", () => {
          col.remove()
        })
      })
    })
    .catch((error) => {
      console.log("Error en la conexión con la API:", error)
    })
})

form.addEventListener("submit", (event) => {
  event.preventDefault()

  const mySearch = input.value.trim()

  if (!mySearch) return

  fetch(inputSearchImg + mySearch, {
    headers: {
      Authorization: apiKey,
    },
  })
    .then((response) => {
      if (!response.ok) {
        throw new Error("Error en la respuesta de la API")
      }
      return response.json()
    })
    .then((data) => {
      rowContainer.innerHTML = ""

      data.photos.forEach((photo) => {
        const col = document.createElement("div")
        col.classList.add("col-md-4")

        const card = document.createElement("div")
        card.classList.add("card", "mb-4", "shadow-sm")

        const img = document.createElement("img")
        img.classList.add("bd-placeholder-img", "card-img-top")
        img.src = photo.src.medium
        img.alt = photo.photographer

        card.appendChild(img)

        const cardBody = document.createElement("div")
        cardBody.className = "card-body"

        const title = document.createElement("h5")
        title.className = "card-title"
        title.textContent = photo.photographer

        const text = document.createElement("p")
        text.className = "card-text"
        text.textContent = `Photo by ${photo.photographer}`

        const cardFooter = document.createElement("div")
        cardFooter.className =
          "d-flex justify-content-between align-items-center"

        const btnContainer = document.createElement("div")
        btnContainer.className = "btn-group"

        const viewBtn = document.createElement("button")
        viewBtn.className = "btn btn-sm btn-outline-secondary"
        viewBtn.textContent = "View"

        const editBtn = document.createElement("button")
        editBtn.className = "btn btn-sm btn-outline-secondary"
        editBtn.textContent = "Hide"

        btnContainer.appendChild(viewBtn)
        btnContainer.appendChild(editBtn)
        cardFooter.appendChild(btnContainer)

        cardBody.appendChild(title)
        cardBody.appendChild(text)
        cardBody.appendChild(cardFooter)

        card.appendChild(cardBody)
        col.appendChild(card)
        rowContainer.appendChild(col)

        editBtn.addEventListener("click", () => {
          col.remove()
        })
      })
    })
    .catch((error) => {
      console.log("Error en la conexión con la API:", error)
    })
})
