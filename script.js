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
        story: "We met in middle school through a dance club but we started becoming really good friend's towards the start end of my freshmen year in highschool",
        memories: ["My favorite memory"],
        insideJokes: [""],
        letter: "Dear Miah, I can't tell you yet..."
    },
    {
        name: "Andrew Vang",
        nickname: "Andrew",
        color: "#b6c8a5",
        introduction: "Andrew is someone who is very social, weird, and uncensored, he is literally like a monkey.",
        hobbies: ["Biking", "Gaming"],
        favoriteFood: "Hmong Food",
        favoriteColor: "Red",
        favoriteArtist: "Kpop",
        story: "We met after I moved into the city through the first friend I met here, and we met while biking to walmart..",
        memories: ["Countless Bike Rides", "Eating"],
        insideJokes: ["Homeless Man"],
        letter: "Dear Andrew, Thank you for being an amazing friend these past few years, I'm glad we met and you're the way you are, dont ever stop being yourself and keep doing your."
    },
    {
        name: "Wynn Hoang",
        nickname: "Wynn",
        color: "#e6b4ba",
        introduction: "Wynn is someone who gets easily pissed, but when he isn't, he's fun to hangout with and talk to.",
        hobbies: ["Biking","Eating","Fashion"],
        favoriteFood: "Viet Food",
        favoriteColor: "Black",
        favoriteArtist: "Anything",
        story: "We met through Andrew because Andrew knows everyone since he socializes alot, but we got closer when he got his first fixed gear bike.",
        memories: ["Going to parties"],
        insideJokes: ["Costco Membership"],
        letter: "Dear wynn, Thank you for being an amazing friend, you're graduating this year so goodluck on your college life."
    },
    {
        name: "Abby Ta-Saevang",
        nickname: "Abby",
        color: "#d0b9df",
        introduction: "Abby is really short, she likes to eat and socialize. She also likes to chud at home and be lazy",
        hobbies: ["Eating","Talking","Hangouts"],
        favoriteFood: "Viet/Chinese Food",
        favoriteColor: "Pink",
        favoriteArtist: "LNGSHOT",
        story: "We met on a halloween because I was originally going out with friends to trick or treat but then we all met up and I was able to meet new people.",
        memories: ["Hangouts", "Cookouts"],
        insideJokes: ["No Showers"],
        letter: "Dear Abby, thank you for being an amazing friend and your mom for making good food."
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
        story: "We met through a friend, and we just became closer over tech related stuff, he also got me into hackclub and my first program Terra, which i love.",
        memories: ["Haven", "UC Berkeley Trip"],
        insideJokes: ["Vegan"],
        letter: "Dear Preston, thank you for being an amazing friend, thank you for getting me into Terra or else I would have been a lazy bum all year."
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

//select favirute tghungs
const favoriteFood = document.getElementById("favoriteFood");
const favoriteColor = document.getElementById("favoriteColor");
const favoriteArtist = document.getElementById("favoriteArtist");

//select story and letter
const friendStory = document.getElementById("friendStory");
const friendLetter = document.getElementById("friendLetter");

//memory gall
const memoryGallery = document.getElementById("memoryGallery");

//jokes
const jokesContainer = document.getElementById("jokesContainer");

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

//show memories
function showMemories(friend) {
    memoryGallery.innerHTML = "";
    friend.memories.forEach(function(memory) {
        const card = document.createElement("div");
        card.classList.add("memoryCard");

        const photo = document.createElement("div");
        photo.classList.add("memoryPhoto");
        photo.style.backgroundColor = friend.color;

        const caption = document.createElement("p");
        caption.textContent = memory;

        card.appendChild(photo);
        card.appendChild(caption);

        memoryGallery.appendChild(card);
    });
}

//showjokes
function showJokes(friend){
    jokesContainer.innerHTML = "";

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

        //display favorite things
        favoriteFood.textContent = friend.favoriteFood;
        favoriteColor.textContent = friend.favoriteColor;
        favoriteArtist.textContent = friend.favoriteArtist;

        //display story/etter
        friendStory.textContent = friend.story;
        friendLetter.textContent = friend.letter;

        showMemories(friend);

        showJokes(friend);

        console.log(friend.favoriteFood);
        console.log(friend.favoriteColor);
        console.log(friend.favoriteArtist);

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