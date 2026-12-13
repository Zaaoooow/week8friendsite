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

//detect clicks
polaroids.forEach(function(polaroid) {
    polaroid.addEventListener("click", function() {
        const friendIndex = Number(polaroid.dataset.friend);
        const friend = friends[friendIndex];

        console.log(friend.name);
        console.log(friend.introduction);
    })
});