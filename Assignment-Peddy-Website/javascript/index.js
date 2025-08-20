// 1.... Function for loading API



const loadCategory = () => {
    fetch('https://openapi.programming-hero.com/api/peddy/categories')
        .then(res => res.json())
        .then(data => displayCategoryButton(data.categories))
        .catch(err => console.log(err))
}
loadCategory()

// 2.... Function for display category button

const displayCategoryButton = (categories) => {
    const categoryButtonContainer = document.getElementById('category_btn_container')
    for (c of categories) {
        const div = document.createElement('div')
        div.innerHTML = `
            <button id="btn-${c.category}" onClick="loadCategoryCard('${c.category}')" class="btn  btn-sm lg:btn-lg md:btn:md sm:btn-sm border-none shadow-sm bg-white category-btn">${c.category} <img class="h-5 " src="${c.category_icon}" /> </button>
        `

        categoryButtonContainer.append(div)

        
    }
}

// 4.... Load Card by Category

const removeActiveBtn = () => {
    const removeList = document.getElementsByClassName('category-btn')

    for (r of removeList){
        r.classList.remove('active')
    }
    
}

const loadCategoryCard = (name) => {
    fetch(`https://openapi.programming-hero.com/api/peddy/category/${name}`)
        .then(res => res.json())
        .then(data => {
            removeActiveBtn()
            const activeBtn = document.getElementById(`btn-${name}`)
            activeBtn.classList.add('active')
            displayPets(data.data)
        })
}

// 3.... Function for loading Pets from API

const loadPets = () => {
    fetch("https://openapi.programming-hero.com/api/peddy/pets")
        .then(res => res.json())
        .then(data => displayPets(data.pets))
        .catch(error => console.log(error))
}

loadPets()


// Load Display .....
const loadDetails = (id) => {
    fetch(`https://openapi.programming-hero.com/api/peddy/pet/${id}`)
        .then(res => res.json())
        .then(data => displayDetails(data.petData))
}

const displayDetails = (data) => {
    
    const detailsContainer = document.getElementById('details_container')
    detailsContainer.innerHTML = `
        <img class="w-full h-[200px] object-cover" src="${data.image}" />
        <h1 class="py-4 text-2xl font-bold"> ${data.pet_name} </h1>

        ${data.breed ? `<p class="text-gray-500"><i class="fa-solid fa-border-all"></i> Breed: ${data.breed} </p>` : `<p class="text-gray-500"><i class="fa-solid fa-border-all"></i> Breed: "Not Available!"</p>` }
                   
        ${data.date_of_birth ? `<p class="text-gray-500"><i class="fa-regular fa-calendar"></i> Birth: ${data.date_of_birth}</p>` : `<p class="text-gray-500"><i class="fa-regular fa-calendar"></i> Birth: "Not Available!"</p>`}

        ${data.gender ? `<p class="text-gray-500"><i class="fa-solid fa-mercury"></i> Gender: ${p.gender}</p>` : `<p class="text-gray-500"><i class="fa-solid fa-mercury"></i> Gender:"Not Available!"</p>`} 

        ${data.vaccinated_status ? `<p class="text-gray-500"><i class="fa-solid fa-mercury"></i> Gender: ${data.gender}</p>` : `<p class="text-gray-500"><i class="fa-solid fa-mercury"></i> Gender:"Not Available!"</p>`} 
        ${data.price ? `<p class="text-gray-500"><i class="fa-regular fa-dollar-sign"></i> Price: ${data.price}</p>` : `<p class="text-gray-500"><i class="fa-regular fa-dollar-sign"></i> Price:"Not Available!" </p>`}

        <div class="divider"></div>
        <h3 class="text-xl font-bold py-2 ">Details Information </h3>
        <p class="text-gray-500"> ${data.pet_details}</p>

    `
    document.getElementById('cutoms_model').showModal()
    
}
// Load Display.....


