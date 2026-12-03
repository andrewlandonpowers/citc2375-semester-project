const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Custom request logging middleware
app.use((req, res, next) => {
  console.log(`${req.method} ${req.path}`);
  next();
});

// Return status 200 and JSON containing {"status":"ok"}.
app.get('/api/health/', (req, res) => {
	res.status(200).json({"status":"ok"});
});

// Return status 200 and a JSON array containing all items.
app.get('/api/items',(req, res) =>{
    res.status(200).json(items);
});

// Return one item matching the requested ID. Return status 404 if the item does not exist.
app.get('/api/items/:id', (req, res) => {
    const itemId = parseInt(req.params.id);
    const item = items.find(i => i.id === itemId);

    if (item) {
        res.json(item);
    } 
    else {
        res.sendStatus(404);
    }
});

// Read the JSON request body, generate a new unique numeric ID on the server, add the item to the array, and return the created object with status 201.
app.post('/api/items',(req, res) =>{
    const highestId = Math.max(0, ...items.map(i => i.id)) + 1;
    const { name, type, rating, link, description, img } = req.body;
    const newObj = {"id":highestId, name, type, rating, link, description, img};
    items.push(newObj);

    res.status(201).json(newObj);
});

// Update an existing item using the JSON request body. Preserve the item's ID and return the updated object. Return status 404 if the item does not exist.
app.put('/api/items/:id',(req, res) =>{
    const itemId = parseInt(req.params.id);
    const { name, type, rating, link, description, img } = req.body;
    const itemIndex = items.findIndex(i => i.id === itemId);

    if(itemIndex !== -1){
        items[itemIndex] = {id:itemId, name, type, rating, link, description, img};
        res.json(items[itemIndex]);
    }
    else{
        res.sendStatus(404);
    }
});

// Remove an existing item from the array. Return an appropriate success status (200 or 204). Return status 404 if the item does not exist.
app.delete('/api/items/:id', (req, res) => {
    const itemId = parseInt(req.params.id);
    const index = items.findIndex(i => i.id === itemId);

    if (index !== -1) {
        items.splice(index, 1);
        res.sendStatus(204);
    } else {
        res.sendStatus(404);
    }
});

// In-memory collection
const items = [
    {"id":1, "name":"Terraria", "type":"Action RPG", "rating":9.9, "link":"https://store.steampowered.com/app/105600/Terraria/" ,
        "description":"This game is one of the highest selling video games of all time, ranking at 7th place with 70 million sales. This is for good reason. The game is great, easily moddable, and is jam packed with countless items to try to find, craft, collect, and use in battle. I collected the terraprisma for the first time on Tuesday, October 27th, 2026..",
    "img":"images/terraria_header.jpg"},
    
    {"id":2, "name":"Persona 5 Royal", "type":"RPG", "rating":9.7, "link":"https://store.steampowered.com/app/1687950/Persona_5_Royal/" ,
        "description":"This game is long. Really long. But its jrpg gameplay is among the best of the series with how fun it is, and it's full of entertaining enemies to fight, bosses to defeat and more. Unfortunately, it's filled with countless uncomfortable topics, but even despite those topics, it still is a good game. Exploring Tokyo is fun, the dungeons are even more fun, and the fights are satisfying.",
    "img":"images/persona_5_r_header.jpg"},
    
    {"id":3, "name":"Fields of Mistria", "type":"Farming Simulator", "rating":9.1, "link":"https://store.steampowered.com/app/2142790/Fields_of_Mistria/" ,
        "description":"This is a farming simulator with an artstyle reminiscent of old 1990's anime. The reason this is one of my favorites isn't because of the farming sim gameplay, but purely for the dialogue within the game. The characters in the game have unique dialogue for nearly every action you can do, from donating objects for research, to fishing a lot, to even earning a lot of money. It's fun. Moreover, the characters are likeable, for the most part, and there's quite a lot of furniture, animals, monsters, and more to be seen.",
    "img":"images/fields_of_mistria_header.jpg"},
    
    {"id":4, "name":"Hollow Knight: Silksong", "type":"Metroidvania", "rating":9.7, "link":"https://store.steampowered.com/app/1030300/Hollow_Knight_Silksong/" ,
        "description":"A really fun 2d platformer and metroidvania, filled with a lot of fun bosses, fun characters, interesting dialogue and expansions to the story of Hollow Knight. It's rather difficult, but it introduces things in such a way that without realizing it, you get more skilled at playing the game as you go on, and without realizing it, you'll find yourself having a unique playstyle that you're skilled at.",
    "img":"images/silksong_header.jpg"},
    
    {"id":5, "name":"The Binding of Isaac: Repentance", "type":"Roguelike", "rating":9.7, "link":"https://store.steampowered.com/app/1426300/The_Binding_of_Isaac_Repentance/" ,
        "description":"The final dlc of one of the most famous roguelites of all time. With over 700 items to earn, find, and collect, you can create weird and unusual runs each and every time you play. It's actually, really, genuinely fun.",
    "img":"images/isaac_header.jpg"},
    
    {"id":6, "name":"Clair Obscur: Expedition 33", "type":"RPG", "rating":10, "link":"https://store.steampowered.com/app/1903340/Clair_Obscur_Expedition_33/" ,
        "description":"One of the most critically acclaimed rpgs of all time. It has gameplay like a mixture of Final Fantasy 10 and Paper Mario TTYD, and a story so grim, frustrating, and also confusing, but still amazing overall.",
    "img":"images/clair_obscur_header.jpg"},

    {"id":6, "name":"Clair Obscur: Expedition 33", "type":"RPG", "rating":10, "link":"https://store.steampowered.com/app/1903340/Clair_Obscur_Expedition_33/" , "description":"One of the most critically acclaimed rpgs of all time. It has gameplay like a mixture of Final Fantasy 10 and Paper Mario TTYD, and a story so grim, frustrating, and also confusing, but still amazing overall.", "img":"images/clair_obscur_header.jpg"}
];

// Implement your REST endpoints here.

// Start the server
app.listen(PORT, "0.0.0.0", () => {
  console.log(`API listening on port ${PORT}`);
});