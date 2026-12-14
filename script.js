//friend information
const friends = [
    {
        name: "Miah Shabir",
        nickname: "No Nickname Yet",
        color: "#b3cadf",
        introduction: "Miah is someone I like the most, we talk everyday and she's basically my bestfriend.",
        hobbies: ["Music", "Food"],
        favoriteFood: "Noodles",
        favoriteColor: "Blue",
        favoriteArtist: "Cortis",
        foodImage: "assets/miah_food.png",
        artistImage: "assets/miah_artist.png",
        colorHex: "#0000ff",
        story: "We met in middle school through a dance club but we started becoming really good friend's towards the start end of my freshmen year in highschool",
        memories: [
            {
                caption: "My favorite memory",
                image: "assets/miah_memory1.png"
            }
        ],
        insideJokes: [""],
        letter: "Dear Miah, you're my favorite friend and someone I trust the most, I love hanging out with you and you have such a peaceful and quiet energy which I love about you.",
        decorations: ["♫"],
        portrait: "assets/miah.jpg"
    },
    {
        name: "Andrew Vang",
        nickname: "Andrew",
        color: "#d99b96",
        introduction: "Andrew is someone who is very social, weird, and uncensored, he is literally like a monkey.",
        hobbies: ["Biking", "Gaming"],
        favoriteFood: "Hmong Food",
        favoriteColor: "Red",
        favoriteArtist: "Kpop",
        foodImage: "assets/andrew_food.png",
        artistImage: "assets/andrew_artist.png",
        colorHex: "#ff0000",
        story: "We met after I moved into the city through the first friend I met here, and we met while biking to walmart..",
        memories: [
            {
                caption: "Countless Bike Rides",
                image: "assets/andrew_memory1.png"
            },
            {
                caption: "Eating",
                image: "assets/andrew_memory2.png"
            }
        ],
        insideJokes: ["Homeless Man"],
        letter: "Dear Andrew, Thank you for being an amazing friend these past few years, I'm glad we met and you're the way you are, dont ever stop being yourself and keep doing your.",
        decorations: ["⚡"],
        portrait: "assets/andrew.jpg"
    },
    {
        name: "Wynn Hoang",
        nickname: "Wynn",
        color: "#c5c7ca",
        introduction: "Wynn is someone who gets easily pissed, but when he isn't, he's fun to hangout with and talk to.",
        hobbies: ["Biking","Eating","Fashion"],
        favoriteFood: "Viet Food",
        favoriteColor: "Black",
        favoriteArtist: "Anything",
        foodImage: "assets/wynn_food.png",
        artistImage: "assets/wynn_artist.png",
        colorHex: "#000000",
        story: "We met through Andrew because Andrew knows everyone since he socializes alot, but we got closer when he got his first fixed gear bike.",
        memories: [
            {
                caption: "Going to parties",
                image: "assets/wynn_memory1.png"
            }
        ],
        insideJokes: ["Costco Membership"],
        letter: "Dear wynn, Thank you for being an amazing friend, you're graduating this year so goodluck on your college life.",
        decorations: [],
        portrait: "assets/wynn.jpg"
    },
    {
        name: "Abby Ta-Saevang",
        nickname: "Abby",
        color: "#f2c6d4",
        introduction: "Abby is really short, she likes to eat and socialize. She also likes to chud at home and be lazy",
        hobbies: ["Eating","Talking","Hangouts"],
        favoriteFood: "Viet/Chinese Food",
        favoriteColor: "Pink",
        favoriteArtist: "LNGSHOT",
        foodImage: "assets/abby_food.png",
        artistImage: "assets/abby_artist.png",
        colorHex: "#ffc0cb",
        story: "We met on a halloween because I was originally going out with friends to trick or treat but then we all met up and I was able to meet new people.",
        memories: [
            {
                caption: "Hangouts",
                image: "assets/abby_memory1.png"
            },
            {
                caption: "Cookouts",
                image: "assets/abby_memory2.png"
            }
        ],
        insideJokes: ["No Showers"],
        letter: "Dear Abby, thank you for being an amazing friend and your mom for making good food.",
        decorations: ["✿"],
        portrait: "assets/abby.jpg"
    },
    {
        name: "Preston Cheah",
        nickname: "Preston",
        color: "#ecd29a",
        introduction: "Preston is vegetarian and we make fun of him for it, he's heavily into tech and he's been coding since he was young",
        hobbies: ["Projects","Concerts"],
        favoriteFood: "Noodles",
        favoriteColor: "Yellow",
        favoriteArtist: "Keshi",
        foodImage: "assets/preston_food.png",
        artistImage: "assets/preston_artist.png",
        colorHex: "#ffff00",
        story: "We met through a friend, and we just became closer over tech related stuff, he also got me into hackclub and my first program Terra, which i love.",
        memories: [
            {
                caption: "Haven",
                image: "assets/preston_memory1.png"
            },
            {
                caption: "UC Berkeley Trip",
                image: "assets/preston_memory2.png"
            }
        ],
        insideJokes: ["Vegan"],
        letter: "Dear Preston, thank you for being an amazing friend, thank you for getting me into Terra or else I would have been a lazy bum all year.",
        decorations: [],
        portrait: "assets/preston.jpg"
    }
];

