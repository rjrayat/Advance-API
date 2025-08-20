

// 1..... Load Categories from API 
const loadCategory = () => {
    fetch("https://openapi.programming-hero.com/api/phero-tube/categories")
        .then(res => res.json())
        .then(data => displayCategory(data.categories))
        .catch(error => console.log(error))
}

// 7.... make function to remove button background red which is not clicked
const nonActiveButtonColorRemove = () => {
    const removeButton = document.getElementsByClassName("category-btn")
    for (r of removeButton){
        r.classList.remove("active")
    }
}

// 8.... Make function to load details 

const loadDetails = async (videoId) => {
    console.log(videoId)
    const url = `https://openapi.programming-hero.com/api/phero-tube/video/${videoId}`
    const res = await fetch(url)
    const data = await res.json()
    displayDetails (data.video)
}

// 9...... Make search system engine to enable search
document.getElementById('search_input').addEventListener('keyup', (e)=>{
    loadVideo(e.target.value)
})

const displayDetails = (video)=> {
    const dataContainer = document.getElementById("modal_content")

    document.getElementById("custom_modal").showModal()

    dataContainer.innerHTML = `
        <img src="${video.thumbnail}" />
    `
}
// 6.... Make this function to display video by category function

const loadVideosByCategories = (id) => {
    fetch(`https://openapi.programming-hero.com/api/phero-tube/category/${id}`)
        .then(res => res.json())
        .then(data =>{
            const activeBtn = document.getElementById(`btn-${id}`)
            nonActiveButtonColorRemove()
            activeBtn.classList.add("active")
            displayVideo(data.category)
        })
        .catch(error => console.log(error))
}

// 2..... Create function to Display category on Page

const displayCategory = (category) => {
    const categoryContainer = document.getElementById('category_btn_container')
    for (c of category){
        const div = document.createElement('div')

        div.innerHTML=`
            <button id="btn-${c.category_id}" onClick ="loadVideosByCategories(${c.category_id})" class="btn category-btn"> 
                ${c.category}
            </button
        `
        categoryContainer.append(div)
    }
}
loadCategory()

// 3..... Load Video from API 

const loadVideo = (searchValue = "") => {
    fetch(`https://openapi.programming-hero.com/api/phero-tube/videos?title=${searchValue}`)
        .then(res => res.json())
        .then(data => displayVideo(data.videos))
}

loadVideo()

// 5..... Create a function to display a video how many time ago published

function timdData (second) {
    const hour = parseInt(second / 3600) 
    const minute = parseInt(second % 3600 / 60)
    return `${hour} hour ${minute} minute ago`
}

// 4..... Create a function to Display Video...

const displayVideo = (videos) => {

    const videoContainer = document.getElementById('video_container')
    videoContainer.innerHTML =""
    
    if (videos.length == 0){
        videoContainer.classList.remove("grid")
        videoContainer.innerHTML = `
            <div class="flex flex-col gap-5 justify-center items-center w-full h-[500px]">
                    <image src="assets/icon.png" alt="icon" />
                    <h1 class="text-xl font-bold "> Opps!</h1>
                </div>
        `
    } else {
        videoContainer.classList.add('grid')
    }

    for (v of videos){
        const div = document.createElement('div')
        div.innerHTML = `
             <figure class ="h-[200px] relative">
                <img class="h-full w-full object-cover rounded" src="${v.thumbnail}"alt="Shoes" />
                
                ${v.others.posted_date ? `<span class="absolute right-2 bottom-2 text-white bg-[#000000] rounded p-1 text-xs" > ${timdData(v.others.posted_date)}</span>` : ""}


               
            </figure>
            <div class="px-0 py-5 flex gap-2">
                <div> 
                    <img class="h-10 w-10 object-cover rounded-full" src="${v.authors[0].profile_picture}" /> 

                    
                </div>
                <div class="pl-1"> 
                    <h2 class="font-bold">${v.title} </h2>
                    <div class="flex items-center gap-1"> 
                        <p class="text-gray-600 text-sm text-sm"> ${v.authors[0].profile_name} </p>
                        ${v.authors[0].verified ? `<img class="w-4" src="assets/verify.png" />` : ""}
                        
                    </div>

                    <div> 
                        <p class="text-gray-600 text-sm text-sm"> ${v.others.views}</p>
                        <button class="btn mt-2 btn-xs shadow-none" onClick="loadDetails('${v.video_id}')"> Details</button>
                    </div>
                </div>
                
            </div>
        `

        videoContainer.append(div)
    }
}




