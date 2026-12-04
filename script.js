// Get HTML elements

const storyForm = document.getElementById("storyForm");

const titleInput = document.getElementById("title");
const authorInput = document.getElementById("author");
const locationInput = document.getElementById("location");
const storyInput = document.getElementById("story");

const storyList = document.getElementById("storyList");
const errorMessage = document.getElementById("errorMessage");
const emptyMessage = document.getElementById("emptyMessage");


// Get previously saved stories

let stories = JSON.parse(localStorage.getItem("tripTalesStories")) || [];


// Display stories on the website

function displayStories() {

    storyList.innerHTML = "";

    if (stories.length === 0) {
        emptyMessage.style.display = "block";
        return;
    }

    emptyMessage.style.display = "none";

    stories.forEach(function(story) {

        // Create article element

        const card = document.createElement("article");
        card.className = "story-card";

        // Create location

        const location = document.createElement("div");
        location.className = "story-location";
        location.textContent = "📍 " + story.location;

        // Create title

        const heading = document.createElement("h3");
        heading.textContent = story.title;

        // Create story content

        const paragraph = document.createElement("p");
        paragraph.textContent = story.story;

        // Create author name

        const author = document.createElement("div");
        author.className = "story-author";
        author.textContent = "✍ Written by " + story.author;

        // Add all elements to the card

        card.appendChild(location);
        card.appendChild(heading);
        card.appendChild(paragraph);
        card.appendChild(author);

        // Add card to the website

        storyList.appendChild(card);

    });

}


// Handle form submission

storyForm.addEventListener("submit", function(event) {

    // Prevent page from refreshing

    event.preventDefault();


    // Get entered values

    const title = titleInput.value.trim();
    const author = authorInput.value.trim();
    const location = locationInput.value.trim();
    const story = storyInput.value.trim();


    // Check whether title and story are empty

    if (title === "" || story === "") {

        errorMessage.textContent =
            "Please enter both the story title and story before publishing!";

        return;
    }


    // Check remaining details

    if (author === "" || location === "") {

        errorMessage.textContent =
            "Please enter your name and destination.";

        return;
    }


    // Create a new story object

    const newStory = {
        title: title,
        author: author,
        location: location,
        story: story
    };


    // Add the new story to the array

    stories.unshift(newStory);


    // Save stories in browser storage

    localStorage.setItem(
        "tripTalesStories",
        JSON.stringify(stories)
    );


    // Display updated stories

    displayStories();


    // Clear the form

    storyForm.reset();

    // Clear error message

    errorMessage.textContent = "";


    // Show success message

    alert("Your travel story has been published successfully!");


    // Move to stories section

    document.getElementById("stories").scrollIntoView({
        behavior: "smooth"
    });

});


// Display saved stories when page opens

displayStories();