//Select all polaroids
const polaroids = document.querySelectorAll(".polaroid");

// select page eleemtns
const homepage = document.getElementById("homepage");
const friendPage = document.getElementById("friendPage");
const backButton = document.getElementById("backButton");

//selece cover elemtents
const bookCover = document.getElementById("bookCover");
const openBookButton = document.getElementById("openBookButton");
const closeBookButton = document.getElementById("closeBookButton");
homepage.inert = true;

//select friend information elements
const friendName = document.getElementById("friendName");
const friendNickname = document.getElementById("friendNickname");
const friendPhoto = document.getElementById("friendPhoto");
const friendIntroduction = document.getElementById("friendIntroduction");
const friendHobbies = document.getElementById("friendHobbies");

//friend decorations
const friendDecorations = document.getElementById("friendDecorations");

//select favirute tghungs
const favoriteFood = document.getElementById("favoriteFood");
const favoriteColor = document.getElementById("favoriteColor");
const favoriteArtist = document.getElementById("favoriteArtist");

//images
const favoriteImages = document.querySelectorAll(".favoriteImage");

//select story and letter
const friendStory = document.getElementById("friendStory");
const friendLetter = document.getElementById("friendLetter");

//memory gall
const memoryGallery = document.getElementById("memoryGallery");
//memory overlay
const memoryOverlay = document.getElementById("memoryOverlay");
const expandedPhoto = document.getElementById("expandedPhoto");
const expandedCaption = document.getElementById("expandedCaption");
const closeMemory = document.getElementById("closeMemory");

//jokes
const jokesContainer = document.getElementById("jokesContainer");

//envelopes
const envelope = document.getElementById("envelope");
const letterHint = document.getElementById("letterHint");

//keep track of current friend /page
let currentFriend = 0;
let currentPage = 0;

let selectedMemory = null;

//select all scrapbook pages
const pages = [
    document.getElementById("aboutPage"),
    document.getElementById("favoritesPage"),
    document.getElementById("storyPage"),
    document.getElementById("memoriesPage"),
    document.getElementById("jokesPage"),
    document.getElementById("letterPage")
];

const pageNames = [
    "About Them",
    "Favorite Things",
    "Our Story",
    "Our Memories",
    "Inside Jokes",
    "Personal Letter"
];

//navingate eleemtns
const prevButton = document.getElementById("prevButton");
const nextButton = document.getElementById("nextButton");
const pageCounter = document.getElementById("pageCounter");

const contentsButton = document.getElementById("contentsButton");
const tableOfContents = document.getElementById("tableOfContents");
const contentsList = document.getElementById("contentsList");

const pageTabs = document.getElementById("pageTabs");

function makeKeyboardClickable(element) {
    element.tabIndex = 0;
    element.setAttribute("role", "button");

    element.addEventListener("keydown", function(event) {
        if(event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            element.click();
        }
    });
}

function loadImage(element, path) {
    const image = new Image();

    element.dataset.imagePath = path;
    element.style.backgroundImage = "none";

    image.onload = function(){
        if(element.dataset.imagePath === path) {
            element.style.backgroundImage = `url("${path}")`; 
        }
    };
    image.src = path;
}

function saveProgress(){
    localStorage.setItem("friendPage_" + currentFriend, currentPage);
}