const displayPets = (pets) =>{

    //__________________
   

    //__________________

    const cardContainer = document.getElementById('card_container')
    cardContainer.innerHTML = ""

    if (pets.length == 0 ) {
        cardContainer.classList.remove('grid')
        cardContainer.innerHTML = `
            <div class="flex flex-col gap-5 justify-center items-center w-full h-[500px]">
                    <image src="assets/error.webp" alt="icon" />
                    <h1 class="text-4xl font-bold "> No Information Available!</h1>
                    <p class="text-center text-gray-600">It is a long established fact that a reader will be distracted by the readable content of a page when looking <br> at its layout. The point of using Lorem Ipsum is that it has a.</p>

            </div>
        `
    }else {
        cardContainer.classList.add('grid')
    }
    for (p of pets ){
        const div = document.createElement('div')

        div.innerHTML = `
            <div class="p-4 shadow-sm border rounded-lg border-gray-200">
               <div class="h-[150px]">
                 <img class=" h-full w-full object-cover rounded-lg" src="${p.image}" />
               </div>

               <div class="">
                    <h2 class="mt-5 mb-1 text-xl font-bold"> ${p.pet_name} </h2> 

                    ${p.breed ? `<p class="text-gray-500"><i class="fa-solid fa-border-all"></i> Breed: ${p.breed} </p>` : `<p class="text-gray-500"><i class="fa-solid fa-border-all"></i> Breed: </p>` }
                   
                    ${p.date_of_birth ? `<p class="text-gray-500"><i class="fa-regular fa-calendar"></i> Birth: ${p.date_of_birth}</p>` : `<p class="text-gray-500"><i class="fa-regular fa-calendar"></i> Birth: </p>`}

                    ${p.gender ? `<p class="text-gray-500"><i class="fa-solid fa-mercury"></i> Gender: ${p.gender}</p>` : `<p class="text-gray-500"><i class="fa-solid fa-mercury"></i> Gender:</p>`} 
                    ${p.price ? `<p class="text-gray-500"><i class="fa-regular fa-dollar-sign"></i> Price: ${p.price}</p>` : `<p class="text-gray-500"><i class="fa-regular fa-dollar-sign"></i> Price: </p>`}
                    
                </div>
                    <div class="divider"></div>
                <div class="h-auto w-full flex justify-between ">
                    <button onClick="imageContainerPets(${p.petId})" class="btn btn-md border-none shadow-sm text-[#0E7A81] mr-9"> <i class="fa-regular fa-thumbs-up"></i></button>
                    <button class=" btn btn-md border-none shadow-sm text-[#0E7A81] font-bold mr-9"> Adopt </button>
                    <button id="details" onClick="loadDetails(${p.petId})" class=" btn btn-md border-none shadow-sm text-[#0E7A81] font-bold">Details </button>
                <div/>
            </div>            
        `

        cardContainer.append(div)

    }
}


const imageContainerPets = (id) => {
    fetch(`https://openapi.programming-hero.com/api/peddy/pet/${id}`)
        .then(res => res.json())
        .then(data => getCardImage(data.petData))
        .catch(error => console.log(error))
}

const getCardImage = (petsImage = '') => {
    const imageContainer = document.getElementById("image_container")
    const div = document.createElement('div')
    console.log(div)
    
    div.innerHTML = `
            <div class="p-2 border border-gray-200 shadow-sm rounded">
                <img class=" h-full w-full object-cover rounded" src="${petsImage.image}" />
            </div>       
    `

    imageContainer.append(div)

   

    console.log(petsImage.image)
}



        


// grid grid:cols-2 md:grid-cols-2 lg:grid-cols-2 gap-2 bg-[#000000] w-[125px] h-[100px]


// {
//     "status": true,
//     "message": "successfully fetched pet data using id 2",
//     "petData": {
//         "petId": 2,
//         "breed": "Siamese",
//         "category": "Cat",
//         "date_of_birth": "2022-09-05",
//         "price": 800,
//         "image": "https://i.ibb.co.com/3Wzz41D/pet-2.jpg",
//         "gender": "Female",
//         "pet_details": "This affectionate female Siamese cat is known for her vocal nature and love for attention. Born on September 5, 2022, she enjoys interactive play and snuggles. Fully vaccinated and priced at $800, she's the perfect fit for cat lovers who appreciate an intelligent, engaging, and sociable feline companion.",
//         "vaccinated_status": "Fully",
//         "pet_name": "Mia"
//     }
// }