//friend information
const friends = [
    {
        name: "Friend 1",
        nickname: "Nickname",
        color: "#b3cadf",
        introduction: "Something about my friend.",
        hobbies: ["Music", "Food"],
        favoriteFood: "Noodles??",
        favoriteColor: "Blue",
        favoriteArtist: "Cortis",
        story: "How we met.",
        memories: [],
        insideJokes: [],
        letter: "A letter to my friend"
    },
    {
        name: "Friend 2",
        nickname: "Nickname",
        color: "#b6c8a5",
        introduction: "Something about my friend.",
        hobbies: ["na"],
        favoriteFood: "Nna",
        favoriteColor: "na",
        favoriteArtist: "na",
        story: "How we met.",
        memories: [],
        insideJokes: [],
        letter: "A letter to my friend"
    },
    {
        name: "Friend 3",
        nickname: "Nickname",
        color: "#e6b4ba",
        introduction: "Something about my friend.",
        hobbies: ["na"],
        favoriteFood: "Nna",
        favoriteColor: "na",
        favoriteArtist: "na",
        story: "How we met.",
        memories: [],
        insideJokes: [],
        letter: "A letter to my friend"
    },
    {
        name: "Friend 4",
        nickname: "Nickname",
        color: "#d0b9df",
        introduction: "Something about my friend.",
        hobbies: ["na"],
        favoriteFood: "Nna",
        favoriteColor: "na",
        favoriteArtist: "na",
        story: "How we met.",
        memories: [],
        insideJokes: [],
        letter: "A letter to my friend"
    },
    {
        name: "Friend 5",
        nickname: "Nickname",
        color: "#ecd29a",
        introduction: "Something about my friend.",
        hobbies: ["na"],
        favoriteFood: "Nna",
        favoriteColor: "na",
        favoriteArtist: "na",
        story: "How we met.",
        memories: [],
        insideJokes: [],
        letter: "A letter to my friend"
    }
];

//Select all polaroids
const polaroids = document.querySelectorAll(".polaroid");

// select page eleemtns
const homepage = document.getElementById("homepage");
const friendPage = document.getElementById("friendPage");
const backButton = document.getElementById("backButton");

//select friend information elements
const friendName = document.getElementById("friendName");
const friendNickname = document.getElementById("friendNickname");
const friendPhoto = document.getElementById("friendPhoto");
const friendIntroduction = document.getElementById("friendIntroduction");
const friendHobbies = document.getElementById("friendHobbies");

//keep track of current friend /page
let currentFriend = 0;
let currentPage = 0;

//select all scrapbook pages
const pages = [
    document.getElementById("aboutPage"),
    document.getElementById("favoritesPage"),
    document.getElementById("storyPage"),
    document.getElementById("memoriesPage"),
    document.getElementById("jokesPage"),
    document.getElementById("letterPage")
];

//navingate eleemtns
const prevButton = document.getElementById("prevButton");
const nextButton = document.getElementById("nextButton");
const pageCounter = document.getElementById("pageCounter");

function showPage(){
    //hide all pages
    pages.forEach(function(page) {
        page.style.display = "none";
    });

    //display current page 
    if(currentPage == 0) {
        pages[currentPage].style.display = "flex";
    }
    else {
        pages[currentPage].style.display = "block";
    }

    //update page counter
    pageCounter.textContent = (currentPage + 1) + " / " + pages.length;

    //disable buttons at the ends
    prevButton.disabled = currentPage === 0;
    nextButton.disabled = currentPage === pages.length - 1;
};

//detect clicks
polaroids.forEach(function(polaroid) {
    polaroid.addEventListener("click", function() {
        const friendIndex = Number(polaroid.dataset.friend);
        const friend = friends[friendIndex];

        currentFriend = friendIndex;
        currentPage = 0;

        //display friend info
        friendName.textContent = friend.name;
        friendNickname.textContent = friend.nickname;
        friendIntroduction.textContent = friend.introduction;
        friendHobbies.textContent = friend.hobbies.join(", ");

        //change placeholder photo color
        friendPhoto.style.backgroundColor = friend.color;

        //switch pages
        homepage.style.display = "none";
        friendPage.style.display = "block";
        showPage();
    });
});

//return to homepage
backButton.addEventListener("click", function() {
    friendPage.style.display = "none";
    homepage.style.display = "block";
});

//next page
nextButton.addEventListener("click", function(){
    if(currentPage < pages.length - 1){
        currentPage++;
        showPage();
    }
});

//previous page
prevButton.addEventListener("click", function(){
    if(currentPage > 0){
        currentPage--;
        showPage();
    }
});