//showpage
function showPage(direction = ""){
    //hide all pages
    pages.forEach(function(page) {
        page.style.display = "none";
        page.classList.remove("flipNext", "flipPrevious");
    });

    //display current page 
    if(currentPage == 0) {
        pages[currentPage].style.display = "flex";
    }
    else {
        pages[currentPage].style.display = "block";
    }

    if(direction === "next") {
        pages[currentPage].classList.add("flipNext");
    }
    else if(direction === "previous") {
        pages[currentPage].classList.add("flipPrevious");
    }

    pages[currentPage].scrollTop = 0;

    //update page counter
    pageCounter.textContent = (currentPage + 1) + " / " + pages.length;

    //disable buttons at the ends
    prevButton.disabled = currentPage === 0;
    nextButton.disabled = currentPage === pages.length - 1;

    const contentsItem = document.querySelectorAll(".contentsItem");
    contentsItem.forEach(function(item, index) {
        item.classList.toggle("active", index === currentPage);
    });

    const tabs = document.querySelectorAll(".pageTab");
    tabs.forEach(function(tab, index) {
        tab.classList.toggle("active", index === currentPage);
    });

    saveProgress();
};

function loadProgress() {
    const savedPage = localStorage.getItem("friendPage_" + currentFriend);
    const page = Number(savedPage);
    if(Number.isInteger(page) && page >= 0 && page < pages.length) {
        return page;
    }

    return 0;
}

//show memories
function showMemories(friend) {
    memoryGallery.innerHTML = "";
    if(friend.memories.length === 0){
        memoryGallery.innerHTML  = '<p class="emptyMessage">More memories to come!</p>';
        return;
    }
    friend.memories.forEach(function(memory) {
        const card = document.createElement("div");
        card.classList.add("memoryCard");

        makeKeyboardClickable(card);

        const photo = document.createElement("div");
        photo.classList.add("memoryPhoto");
        photo.style.backgroundColor = friend.color;
        loadImage(photo, memory.image)

        const caption = document.createElement("p");
        caption.textContent = memory.caption;

        card.appendChild(photo);
        card.appendChild(caption);

        memoryGallery.appendChild(card);

        card.addEventListener("click", function() {
            selectedMemory = card;
            expandedPhoto.style.backgroundColor = friend.color;
            loadImage(expandedPhoto, memory.image)
            expandedCaption.textContent = memory.caption;

            memoryOverlay.style.display = "flex";
            friendPage.inert = true;
            closeMemory.focus();
        });
    });
}

//showjokes
function showJokes(friend){
    jokesContainer.innerHTML = "";

    if(!friend.insideJokes.some(joke => joke.trim() !== "")) {
        jokesContainer.innerHTML = '<p class="emptyMessage">More inside jokes to come!</p>';
        return;
    }

    friend.insideJokes.forEach(function(joke) {
        if(joke.trim() === "") {
            return;
        }

        const note = document.createElement("div");
        note.classList.add("stickyNote");
        note.textContent = joke;

        jokesContainer.appendChild(note);
    });
}

//detect clicks
polaroids.forEach(function(polaroid) {
    const friendIndex = Number(polaroid.dataset.friend);
    const friend = friends[friendIndex];

    makeKeyboardClickable(polaroid);

    polaroid.querySelector("h2").textContent = friend.name;
    polaroid.querySelector(".photo").style.backgroundColor = friend.color;
    loadImage(polaroid.querySelector(".photo"), friend.portrait);
    polaroid.addEventListener("click", function() {
        
        currentFriend = friendIndex;
        currentPage = loadProgress();

        //display friend info
        friendName.textContent = friend.name;
        friendNickname.textContent = friend.nickname;
        friendIntroduction.textContent = friend.introduction;
        
        friendHobbies.innerHTML = "";

        friend.hobbies.forEach(function(hobby) {
            const tag = document.createElement("span");
            tag.classList.add("hobbyTag");
            tag.textContent = hobby;

            friendHobbies.appendChild(tag);
        });
        //friend decorations
        friendDecorations.innerHTML = "";

        friend.decorations.forEach(function(decoration) {
            const symbol = document.createElement("span");
            symbol.classList.add("decoration");
            symbol.textContent = decoration;

            friendDecorations.appendChild(symbol);
        });
        //display favorite things
        loadImage(favoriteImages[0], friend.foodImage);
        favoriteImages[1].style.backgroundColor = friend.colorHex;
        loadImage(favoriteImages[2], friend.artistImage);
        favoriteFood.textContent = friend.favoriteFood;
        favoriteColor.textContent = friend.favoriteColor;
        favoriteArtist.textContent = friend.favoriteArtist;

        //display story/etter
        friendStory.textContent = friend.story;
        friendLetter.textContent = friend.letter;

        showMemories(friend);

        showJokes(friend);

        envelope.classList.remove("open");
        envelope.setAttribute("aria-expanded", "false");
        letterHint.textContent = "Click the envelope to open it!"

        //change placeholder photo color
        friendPhoto.style.backgroundColor = friend.color;
        loadImage(friendPhoto, friend.portrait);
        document.documentElement.style.setProperty("--themeColor", friend.color);

        //switch pages
        homepage.style.display = "none";
        friendPage.style.display = "block";
        showPage();

        backButton.focus();
    });
});

