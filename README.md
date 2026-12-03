Andrew Powers Project

This is my project for the CITC-2375 class. 
It will be worked on throughout the course of the semester, adding new things onto it as time goes on.

I do not yet know the type of items it will manage, nor do I currently know the item fields I expect to use, as I have not yet gained enough experience in the subject to know such things. As such, when I do learn, I will change this later so as to be as accurate as possible.

## Planned Data Model
Expected fields for every collection item in the future: (May be modified in the future.)
Name, Description, Image, Personal rating, Steam link, Genre.

## Project Progress
Week 1: Established accounts with GitHub, Render, and ran html boilerplate to automatically deploy to Render via GitHub commit.
Week 2: Semantic HTML and project pages.
Week 3: Added CSS foundation with styling. Backgroud color, link stylization, item card article stylization.
Week 4: Added Flexbox, root based color, and centered links in flexbox.
Week 5: Added new page with a form and a table on former page.
Week 6: Javascript basics and fundamentals. Added an extreeemely simple average score calculation.
Week 9: Created an array of objects representing the reviewed games, and 3 methods: findObjectViaId, calculateArrayScoreAverage, and returnGameOfType.
Week 10: Switched section css to grid rather than flexbox. I chose section because it was the container holding all of the project items. Replacing the section gave me a good chance to fix some of the things I disliked about this page.
Week 11: Used DOM rendering, added filtering, favorites, and made the page load the last selected genre by default for persistence (part 9 of assignment). Considered adding the ability to sort by favorited items as well, decided against it due to realizing it would be a larger undertaking than I thought.
Week 12: Switched index.html to react, and slightly decreased margins.
Week 13: React State, Hooks, Forms, and Routing. Tried to make the games added through steam links obtain the header.jpg from steam, worked on dev, failed on production.
Week 14: Typescript introduction, as well as asynchronous functions.

## Project Deployment

- GitHub Repository: https://github.com/andrewlandonpowers/citc2375-semester-project
- Live Site: https://citc2375-semester-project-andrewpowers.onrender.com/
- Project Topic: The topic we will be handling is creating a website to show off what we have learned in this class to our future employers.

## Endpoint tests:

Get 1: (worked)
curl http://localhost:3000/api/health

Get 2: (worked)
curl http://localhost:3000/api/items

Get 3: (worked)
curl http://localhost:3000/api/items/1

Post test: (worked)

curl -X POST ^
  -H "Content-Type: application/json" ^
  -d "{\"id\": 7, \"name\": \"Clair Obscur: Expedition 33\", \"type\": \"RPG\", \"rating\": 10, \"link\": \"https://store.steampowered.com/app/1903340/Clair_Obscur_Expedition_33/\", \"description\": \"One of the most critically acclaimed rpgs of all time. It has gameplay like a mixture of Final Fantasy 10 and Paper Mario TTYD, and a story so grim, frustrating, and also confusing, but still amazing overall.\", \"img\": \"images/clair_obscur_header.jpg\"}" ^
  http://localhost:3000/api/items/


Put test: (Worked)

curl -X PUT ^
More?   -H "Content-Type: application/json" ^
More?   -d "{\"id\": 7, \"name\": \"Clair Not so obscur\", \"type\": \"RPG\", \"rating\": 10, \"link\": \"https://store.steampowered.com/app/1903340/Clair_Obscur_Expedition_33/\", \"description\": \"One of the most critically acclaimed rpgs of all time. It has gameplay like a mixture of Final Fantasy 10 and Paper Mario TTYD, and a story so grim, frustrating, and also confusing, but still amazing overall.\", \"img\": \"images/clair_obscur_header.jpg\"}" ^
More?   http://localhost:3000/api/items/7


Delete test: (Worked)

curl -X DELETE http://localhost:3000/api/items/7