//return to homepage
backButton.addEventListener("click", function() {
    tableOfContents.style.display = "none";
    friendPage.style.display = "none";
    homepage.style.display = "block";

    document.documentElement.style.setProperty("--themeColor", "#fdf5e3");
    polaroids[currentFriend].focus();
});

//next page
nextButton.addEventListener("click", function(){
    if(currentPage < pages.length - 1){
        currentPage++;
        showPage("next");
    }
});

//previous page
prevButton.addEventListener("click", function(){
    if(currentPage > 0){
        currentPage--;
        showPage("previous");
    }
});

makeKeyboardClickable(envelope);

envelope.setAttribute("aria-expanded", "false");
envelope.setAttribute("aria-label", "Personal letter");

//envelope func
envelope.addEventListener("click", function() {
    envelope.classList.toggle("open");

    envelope.setAttribute("aria-expanded", envelope.classList.contains("open"));

    if(envelope.classList.contains("open")) {
        letterHint.textContent = "Click to close the letter!";
    }
    else {
        letterHint.textContent = "Click the envelope to open it!"
    }
})

//mclose memory
function hideMemory(){
    memoryOverlay.style.display = "none";
    friendPage.inert = false;
    if(selectedMemory !== null) {
        selectedMemory.focus();
    }
}
closeMemory.addEventListener("click", function() {
    hideMemory();
});

memoryOverlay.addEventListener("click", function(event) {
    if(event.target === memoryOverlay) {
        hideMemory();
    }
});

//close using escape aswell
document.addEventListener("keydown", function(event) {
    if(event.key === "Escape") {
        if(memoryOverlay.style.display === "flex") {
            hideMemory();
        }
        else if(friendPage.style.display === "block") {
            backButton.click();
        }
        return;
    }
    
    if(friendPage.style.display !== "block") {
        return;
    }

    if(memoryOverlay.style.display === "flex") {
        return;
    }

    if(event.key === "ArrowRight") {
        event.preventDefault();
        nextButton.click();
    }

    if(event.key === "ArrowLeft") {
        event.preventDefault();
        prevButton.click();
    }
});

openBookButton.addEventListener("click", function() {
    bookCover.classList.add("opening");
    openBookButton.disabled = true;
});

bookCover.addEventListener("animationend", function(event) {
    if(event.animationName !== "openCover"){
        return;
    }
    if(bookCover.classList.contains("opening")) {
        bookCover.style.display = "none";
        bookCover.classList.remove("opening");

        homepage.inert =  false;
        polaroids[0].focus();
    }
    else if(bookCover.classList.contains("closing")) {
        bookCover.classList.remove("closing");
        openBookButton.disabled = false;
        openBookButton.focus();
    }
});

closeBookButton.addEventListener("click", function() {
    homepage.inert = true;

    bookCover.classList.remove("opening");
    bookCover.style.display = "flex";
    bookCover.classList.add("closing");
});

openBookButton.focus();

pageNames.forEach(function(name, index) {
    const button = document.createElement("button");

    button.classList.add("contentsItem");
    button.textContent = (index + 1) + ". " + name;

    contentsList.appendChild(button);

    button.addEventListener("click", function() {
        if(index > currentPage) {
            currentPage = index;
            showPage("next");
        }
        else if(index < currentPage) {
            currentPage = index;
            showPage("previous");
        }
        tableOfContents.style.display = "none";
        contentsButton.focus();
    });
});

contentsButton.addEventListener("click", function(){
    if(tableOfContents.style.display === "block") {
        tableOfContents.style.display = "none";
    }
    else {
        tableOfContents.style.display = "block";
    }
});

pageNames.forEach(function(name, index) {
    const tab = document.createElement("button");

    tab.classList.add("pageTab");
    tab.textContent = index + 1;
    tab.title = name;

    pageTabs.appendChild(tab);
    tab.addEventListener("click", function() {
        if(index > currentPage) {
            currentPage = index;
            showPage("next");
        }
        else if(index < currentPage){
            currentPage = index;
            showPage("previous");
        }
    });
});