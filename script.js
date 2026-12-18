/*
POTENTIAL MUSIC CHOICES:
LOBBY
#1 PICK: https://pixabay.com/music/beats-shanghai-streets-196778/
NO MODIFIERS
https://pixabay.com/users/mondamusic-54713575/
1-3 MODIFIERS
#1 PICK: https://pixabay.com/music/ambient-dark-cinematic-underscore-628623/
https://pixabay.com/music/electronic-flames-and-screams-453879/
4-6 MODIFIERS
7-9 MODIFIERS
10-12 MODIFIERS
THEMODIFIER
OVERSTIMULATION SOUND EFFECTS
FAH: https://pixabay.com/sound-effects/fah-491090/
HORN: https://pixabay.com/sound-effects/film-special-effects-air-horn-sound-effect-372453/
TURN ON SOUND:
https://pixabay.com/sound-effects/film-special-effects-sound-alert-device-turn-on-turn-off-win-done-chakongaudio-174892/
*/

// LOBBY CODE

// the button that gets rid of flashing lights warning
document.getElementById("continuebutton").addEventListener("click", () => {
 document.getElementById("flashwarning").remove()
 allAudio[1].currentTime = 0
 allAudio[1].play()
})

// turn on/off modifiers buttons
for (const ele of document.getElementsByClassName("lobbymodifierbutton")) {
 ele.addEventListener("click", (event) => {
  new Audio("audios/turnonoroffmodifier.mp3").play()
  if (event.target.dataset.enabled === "false") {
   event.target.dataset.enabled = "true"
   modifiersOn[event.target.dataset.modifiername] = true
   event.target.textContent = "Enabled"
   event.target.style.border = "3px solid rgb(161, 255, 102)"
   event.target.style.backgroundColor = "rgba(175, 241, 105, 0.5)"
  } else {
   event.target.dataset.enabled = "false"
   modifiersOn[event.target.dataset.modifiername] = false
   event.target.textContent = "Disabled"
   event.target.style.border = "3px solid white"
   event.target.style.backgroundColor = "rgba(113, 113, 113, 0.5)"
  }
  console.log(modifiersOn[event.target.dataset.modifiername])
 })
}

// start game button
document.getElementById("gameform").addEventListener("submit", (event) => {
  event.preventDefault()

  rows = Number(document.getElementById("gameformrows").value)
  columns = Number(document.getElementById("gameformcolumns").value)
  rules = Number(document.getElementById("gameformrules").value)

  // input validation
  if (
   Math.floor(rows) !== rows ||
   Math.floor(columns) !== columns ||
   Math.floor(rules) !== rules ||
   rows < 1 ||
   columns < 1 ||
   rules < 1
  ) {
   document.getElementById("gameformerrormessage").textContent = `It seems like
   there are issues with the number of rows, columns, and rules. Please check them again.`
   return
  } else if (rules > 8) {
    document.getElementById("gameformerrormessage").textContent = `Sorry, but there is a
    limit for how many rules a game can have. The limit is 8; please pick a lower
    number of rules.`
    return
  }
  // if success, return error message back to normal
  document.getElementById("gameformerrormessage").textContent = ``

  startGame()
});

// GAME CODE

// list of all of the people and their descriptions
const people = [
 {name: "Leela",},
 {name: "Nap",},
 {name: "Patrick",},
 {name: "May",},
 {name: "June",},
 {name: "Owen",},
 {name: "Olivia",},
 {name: "Sam",},
 {name: "Samantha",},
 {name: "Georgia",},
 {name: "Heather",},
 {name: "Lacy",},
 {name: "Sabrina",},
 {name: "Taylor",},
 {name: "Duncan",},
 {name: "Jimmy",},
 {name: "David",},
 {name: "Jake",},
 {name: "Albert",},
 {name: "Kaden",},
 {name: "Ava",},
 {name: "Ivy",},
 {name: "Eva",},
 {name: "Noah",},
 {name: "Chris",},
 {name: "Sheldon",},
 {name: "Amy",},
 {name: "Leonard",},
 {name: "George",},
 {name: "Mary",},
 {name: "Marilyn",},
 {name: "Nathan",},
 {name: "Georgie",},
 {name: "Madeline",},
 {name: "Kevin",},
 {name: "Sherly",},
 {name: "Vincent",},
 {name: "Tyler",},
 {name: "Lindsay",},
 {name: "Arthur",},
 {name: "Lex",},
 {name: "Shawn",},
 {name: "Ryan",},
 {name: "Chase",},
 {name: "Mark",},
 {name: "Jack",},
 {name: "Aurora",},
 {name: "Adrian",},
 {name: "Aiden",},
 {name: "Alex",},
 {name: "Alice",},
 {name: "Amelia",},
 {name: "Andrew",},
 {name: "Anna",},
 {name: "Benjamin",},
 {name: "Brooke",},
 {name: "Caleb",},
 {name: "Cameron",},
 {name: "Chloe",},
 {name: "Clara",},
 {name: "Dylan",},
 {name: "Elena",},
 {name: "Elijah",},
 {name: "Emma",},
 {name: "Ethan",},
 {name: "Hannah",},
 {name: "Isaac",},
 {name: "James",},
 {name: "Jordan",},
 {name: "Joseph",},
 {name: "Katherine",},
 {name: "Layla",},
 {name: "Leo",},
 {name: "Liam",},
 {name: "Lily",},
 {name: "Logan",},
 {name: "Lucas",},
 {name: "Lucy",},
 {name: "Mason",},
 {name: "Matthew",},
 {name: "Megan",},
 {name: "Mia",},
 {name: "Michael",},
 {name: "Miles",},
 {name: "Molly",},
 {name: "Oliver",},
 {name: "Penelope",},
 {name: "Rachel",},
 {name: "Samuel",},
 {name: "Sebastian",},
 {name: "Sophia",},
 {name: "Stella",},
 {name: "Thomas",},
 {name: "William",},
 {name: "Violet",},
 {name: "Wyatt",},
 {name: "Zoe",},
 {name: "Abigail",},
 {name: "Alexander",},
 {name: "Angel",},
 {name: "Anthony",},
 {name: "Ashley",},
 {name: "Audrey",},
 {name: "Bella",},
 {name: "Brandon",},
 {name: "Brayden",},
 {name: "Brian",},
 {name: "Brianna",},
 {name: "Brooklyn",},
 {name: "Carlos",},
 {name: "Charlotte",},
 {name: "Cole",},
 {name: "Connor",},
 {name: "Daisy",},
 {name: "Daniel",},
 {name: "Dominic",},
 {name: "Elizabeth",},
 {name: "Ellie",},
 {name: "Eric",},
 {name: "Felix",},
 {name: "Gabriel",},
 {name: "Grace",},
 {name: "Hailey",},
 {name: "Henry",},
 {name: "Hunter",},
 {name: "Isabella",},
 {name: "Jason",},
 {name: "Jasmine",},
 {name: "Jayden",},
 {name: "Jennifer",},
 {name: "Jessica",},
 {name: "John",},
 {name: "Jonathan",},
 {name: "Joshua",},
 {name: "Julia",},
 {name: "Julian",},
 {name: "Justin",},
 {name: "Kai",},
 {name: "Kayla",},
 {name: "Kennedy",},
 {name: "Lauren",},
 {name: "Leonardo",},
 {name: "Lila",},
 {name: "Linda",},
 {name: "Luis",},
 {name: "Madison",},
 {name: "Marcus",},
 {name: "Maria",},
 {name: "Natalie",},
 {name: "Nicholas",},
 {name: "Nora",},
 {name: "Oscar",},
 {name: "Paige",},
 {name: "Peter",},
 {name: "Riley",},
 {name: "Rose",},
 {name: "Ruby",},
 {name: "Sarah",},
 {name: "Scarlett",},
 {name: "Sofia",},
 {name: "Tristan",},
 {name: "Valerie",},
 {name: "Victoria",},
 {name: "Zachary",},
 {name: "Aaron",},
 {name: "Adam",},
 {name: "Ariana",},
 {name: "Beatrice",},
 {name: "Blake",},
 {name: "Caden",},
 {name: "Camila",},
 {name: "Christian",},
 {name: "Cassandra",},
 {name: "Damian",},
 {name: "Dean",},
 {name: "Delilah",},
 {name: "Derek",},
 {name: "Diana",},
 {name: "Eleanor",},
 {name: "Eli",},
 {name: "Eloise",},
 {name: "Erin",},
 {name: "Evan",},
 {name: "Faith",},
 {name: "Fernando",},
 {name: "Finley",},
 {name: "Freya",},
 {name: "Gavin",},
 {name: "Gemma",},
 {name: "Gianna",},
 {name: "Harper",},
 {name: "Hazel",},
 {name: "Holden",},
 {name: "Ian",},
 {name: "Iris",},
 {name: "Jace",},
 {name: "Jade",},
 {name: "Jenna",},
 {name: "Jeremiah",},
 {name: "Jocelyn",},
 {name: "Josiah",},
 {name: "Keira",},
 {name: "Kyle",},
 {name: "Landon",},
 {name: "Lena",},
 {name: "Leon",},
 {name: "Luna",},
 {name: "Melanie",},
 {name: "Micah",},
 {name: "Naomi",},
 {name: "Nolan",},
 {name: "Parker",},
 {name: "Phoebe",},
 {name: "Preston",},
 {name: "Quinn",},
 {name: "Roman",},
 {name: "Rosalie",},
 {name: "Sadie",},
 {name: "Serena",},
 {name: "Simon",},
 {name: "Theo",},
 {name: "Tiffany",},
 {name: "Vanessa",},
 {name: "Walter",},
 {name: "Xavier",},
 {name: "Yara",},
 {name: "Haymitch",},
 {name: "Katniss",},
 {name: "Peeta",},
 {name: "Gale",},
 {name: "Rue",},
 {name: "Paula",},
 {name: "Annie",},
 {name: "Steve",},
 {name: "Stevie",},
 {name: "Erica",},
 {name: "Erika",},
 {name: "Amber",},
 {name: "Kalia",},
 {name: "Nelson",},
 {name: "Philip",},
 {name: "Vida",},
 {name: "Roque",},
 {name: "Ada",},
 {name: "Dakota",},
 {name: "Kendrick",},
 {name: "Sharon",},
 {name: "Jay",},
 {name: "Donald",},
 {name: "Blaze",},
 {name: "Brad",},
 {name: "Josh",},
 {name: "Jesse",},
 {name: "Petra",},
 {name: "Ivor",},
 {name: "Gabe",},
 {name: "Magnus",},
 {name: "Radar",},
 {name: "Romeo",},
 {name: "Juliet",},
 {name: "Ruben",},
 {name: "Zee",},
 {name: "Soren",},
 {name: "Gill",},
 {name: "Maya",},
 {name: "Phoenix",},
 {name: "Larry",},
 {name: "Calvin",},
 {name: "Marcos",},
 {name: "Lydia",},
 {name: "Sandy",},
 {name: "Benedict",},
 {name: "Reginald",},
 {name: "Will",},
 {name: "Milo",},
 {name: "Stampy",},
 {name: "Jen",},
 {name: "Stacy",},
 {name: "Cassie",},
 {name: "Lizzie",},
 {name: "Winslow",},
 {name: "Hadrian",},
 {name: "Mevia",},
 {name: "Otto",},
 {name: "Nell",},
 {name: "Emily",},
 {name: "Rod",},
 {name: "Slendrina",},
 {name: "Lluna",},
 {name: "Nurm",},
 {name: "Vos",},
 {name: "Xara",},
 {name: "Fred",},
 {name: "Geoff",},
 {name: "Carmine",},
 {name: "Waffles",},
 {name: "Hilda",},
 {name: "Kent",},
 {name: "Binta",},
 {name: "Willy",},
 {name: "Courtney",},
 {name: "Alejandro",},
 {name: "Ezekiel",},
 {name: "Blaineley",},
 {name: "Bowie",},
 {name: "Brick",},
 {name: "Bruno",},
 {name: "Carrie",},
 {name: "Chet",},
 {name: "Crimson",},
 {name: "Don",},
 {name: "Ella",},
 {name: "Ennui",},
 {name: "Fang",},
 {name: "Izzy",},
 {name: "Jacques",},
 {name: "Josee",},
 {name: "Jo",},
 {name: "Kitty",},
 {name: "Kelly",},
 {name: "Leshawna",},
 {name: "Mickey",},
 {name: "Nichelle",},
 {name: "Priya",},
 {name: "Sierra",},
 {name: "Sugar",},
 {name: "Topher",},
 {name: "Trent",},
 {name: "Wayne",},
 {name: "Apollo",},
 {name: "Athena",},
 {name: "Trucy",},
 {name: "Godot",},
 {name: "Dahlia",},
 {name: "Klavier",},
 {name: "Kristoph",},
 {name: "Pearl",},
 {name: "Franziska",},
 {name: "Manfred",},
 {name: "Diego",},
 {name: "Misty",},
 {name: "Morgan",},
 {name: "Winston",},
 {name: "Wendy",},
 {name: "Maggey",},
 {name: "Marvin",},
 {name: "Gregory",},
 {name: "Kay",},
 {name: "Tyrell",},
 {name: "Robert",},
 {name: "Yanni",},
 {name: "Laurel",},
 {name: "Damon",},
 {name: "Lana",},
 {name: "Ema",},
 {name: "Richard",},
 {name: "Regina",},
 {name: "Moe",},
 {name: "Matt",},
 {name: "Desiree",},
 {name: "Lisa",},
 {name: "Viola",},
 {name: "Terry",},
 {name: "Vera",},
 {name: "Vega",},
 {name: "Magnifi",},
 {name: "Thalassa",},
 {name: "Lamiroir",},
 {name: "Valant",},
 {name: "Gaspen",},
 {name: "Juniper",},
 {name: "Bobby",},
 {name: "Florent",},
 {name: "Aura",},
 {name: "Marlon",},
 {name: "Nahyuta",},
 {name: "Rayfa",},
 {name: "Inga",},
 {name: "Dhurke",},
 {name: "Jove",},
 {name: "Amara",},
 {name: "Roger",},
 {name: "Geiru",},
 {name: "Pierce",},
 {name: "Calisto",},
 {name: "Eddie",},
 {name: "Verity",},
 {name: "Shaun",},
 {name: "Eustace",},
 {name: "Excelsius",},
 {name: "Blaise",},
 {name: "Simeon",},
 {name: "Mael",},
 {name: "Tobias",},
 {name: "Gina",},
 {name: "Klint",},
]

// list of all of the rules that can be picked
const listOfRules = [
 "The killer's name is longer than 4 letters.",
 "The killer's name isn't 5 letters long.",
 "The killer's name isn't 6 letters long.",
 "The killer's name isn't 7 letters long.",
 "The killer's name isn't 8 letters long.",
 "The killer's name is shorter than 9 letters.",
 "The killer's name doesn't start with a vowel.",
 "The killer's name doesnt start with letters A through F.",
 "The killer's name doesn't end with a vowel.",
 "The killer's name doesn't have the letters V through Z.",
 "The killer's second letter is a vowel or doesn't exist (to prevent errors).",
 "The killer's name has more than 1 vowel.",
 "The killer's name doesn't start with letters G through M.",
 "The killer's name doesn't contain the letter A."
]

// list of all of the people and what rules they follow
const rulesFollowed = people.map((person) => ({
 name: person.name,
 followed: [person.name.length > 4, person.name.length !== 5, person.name.length !== 6,
  person.name.length !== 7, person.name.length !== 8, person.name.length < 9,
  !checkLetter(person.name[0], ["a", "e", "i", "o", "u"]),
  !checkLetter(person.name[0], ["a", "b", "c", "d", "e", "f"]),
  !checkLetter(person.name.at(-1), ["a", "e", "i", "o", "u"]),
  !person.name.toLowerCase().split("").some(letter => checkLetter(letter, ["v", "w", "x", "y", "z"])),
  person.name.length < 2 || checkLetter(person.name[1], ["a", "e", "i", "o", "u"]),
  person.name.toLowerCase().split("").filter(letter => checkLetter(letter, ["a", "e", "i", "o", "u"])).length > 1,
  !checkLetter(person.name[0], ["g", "h", "i", "j", "k", "l", "m"]),
  !person.name.toLowerCase().split("").some(letter => checkLetter(letter, ["a"])),
 ]
}))
console.log(rulesFollowed)

const modifiersOn = {
 "One Life": false,
 "BIG": false,
 "Dark": false,
 "Invisible Ink": false,
 "Shuffle!": false,
 "Overstimulation!": false,
 "Accurate Elimination": false,
 "Timer": false,
 "Chase": false,
 "Memorization": false,
 "Multiple Killers": false,
 "Multitasking": false,
 "THEMODIFIER": false,
}

let rows = 5
let columns = 5
let rules = 5
let time = 0
let lives = 3
let health = 100
let gameStarted = false
let timerInterval = null
let timerLastTimestamp = null
let memorizationApplied = false
let timerRemaining = 15
let chaseFrame = null
let chaseX = 0
let chaseY = 0
let chaseTargetX = window.innerWidth / 2
let chaseTargetY = window.innerHeight / 2
let chaseLastFrameTime = 0
let chaseLastDamageTime = 0
let multitaskingSpawnTimeout = null
let multitaskingDeadlineInterval = null
let multitaskingDeadlineTimestamp = null
let activeMultitaskingChallenge = null
let directionSequence = []
let directionIndex = 0
let shuffleTimeout = null
let shuffleNextTimestamp = null
let shuffleCells = []
let killerNames = []
let killerNamesLeft = []
let innocentEliminationsSinceAccusation = 0
let innocentEliminationsRequired = 0
let innocentNamesRemaining = new Set()
let innocentSuspectCopiesRemaining = 0
let innocentCopiesTotal = 0
let innocentCopiesEliminated = 0
let innocentPhaseThresholds = []
let currentKillerPhaseIndex = 0
let activatedthemodifier = false
const allAudio = [
 new Audio ("audios/nomodifiers.mp3"),
 new Audio ("audios/lobbymusic.mp3"),
 new Audio ("audios/modifier1to3.mp3"),
 new Audio ("audios/modifier4to6.mp3"),
 new Audio ("audios/modifier7to9.mp3"),
 new Audio ("audios/modifier10to12.mp3"),
 new Audio ("audios/modifier13.mp3")
]
for (x of allAudio) {
 x.loop = true
}
const overstimulationaudios = [
  new Audio ("audios/fah.mp3"),
  new Audio ("audios/67.mp3"),
  new Audio ("audios/getout.mp3"),
  new Audio ("audios/horn.mp3"),
  new Audio ("audios/metalpipe.mp3"),
  new Audio ("audios/vineboom.mp3"),
]

// THEMODIFIER CHANGED VALUES
let addedCrossedTime = 5
let addedAccuseTime = 10
let invisibleInkChance = 0.3
let overstimulationtimer = 8000
let shuffletimer = 3000
let chasespeed = 5
let multitaskingbasetimer = 10000
let percentagekiller = 0.25

// MISC FUNCTIONS

// self-explanatory
function loseLife() {
  lives -= 1

  if (lives <= 0) {
    lives = 0
  }
}

function fitCellText() {
 // basically checks if the text inside a table cell is too big. if yes, then
 // it shrinks the font size until it fits (with a lower limit of 10)
 document.getElementById("game-table").querySelectorAll("td").forEach((cell) => {
  let fontSize = 27
  if (modifiersOn["BIG"] === true) {fontSize = 54}
  cell.style.fontSize = `${fontSize}px`

  while (cell.scrollWidth > cell.clientWidth && fontSize > 10) {
   fontSize -= 1
   cell.style.fontSize = `${fontSize}px`
  }
 })
}

function strikethrough(cell) {
 // puts or gets rid of the strikethrough on a text when clicked
 const isEliminated = cell.dataset.eliminated === "true"
 cell.dataset.eliminated = isEliminated ? "false" : "true"
 cell.style.textDecorationLine = isEliminated ? "none" : "line-through"
 cell.style.textDecorationColor = "red"

 if (cell.dataset.killer !== "true") {
  refreshAccurateEliminationProgress()
 }

 if (modifiersOn["Timer"] === true) {
  if (isEliminated) {
   timerRemaining = Math.max(0, timerRemaining - 5)
  } else {
   timerRemaining += addedCrossedTime/Math.max(1, Math.sqrt(timerRemaining/15))
  }
  document.getElementById("timer-display").textContent =
   "Timer: " + formatTime(timerRemaining)
 }

 if (cell.dataset.invisible === "true") {
  if (blacklightOn) {
   refreshInvisibleCells()
   highlightInvisibleCells()
  } else {
   cell.style.color = "transparent"
  }
 } else {
  cell.style.color = isEliminated ? "rgba(0, 0, 0, 1)" : "rgba(0, 0, 0, 0.5)"
 }
}

// shuffles by starting at last item, swapping with another item, then moves to the next to the left
function shuffleArray(array) {
 for (let i = array.length - 1; i > 0; i--) {
  const randomIndex = Math.floor(Math.random() * (i + 1))
  const temporaryItem = array[i]
  array[i] = array[randomIndex]
  array[randomIndex] = temporaryItem
 }
 return array
}

// checks if string starts with a specific letter
function checkLetter(name, lettersChecked) {
 return lettersChecked.includes(name.toLowerCase())
}

// wait
function wait(milliseconds) {
  return new Promise(resolve => setTimeout(resolve, milliseconds))
}

// in minutes:seconds
function formatTime(seconds) {
  const minutes = Math.floor(seconds / 60)
  const rseconds = Math.floor(seconds % 60)
  const rcenti = Math.floor((seconds % 60 - rseconds)*100)
  return minutes + ":" + String(rseconds).padStart(2, "0") + "." + String(rcenti).padStart(2, "0")
}

// runs when html is loaded and when window is resized
window.addEventListener("DOMContentLoaded", fitCellText)
window.addEventListener("resize", fitCellText)

function generateTable() {
  // values used to generate the game
  let cellnumber = 1
  document.getElementById("game").hidden = false
  document.getElementById("stats").hidden = false

 // picks the killer or killers
 const killerindex = Math.floor(Math.random() * people.length)
 const primaryKiller = people[killerindex].name
 killerNames = [primaryKiller]

 killerNamesLeft = [...killerNames]
 innocentEliminationsSinceAccusation = 0

 // first gets what rules can be chosen and then randomly chooses them
 const gameRulesIndexes = rulesFollowed[killerindex].followed
  .map((value, index) => value === true ? index : -1)
  .filter(index => index !== -1)
 const chosenGameRulesIndexes = gameRulesIndexes.sort(() => Math.random() - 0.5)
  .slice(0, rules)
 const chosenGameRules = chosenGameRulesIndexes.map((index) => listOfRules[index])

 if (modifiersOn["Multiple Killers"] === true) {
  const validKillerNames = shuffleArray(
   people.filter((person, personIndex) =>
    chosenGameRulesIndexes.every((ruleIndex) =>
     rulesFollowed[personIndex].followed[ruleIndex] === true
    )
   ).map((person) => person.name)
  )

  if (!validKillerNames.includes(primaryKiller)) {
   validKillerNames.push(primaryKiller)
  }

  const maximumKillerNames = Math.max(1, Math.floor((rows * columns) * percentagekiller))
  killerNames = [...new Set(validKillerNames)].slice(0, maximumKillerNames)
  killerNamesLeft = [...killerNames]
 } else {
  killerNames = [primaryKiller]
  killerNamesLeft = [...killerNames]
 }

 // gets what people can be chosen for the game
 /* checks each person (value) and the array containing what rules they follow
 (value2, index) and checks if the rule isn't followed by the person (cond 1)
 and if that rule is in chosenGameRules (cond2). 
 It compiles all of the rules and sees if there is at least one rule.
 If yes, then that person is included in potentialPeople. Also includes the
 killer */
 const potentialPeople = rulesFollowed.map((value) => 
  value.followed.filter((value2, index) => value2 === false
  && chosenGameRulesIndexes.includes(index))
  .length !== 0 ? value : "N/A")
  .filter(value => value !== "N/A")
  .concat(killerNames.map((name) => ({ name })))
  .filter((person, index, array) =>
   array.findIndex((item) => item.name === person.name) === index
  )
 console.log(killerNames, gameRulesIndexes, chosenGameRules, potentialPeople)

 // picks the people that will be displayed in the game
 const totalCells = rows * columns
 const shuffledPotentialPeople = shuffleArray([...potentialPeople])
 let displayedPeople = []
 
 if (shuffledPotentialPeople.length >= totalCells) {
  /* Case 1: more potentialpeople than cells
  to solve this, pick a random subset and if it doesn't include the
  killer, swap it with a random element*/
  displayedPeople = shuffledPotentialPeople.slice(0, totalCells)
  if (!displayedPeople.some(person => killerNames.includes(person.name))) {
   const replacementIndex = Math.floor(Math.random() * totalCells)
   displayedPeople[replacementIndex] = people.find((person) =>
    person.name === primaryKiller
   )
  }
 } else {
  /* Case 2: less potentialpeople than cells
  append shuffledPotentialPeople then cut the array to fit the
  number of cells in the table*/
  while (displayedPeople.length < totalCells) {
   displayedPeople.push(...shuffledPotentialPeople)
  }
  displayedPeople.length = totalCells
 }
 // for case 2 because it really isn't shuffled
 shuffleArray(displayedPeople)

 if (modifiersOn["Multiple Killers"] === true) {
  // finds how many killers are needed, makes a list
  // of killers for the table, shuffles them, and assigns them slots
  const totalCells = rows * columns
  const targetKillerCells = Math.max(
   1,
   Math.ceil(totalCells * percentagekiller)
  )
  const killerCells = Math.min(targetKillerCells, totalCells)
  const shuffledInnocentPeople = displayedPeople
   .filter((person) => !killerNames.includes(person.name))
  const killerCopies = []

  for (let index = 0; index < killerCells; index++) {
   killerCopies.push(
    people.find((person) =>
     person.name === killerNames[index % killerNames.length]
    )
   )
  }

  shuffleArray(shuffledInnocentPeople)
  shuffleArray(killerCopies)
  const killerSlots = new Set()

  while (killerSlots.size < killerCells) {
   killerSlots.add(Math.floor(Math.random() * totalCells))
  }

  displayedPeople = []
  let killerCopyIndex = 0

  for (let index = 0; index < totalCells; index++) {
   if (killerSlots.has(index)) {
    displayedPeople.push(killerCopies[killerCopyIndex])
    killerCopyIndex++
   } else {
    displayedPeople.push(
     shuffledInnocentPeople.length > 0
      ? shuffledInnocentPeople.shift()
      : people.find((person) => !killerNames.includes(person.name))
    )
   }
  }
 }

 shuffleArray(displayedPeople)
 console.log(displayedPeople)

 // generates the rules
 for (let rnumber = 0; rnumber <= rules-1; rnumber++) {
  const newListItem = document.createElement("li")
  newListItem.textContent = chosenGameRules[rnumber]
  document.getElementById("rules").append(newListItem)
 }

 let displayedIndex = 0

 // generates the table
 for (let rnumber = 1; rnumber <= rows; rnumber++) {
  const newRow = document.createElement("tr")
  document.getElementById("game-table").append(newRow)
  for (let cnumber = 1; cnumber <= columns; cnumber++) {
   const newCell = document.createElement("td")
   if (modifiersOn["BIG"] === true) {
    // MODIFIER: BIG
    newCell.style.width = "300px"
    newCell.style.padding = "20px"
    newCell.style.fontSize = "54px"
   } else {
    newCell.style.width = "150px"
    newCell.style.padding = "10px"
    newCell.style.fontSize = "27px"
   }
   if (modifiersOn["Invisible Ink"] === true && Math.random() < invisibleInkChance) {
    // MODIFIER: INVISIBLE INK
    newCell.dataset.invisible = "true"
    newCell.style.color = "transparent"
   }
    
   newCell.style.textAlign = "center"
   newCell.style.whiteSpace = "nowrap"
   newCell.style.overflow = "hidden"
   newCell.className = "cell-" + cellnumber
   newCell.textContent = displayedPeople[displayedIndex].name
   newCell.dataset.eliminated = "false"
   newCell.dataset.killer = killerNames.includes(displayedPeople[displayedIndex].name)
    ? "true"
    : "false"
   newCell.dataset.accused = "false"
   newRow.append(newCell)
   displayedIndex++
   cellnumber++
  }
 }
 refreshInvisibleCells()

 const uniqueInnocentNames = [...new Set(
  displayedPeople
   .filter((person) => !killerNames.includes(person.name))
   .map((person) => person.name)
 )]
 innocentEliminationsRequired = modifiersOn["Accurate Elimination"]
  ? uniqueInnocentNames.length
  : 0
 innocentNamesRemaining = new Set(uniqueInnocentNames)
 innocentCopiesTotal = displayedPeople.filter((person) =>
  !killerNames.includes(person.name)
 ).length
 innocentCopiesEliminated = 0
 innocentSuspectCopiesRemaining = innocentCopiesTotal
 innocentEliminationsSinceAccusation = 0
 innocentPhaseThresholds = []

 if (modifiersOn["Accurate Elimination"] === true && killerNames.length > 1) {
  innocentPhaseThresholds = []
  const basePhase = Math.floor(innocentCopiesTotal / killerNames.length)
  const remainder = innocentCopiesTotal % killerNames.length

  for (let phase = 0; phase < killerNames.length; phase++) {
   const cumulative = basePhase * (phase + 1) +
    Math.min(remainder, phase + 1)
   innocentPhaseThresholds.push(cumulative)
  }
 }

 currentKillerPhaseIndex = 0
 updateMultipleKillerSign()

 // adds controls: left click for descriptions, right click for eliminating names
 document.getElementById("game-table").querySelectorAll("td").forEach((cell) => {
  cell.addEventListener("click", () => {
  if (modifiersOn["Accurate Elimination"] && cell.dataset.killer === "true") {
   new Audio("audios/thunder.mp3").play()
   if (!activatedthemodifier) {lives = 0
   endGame("GAME OVER", "You crossed out the killer.")}
   else {health = Math.max(0, health - 500)}
   
   return
  }

   strikethrough(cell)
  })
  cell.addEventListener("contextmenu", (event) => {
   event.preventDefault()
   const answer = cell.textContent.trim()
   const result = document.getElementById("guess-result")

  if (modifiersOn["Accurate Elimination"]) {
   let innocentStillUncrossed = innocentSuspectCopiesRemaining > 0

   if (modifiersOn["Multiple Killers"] === true && killerNames.length > 1) {
    const thresholdIndex = Math.min(
     currentKillerPhaseIndex,
     innocentPhaseThresholds.length - 1
    )
    const requiredThreshold = innocentPhaseThresholds[thresholdIndex] || innocentCopiesTotal
    innocentStillUncrossed = innocentCopiesEliminated < requiredThreshold
   }

   if (innocentStillUncrossed) {
    new Audio("audios/thunder.mp3").play()
    if (!activatedthemodifier) {loseLife()}
    else {health = Math.max(0, health - 500)}
    document.getElementById("lives").textContent = "Lives: " + lives
    return
   }
  }

   if (killerNames.includes(answer) && killerNamesLeft.includes(answer)) {
    new Audio("audios/correct.mp3").play()
    if (modifiersOn["Timer"] === true) {
     timerRemaining += addedAccuseTime/Math.max(1, Math.sqrt(timerRemaining/15))
     document.getElementById("timer-display").textContent =
      "Timer: " + formatTime(timerRemaining)
    }

    killerNamesLeft = killerNamesLeft.filter((name) => name !== answer)
    if (modifiersOn["Multiple Killers"] === true && killerNames.length > 1) {
     currentKillerPhaseIndex = Math.min(
      currentKillerPhaseIndex + 1,
      innocentPhaseThresholds.length - 1
     )
    }
    for (const suspectCell of document.querySelectorAll("#game-table td")) {
     if (suspectCell.textContent.trim() === answer) {
      suspectCell.dataset.accused = "true"
      suspectCell.dataset.eliminated = "true"
      suspectCell.style.textDecorationLine = "line-through"
      suspectCell.style.textDecorationColor = "purple"
     }
    }

    updateMultipleKillerSign()

    if (killerNamesLeft.length === 0) {
     result.textContent = "YOU WIN!!! All killers have been found"
     endGame("VICTORY!", result.textContent)
    } else {
     result.textContent = "You found a killer: " + answer
    }
   } else if (killerNames.includes(answer) && !killerNamesLeft.includes(answer)) {
    if (!activatedthemodifier) {loseLife()}
    else {health = Math.max(0, health - 500)}
    new Audio("audios/thunder.mp3").play()
    document.getElementById("lives").textContent = "Lives: " + lives
    result.textContent = answer + " has already been accused"
   } else {
    if (!activatedthemodifier) {loseLife()}
    else {health = Math.max(0, health - 500)}
    new Audio("audios/thunder.mp3").play()
    document.getElementById("lives").textContent = "Lives: " + lives
    result.textContent = "The killer isn't " + answer
   }
  })
 })
}

async function startGame() {
 time = 0
 timerLastTimestamp = performance.now()
 gameStarted = true
 memorizationApplied = false
 lives = 3
 health = 100

 activatedthemodifier = Object.keys(modifiersOn).every(
  (name) => modifiersOn[name] === true
 )

 const themodifierOverlay = document.getElementById("themodifier-overlay")

 if (activatedthemodifier) {
  document.getElementById("darkness").classList.add("themodifier-darkness-pulse")
  health = Math.min(100*rows*columns, 500*Math.floor(Math.cbrt(rows*columns)))
  addedCrossedTime = 3
  addedAccuseTime = 7
  invisibleInkChance = 0.5
  themodifierOverlay.hidden = false
  overstimulationtimer = 5000
  shuffletimer = 1500
  chasespeed = 8
  multitaskingbasetimer = 5000
  percentagekiller = 0.4
  maxOverstimulationAds = 6
  adsPerOverstimulationSpawn = 3
  document.getElementById("darkness").style.background =
  'radial-gradient(circle 250px at var(--light-x, 50%) var(--light-y, 50%), transparent 0,rgba(0, 0, 0, 0.5) 150px,rgba(0, 0, 0, 0.9) 200px)'
 } else {
  document.getElementById("darkness").classList.remove("themodifier-darkness-pulse")
  health = 100
  addedCrossedTime = 5
  addedAccuseTime = 10
  invisibleInkChance = 0.3
  themodifierOverlay.hidden = true
  overstimulationtimer = 8000
  shuffletimer = 3000
  chasespeed = 5
  multitaskingbasetimer = 10000
  percentagekiller = 0.25
  maxOverstimulationAds = 3
  adsPerOverstimulationSpawn = 1
  document.getElementById("darkness").style.background =
  'radial-gradient(circle 250px at var(--light-x, 50%) var(--light-y, 50%), transparent 0,rgba(0, 0, 0, 0.5) 200px,rgba(0, 0, 0, 0.82) 240px)'
 }

 // MODIFIER: ONE LIFE
 if (modifiersOn["One Life"] === true) {lives = 1}
 document.getElementById("lives").textContent = "Lives: " + lives
 document.getElementById("health").textContent = "Health: " + health
 document.getElementById("guess-result").textContent = ""
 generateTable()

 // MODIFIER: TIMER
 const timerDisplay = document.getElementById("timer-display")
 timerRemaining = 15
 timerDisplay.textContent = "Timer: " + formatTime(timerRemaining)
 timerDisplay.hidden = !modifiersOn["Timer"]

 // MODIFIER: CHASE
 startKnifeChase()

 // MODIFIER: MULTITASKING
 startMultitasking()

 // MODIFIER: OVERSTIMULATION!
 startOverstimulation()

 // MODIFIER: SHUFFLE!
 startShuffle()

 // MODIFIER: DARK
 if (modifiersOn["Dark"] === true) {document.getElementById("darkness").hidden = false}

 // music
 allAudio[1].currentTime = 0
 allAudio[1].pause()
 let modifierCount = Object.values(modifiersOn).filter(Boolean).length
 let backgroundMusic

 if (modifierCount == 0) {
  backgroundMusic = allAudio[0]
 } else if (modifierCount > 0 && modifierCount <= 3) {
  backgroundMusic = allAudio[2]
 } else if (modifierCount >= 4 && modifierCount <= 6) {
  backgroundMusic = allAudio[3]
 } else if (modifierCount >= 7 && modifierCount <= 9) {
  backgroundMusic = allAudio[4]
 } else if (modifierCount >= 10 && modifierCount <= 12) {
  backgroundMusic = allAudio[5]
 } else if (modifierCount === 13) {
  backgroundMusic = allAudio[6]
 }


 if (backgroundMusic.paused) {
  try {
   await backgroundMusic.play()
  } catch {
  }
 } else {
  backgroundMusic.pause()
 }

 // adds controls: dragging the rules paper
 const box = document.getElementById("rules-div")
 let isDragging = false
 let offsetX = 0
 let offsetY = 0

 box.addEventListener("pointerdown", (event) => {
  isDragging = true

  const boxPosition = box.getBoundingClientRect()
  offsetX = event.clientX - boxPosition.left
  offsetY = event.clientY - boxPosition.top

  box.setPointerCapture(event.pointerId)
 });

 box.addEventListener("pointermove", (event) => {
  if (!isDragging) { return }

  box.style.left = `${event.clientX - offsetX}px`
  box.style.top = `${event.clientY - offsetY}px`
 });

 box.addEventListener("pointerup", () => {
  isDragging = false
 });

 box.addEventListener("pointercancel", () => {
  isDragging = false
 });

 // adds controls: scrolling table
 document.addEventListener("keydown", (event) => {
  if (event.target.matches("input, textarea, select, [contenteditable='true']")) {
   return
  }

  const game = document.getElementById("game")
  const table = document.querySelector(".table-scroll")
  const key = event.key.toLowerCase()

  if (!["w", "a", "s", "d"].includes(key)) return

  event.preventDefault()

  if (key === "w") game.scrollBy({ top: -game.clientHeight * 0.8, behavior: "smooth" })
  if (key === "s") game.scrollBy({ top: game.clientHeight * 0.8, behavior: "smooth" })
  if (key === "a") table.scrollBy({ left: -table.clientWidth * 0.8, behavior: "smooth" })
  if (key === "d") table.scrollBy({ left: table.clientWidth * 0.8, behavior: "smooth" })
 });
}

function endGame(outcome, reason) {
 document.getElementById("darkness").classList.remove("themodifier-darkness-pulse")
 gameStarted = false
 if (chaseFrame !== null) {
  cancelAnimationFrame(chaseFrame)
  chaseFrame = null
 }
 stopShuffle()
 stopOverstimulation()
 stopMultitasking()
 document.getElementById("chaseknife").hidden = true
 document.getElementById("themodifier-overlay").hidden = true
 document.getElementById("game").hidden = true
 document.getElementById("stats").hidden = true
 document.getElementById("rules").replaceChildren()
 document.getElementById("game-table").replaceChildren()
 allAudio.forEach((audio) => {
  audio.currentTime = 0
  audio.pause() 
 })
 let activeModifiers = Object.keys(modifiersOn)
  .filter((key) => modifiersOn[key] === true)

let modifiersused = activeModifiers.length > 0
  ? activeModifiers.join(", ")
  : "None"

 document.getElementById("gameresultsrows").textContent = "Rows: " + rows
 document.getElementById("gameresultscolumns").textContent = "Columns: " + columns
 document.getElementById("gameresultsmodifiers").textContent = "Modifiers Used: " + modifiersused
 document.getElementById("gameresultsoutcome").textContent = outcome
 document.getElementById("gameresultsreason").textContent = reason
 document.getElementById("gameresultstime").textContent = "Time: " + formatTime(time)
 document.getElementById("gameresultslives").textContent = "Lives Remaining: " + lives
 document.getElementById("gameresultshealth").textContent = "Health Remaining: " + health
 allAudio[1].currentTime = 0
 allAudio[1].play()

 document.getElementById("darkness").hidden = true
 document.getElementById("timer-display").hidden = true
 document.getElementById("multiple-killer-sign").hidden = true
 blacklightOn = false
 document.getElementById("blacklight").hidden = true
}

// for modifier 2. the flashlight follows the cursor around
document.addEventListener("pointermove", (event) => {
  chaseTargetX = event.clientX
  chaseTargetY = event.clientY

  const darkness = document.getElementById("darkness")

  darkness.style.setProperty("--light-x", `${event.clientX}px`)
  darkness.style.setProperty("--light-y", `${event.clientY}px`)
})

// MODIFIER FUNCTIONS

// SHUFFLE! FUNCTIONS
function stopShuffle() {
 if (shuffleTimeout !== null) {
  clearTimeout(shuffleTimeout)
  shuffleTimeout = null
 }
 shuffleNextTimestamp = null

 for (const cell of shuffleCells) {
  cell.style.outline = ""
  cell.style.boxShadow = ""
 }
 shuffleCells = []
}

function scheduleShufflePair() {
 if (!gameStarted || !modifiersOn["Shuffle!"]) return

 if (shuffleNextTimestamp === null) {
  shuffleNextTimestamp = performance.now() + shuffletimer
 }

 const cells = [...document.querySelectorAll("#game-table td")]
 if (cells.length < 2) return

 const firstIndex = Math.floor(Math.random() * cells.length)
 let secondIndex = Math.floor(Math.random() * cells.length)

 while (secondIndex === firstIndex) {
  secondIndex = Math.floor(Math.random() * cells.length)
 }

 shuffleCells = [cells[firstIndex], cells[secondIndex]]

 for (const cell of shuffleCells) {
  cell.style.outline = "4px solid rgb(255, 0, 0)"
  cell.style.boxShadow = "0 0 0 4px rgb(255, 0, 0)"
 }

 shuffleTimeout = setTimeout(() => {
  const [firstCell, secondCell] = shuffleCells

  if (!gameStarted || !firstCell || !secondCell) {
   shuffleTimeout = null
   return
  }

  const firstName = firstCell.textContent
  const firstIsKiller = firstCell.dataset.killer
  const firstEliminated = firstCell.dataset.eliminated
  const firstAccused = firstCell.dataset.accused
  firstCell.textContent = secondCell.textContent
  firstCell.dataset.killer = secondCell.dataset.killer
  firstCell.dataset.eliminated = secondCell.dataset.eliminated
  firstCell.dataset.accused = secondCell.dataset.accused
  firstCell.style.textDecorationLine = secondCell.dataset.eliminated === "true"
   ? "line-through"
   : "none"
  firstCell.style.textDecorationColor = "red"

  secondCell.textContent = firstName
  secondCell.dataset.killer = firstIsKiller
  secondCell.dataset.eliminated = firstEliminated
  secondCell.dataset.accused = firstAccused
  secondCell.style.textDecorationLine = firstEliminated === "true"
   ? "line-through"
   : "none"
  secondCell.style.textDecorationColor = "red"

  for (const cell of shuffleCells) {
   if (cell.dataset.invisible === "true") {
    cell.style.color = "transparent"
   } else {
    cell.style.color = cell.dataset.eliminated === "true"
     ? "rgba(0, 0, 0, 0.5)"
     : "rgba(0, 0, 0, 1)"
   }
  }

  for (const cell of shuffleCells) {
   cell.style.outline = ""
   cell.style.boxShadow = ""
  }

  refreshAccurateEliminationProgress()
  updateMultipleKillerSign()
  refreshInvisibleCells()
  if (blacklightOn) {
   highlightInvisibleCells()
  }

  shuffleCells = []
  shuffleTimeout = null

  if (shuffleNextTimestamp !== null) {
   shuffleNextTimestamp += shuffletimer
   const now = performance.now()
   while (shuffleNextTimestamp <= now) {
    shuffleNextTimestamp += shuffletimer
   }
  }
  scheduleShufflePair()
 }, Math.max(0, shuffleNextTimestamp === null
  ? shuffletimer
  : shuffleNextTimestamp - performance.now()))
}

function startShuffle() {
 stopShuffle()

 if (modifiersOn["Shuffle!"]) {
  scheduleShufflePair()
 }
}

// INVISIBLE INK FUNCTIONS
const invisibleInkRadius = 100
let invisibleCells = []
let pointerX = 0
let pointerY = 0
let blacklightOn = false
let highlightFrame = null

function refreshInvisibleCells() {
  invisibleCells = [...document.querySelectorAll(
    "#game-table td[data-invisible='true']"
  )].map((cell) => {
    const rect = cell.getBoundingClientRect()

    return {
      cell,
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2
    }
  })
}

function highlightInvisibleCells() {
  highlightFrame = null

  if (!blacklightOn) return

  for (const item of invisibleCells) {
    const distance = Math.hypot(
      pointerX - item.x,
      pointerY - item.y
    )

    if (distance < invisibleInkRadius) {
      item.cell.style.color = "rgb(255, 255, 255)"
      item.cell.style.webkitTextStroke = "1px rgb(169, 46, 245)"
      item.cell.style.textShadow =
        "0 0 12px rgb(169, 46, 245)"
    } else {
      item.cell.style.color = "transparent"
      item.cell.style.webkitTextStroke = ""
      item.cell.style.textShadow = "none"
    }
  }
}

// OVERSTIMULATION! FUNCTIONS
let overstimulationInterval = null
let overstimulationTimeout = null
let overstimulationNextTimestamp = null
let maxOverstimulationAds = 3
let adsPerOverstimulationSpawn = 1
const activeOverstimulationAds = []

function setOverstimulationAdLimit(limit) {
 maxOverstimulationAds = Math.max(1, Math.floor(limit))

 adsPerOverstimulationSpawn = Math.min(
  adsPerOverstimulationSpawn,
  maxOverstimulationAds
 )

 while (activeOverstimulationAds.length > maxOverstimulationAds) {
  removeOverstimulationAd(activeOverstimulationAds.length - 1)
 }
}

function setOverstimulationAdsPerSpawn(count) {
 adsPerOverstimulationSpawn = Math.min(
  Math.max(1, Math.floor(count)),
  maxOverstimulationAds
 )
}

function removeOverstimulationAd(index) {
 const ad = activeOverstimulationAds[index]
 if (!ad) return

 ad.element.remove()
 ad.audio.pause()
 ad.audio.currentTime = 0
 activeOverstimulationAds.splice(index, 1)
}

function addOverstimulationAd() {
 if (!gameStarted || !modifiersOn["Overstimulation!"]) return
 if (activeOverstimulationAds.length >= maxOverstimulationAds) return

 const adElement = document.createElement("img")
 adElement.src = "images/ad.png"
 adElement.alt = "Random advertisement"
 adElement.className = "overstimulation-ad"

 const left = Math.random() * Math.max(0, window.innerWidth - 850)
 const top = Math.random() * Math.max(0, window.innerHeight - 650)
 const rotation = Math.floor(Math.random() * 21) - 10
 adElement.style.left = `${left}px`
 adElement.style.top = `${top}px`
 adElement.style.transform = `rotate(${rotation}deg)`

 const sourceAudio = overstimulationaudios[
  Math.floor(Math.random() * overstimulationaudios.length)
 ]
 const audio = new Audio(sourceAudio.src)
 audio.loop = true
 audio.currentTime = 0
 audio.play().catch(() => {})

 activeOverstimulationAds.push({ element: adElement, audio })
 document.getElementById("overstimulation-ads").append(adElement)
}

function spawnOverstimulationAds() {
 const availableSlots =
  maxOverstimulationAds - activeOverstimulationAds.length
 const adsToAdd = Math.min(
  adsPerOverstimulationSpawn,
  availableSlots
 )

 for (let count = 0; count < adsToAdd; count++) {
  addOverstimulationAd()
 }
}

function scheduleOverstimulationAds() {
 if (!gameStarted || !modifiersOn["Overstimulation!"]) return

 if (overstimulationNextTimestamp === null) {
  overstimulationNextTimestamp = performance.now() + overstimulationtimer
 }

 overstimulationTimeout = setTimeout(() => {
  overstimulationTimeout = null
  spawnOverstimulationAds()

  if (overstimulationNextTimestamp !== null) {
   overstimulationNextTimestamp += overstimulationtimer
   const now = performance.now()
   while (overstimulationNextTimestamp <= now) {
    overstimulationNextTimestamp += overstimulationtimer
   }
  }
  scheduleOverstimulationAds()
 }, Math.max(0, overstimulationNextTimestamp - performance.now()))
}

function startOverstimulation() {
 stopOverstimulation()
 if (!modifiersOn["Overstimulation!"]) return

 spawnOverstimulationAds()
 scheduleOverstimulationAds()
}

function stopOverstimulation() {
 if (overstimulationTimeout !== null) {
  clearTimeout(overstimulationTimeout)
  overstimulationTimeout = null
 }
 overstimulationInterval = null
 overstimulationNextTimestamp = null

 while (activeOverstimulationAds.length > 0) {
  removeOverstimulationAd(0)
 }
}


// ACCURATE ELIMINATION + MULTIPLE KILLERS SIGN 
function refreshAccurateEliminationProgress() {
 innocentCopiesEliminated = [...document.querySelectorAll("#game-table td")]
  .filter((cell) =>
   cell.dataset.killer !== "true" &&
   cell.dataset.eliminated === "true"
  ).length
 innocentSuspectCopiesRemaining = innocentCopiesTotal - innocentCopiesEliminated

 innocentNamesRemaining = new Set()
 for (const cell of document.querySelectorAll("#game-table td")) {
  if (cell.dataset.killer !== "true" && cell.dataset.eliminated !== "true") {
   innocentNamesRemaining.add(cell.textContent.trim())
  }
 }
 console.log(innocentNamesRemaining)
 updateMultipleKillerSign()
}

function updateMultipleKillerSign() {
 const sign = document.getElementById("multiple-killer-sign")
 if (!gameStarted || (!modifiersOn["Multiple Killers"] === true && modifiersOn["Accurate Elimination"] !== true)) {
  sign.hidden = true
  return
 }

 let innocentRemainingText = "N/A"
 if (modifiersOn["Accurate Elimination"] === true) {
  if (modifiersOn["Multiple Killers"] === true && killerNames.length > 1) {
   const thresholdIndex = Math.min(
    currentKillerPhaseIndex,
    innocentPhaseThresholds.length - 1
   )
   const threshold = innocentPhaseThresholds[thresholdIndex] || innocentCopiesTotal
   const previousThreshold = thresholdIndex > 0
    ? innocentPhaseThresholds[thresholdIndex - 1]
    : 0

   innocentRemainingText = innocentCopiesEliminated + "/" + threshold
  } else {
   innocentRemainingText = innocentSuspectCopiesRemaining
  }
 } else {
  innocentRemainingText = innocentSuspectCopiesRemaining
 }

 const killersLeftText = modifiersOn["Multiple Killers"] === true
  ? killerNamesLeft.length
  : 1

 sign.hidden = false
 sign.textContent = "Killers left: " + killersLeftText +
  " | Required eliminations: " + innocentRemainingText
}

// CHASE FUNCTIONS
function startKnifeChase() {
  const knife = document.getElementById("chaseknife")
  if (!modifiersOn["Chase"]) {
    knife.hidden = true
    return
  }

  knife.hidden = false
  chaseX = chaseTargetX < window.innerWidth / 2
    ? window.innerWidth - 40
    : 40
  chaseY = chaseTargetY < window.innerHeight / 2
    ? window.innerHeight - 40
    : 40
  chaseLastFrameTime = 0
  chaseLastDamageTime = 0
  chaseFrame = requestAnimationFrame(updateKnifeChase)
}

function updateKnifeChase(timestamp) {
  chaseFrame = null
  if (!gameStarted || !modifiersOn["Chase"]) {
    document.getElementById("chaseknife").hidden = true
    return
  }

  const elapsed = chaseLastFrameTime
    ? Math.min(timestamp - chaseLastFrameTime, 50)
    : 16.67
  chaseLastFrameTime = timestamp

  const deltaX = chaseTargetX - chaseX
  const deltaY = chaseTargetY - chaseY
  const distance = Math.hypot(deltaX, deltaY)
  const movement = Math.min(distance, chasespeed * elapsed / 16.67)

  if (distance > 0) {
    chaseX += deltaX / distance * movement
    chaseY += deltaY / distance * movement
  }

  const knife = document.getElementById("chaseknife")
  knife.style.left = `${chaseX}px`
  knife.style.top = `${chaseY}px`

  if (Math.hypot(chaseTargetX - chaseX, chaseTargetY - chaseY) < 34 &&
      timestamp - chaseLastDamageTime >= 250) {
    if (!activatedthemodifier) {health = Math.max(0, health - 20)}
    else {health = Math.max(0, health - 100)}
    document.getElementById("health").textContent = "Health: " + health
    chaseLastDamageTime = timestamp
  }

  chaseFrame = requestAnimationFrame(updateKnifeChase)
}

// MULTITASKING FUNCTIONS
function stopMultitasking() {
 if (multitaskingSpawnTimeout !== null) {
  clearTimeout(multitaskingSpawnTimeout)
  multitaskingSpawnTimeout = null
 }

 if (multitaskingDeadlineInterval !== null) {
  clearInterval(multitaskingDeadlineInterval)
  multitaskingDeadlineInterval = null
 }
 multitaskingDeadlineTimestamp = null

 document.getElementById("math-challenge").hidden = true
 document.getElementById("directions-challenge").hidden = true
 activeMultitaskingChallenge = null
 directionSequence = []
 directionIndex = 0
}

function scheduleMultitaskingChallenge() {
 if (!gameStarted || modifiersOn["Multitasking"] !== true) return

 let delay = multitaskingbasetimer + Math.floor(Math.random() * 5000)
 if (activatedthemodifier) {delay = 0}
 multitaskingSpawnTimeout = setTimeout(() => {
  multitaskingSpawnTimeout = null

  if (activeMultitaskingChallenge === null) {
   if (Math.random() < 0.5) {
    startMathChallenge()
   } else {
    startDirectionsChallenge()
   }
  }
 }, delay)
}

function startMultitasking() {
 stopMultitasking()
 if (modifiersOn["Multitasking"] === true) {
  scheduleMultitaskingChallenge()
 }
}

function startChallengeDeadline() {
 multitaskingDeadlineTimestamp = performance.now() + 10000

 if (multitaskingDeadlineInterval !== null) {
  clearInterval(multitaskingDeadlineInterval)
 }

 multitaskingDeadlineInterval = setInterval(() => {
  if (activeMultitaskingChallenge === null) {
   clearInterval(multitaskingDeadlineInterval)
   multitaskingDeadlineInterval = null
   multitaskingDeadlineTimestamp = null
   return
  }

  const remaining = Math.max(
   0,
   (multitaskingDeadlineTimestamp - performance.now()) / 1000
  )
  const timeElement = document.getElementById(
   activeMultitaskingChallenge + "-time"
  )
  if (timeElement) {
   timeElement.textContent = "Time: " + remaining.toFixed(1)
  }

  if (remaining <= 0) {
   clearInterval(multitaskingDeadlineInterval)
   multitaskingDeadlineInterval = null
   if (!activatedthemodifier) {loseLife()}
   else {health = Math.max(0, health - 500)}
   new Audio("audios/thunder.mp3").play()
   document.getElementById("lives").textContent = "Lives: " + lives

   if (lives <= 0) {
    lives = 0
    endGame("GAME OVER", "You failed a multitasking challenge.")
    return
   }

   closeMultitaskingChallenge()
  }
 }, 100)
}

function closeMultitaskingChallenge() {
 if (multitaskingDeadlineInterval !== null) {
  clearInterval(multitaskingDeadlineInterval)
  multitaskingDeadlineInterval = null
 }
 multitaskingDeadlineTimestamp = null

 document.getElementById("math-challenge").hidden = true
 document.getElementById("directions-challenge").hidden = true
 activeMultitaskingChallenge = null
 directionSequence = []
 directionIndex = 0
 scheduleMultitaskingChallenge()
}

function completeMultitaskingChallenge() {
 closeMultitaskingChallenge()
}

function startMathChallenge() {
 activeMultitaskingChallenge = "math"

 const firstNumber = 1 + Math.floor(Math.random() * 10)
 const secondNumber = 1 + Math.floor(Math.random() * 10)
 const correctAnswer = firstNumber * secondNumber
 const wrongAnswers = new Set()

 while (wrongAnswers.size < 2) {
  const wrongAnswer = 1 + Math.floor(Math.random() * 100)
  if (wrongAnswer !== correctAnswer) {
   wrongAnswers.add(wrongAnswer)
  }
 }

 const options = shuffleArray([
  correctAnswer,
  ...wrongAnswers
 ])

 document.getElementById("math-question").textContent =
  firstNumber + " x " + secondNumber

 const optionButtons = document.querySelectorAll(".math-option")
 optionButtons.forEach((button, index) => {
  button.textContent = options[index]
  button.dataset.answer = String(options[index])
 })

 document.getElementById("math-time").textContent = "Time: 10.0"
 document.getElementById("math-challenge").hidden = false
 startChallengeDeadline()
}

function startDirectionsChallenge() {
 activeMultitaskingChallenge = "directions"
 directionSequence = []
 directionIndex = 0

 const directions = ["W", "A", "S", "D"]
 let length = 4
 if (activatedthemodifier) {length = 6}

 for (let count = 0; count < length; count++) {
  directionSequence.push(
   directions[Math.floor(Math.random() * directions.length)]
  )
 }

 document.getElementById("directions-prompt").textContent =
  "Press " + directionSequence.join(" ")
 document.getElementById("directions-progress").textContent = "Progress: 0/" + length
 document.getElementById("directions-time").textContent = "Time: 10.0"
 document.getElementById("directions-challenge").hidden = false
 startChallengeDeadline()
}

for (const button of document.querySelectorAll(".math-option")) {
 button.addEventListener("click", () => {
  if (activeMultitaskingChallenge !== "math") return

  const correctAnswer = document.getElementById("math-question").textContent
  const [firstNumber, secondNumber] = correctAnswer
   .split(" x ").map(Number)

  if (Number(button.dataset.answer) === firstNumber * secondNumber) {
   completeMultitaskingChallenge()
  } else {
   if (!activatedthemodifier) {loseLife()}
   else {health = Math.max(0, health - 500)}
   new Audio("audios/thunder.mp3").play()
   document.getElementById("lives").textContent = "Lives: " + lives
  }
 })
}

// OTHER MODIFIERS DEPENDING ON A TIMER

timerInterval = setInterval(() => {
 const now = performance.now()
 if (!gameStarted) {
  timerLastTimestamp = now
 } else {
  const elapsedSeconds = timerLastTimestamp === null
   ? 0
   : (now - timerLastTimestamp) / 1000
  timerLastTimestamp = now
  time += elapsedSeconds
  document.getElementById("time").textContent = "Time: " + formatTime(time)
  document.getElementById("health").textContent = "Health: " + health

  // MODIFIER: TIMER
  if (modifiersOn["Timer"] === true) {
   timerRemaining -= elapsedSeconds

   if (timerRemaining <= 0) {
    timerRemaining = 15
    if (!activatedthemodifier) {loseLife()}
    else {health = Math.max(0, health - 500)}
    document.getElementById("lives").textContent = "Lives: " + lives
    new Audio("audios/thunder.mp3").play()
   }

   document.getElementById("timer-display").textContent =
    "Timer: " + formatTime(Math.max(0, timerRemaining))
  }

  // LIFE LOSS IF HP < 0
  if (health <= 0) {
   loseLife()
   health = 100
    document.getElementById("lives").textContent = "Lives: " + lives
    document.getElementById("health").textContent = "Health: " + health
    new Audio("audios/thunder.mp3").play()
  }

  // GAME OVER: LIFE LOSS
  if (lives <= 0) {
   lives = 0
   endGame("GAME OVER", "You ran out of lives.")
  }


  // MODIFIER: MEMORIZATION
  if (time >= 10*rules && modifiersOn["Memorization"] === true && !memorizationApplied) {
   memorizationApplied = true
   document.getElementById("rules").replaceChildren()
   const newListItem = document.createElement("li")
   newListItem.textContent = `The rules are now hidden because of the
      "Memorization" modifier. Good luck.`
   document.getElementById("rules").append(newListItem)
  }
 }
}, 7.8125)

// OTHER MODIFIERS AFFECTED BY CONTROLS

document.addEventListener("pointermove", (event) => {
  pointerX = event.clientX
  pointerY = event.clientY

  const blacklight =
    document.getElementById("blacklight")

  blacklight.style.setProperty("--light-x", `${pointerX}px`)
  blacklight.style.setProperty("--light-y", `${pointerY}px`)

  if (blacklightOn && highlightFrame === null) {
    highlightFrame = requestAnimationFrame(
      highlightInvisibleCells
    )
  }
})

window.addEventListener("resize", refreshInvisibleCells)
const game = document.getElementById("game")

game.addEventListener("scroll", () => {
  refreshInvisibleCells()

  if (highlightFrame === null) {
    highlightFrame = requestAnimationFrame(highlightInvisibleCells)
  }
})
document.querySelector(".table-scroll").addEventListener("scroll", () => {
  refreshInvisibleCells()

  if (highlightFrame === null) {
    highlightFrame = requestAnimationFrame(highlightInvisibleCells)
  }
})

document.addEventListener("keydown", (event) => {
  if (event.target.matches("input, textarea, select")) return

  if (event.code === "Space" && gameStarted && modifiersOn["Overstimulation!"]) {
   event.preventDefault()
   if (activeOverstimulationAds.length > 0) {
    removeOverstimulationAd(activeOverstimulationAds.length - 1)
   }
   return
  }

  if (activeMultitaskingChallenge === "directions") {
   const pressedKey = event.key.toUpperCase()

   if (["W", "A", "S", "D"].includes(pressedKey)) {
    event.preventDefault()

    if (pressedKey === directionSequence[directionIndex]) {
     directionIndex++
     document.getElementById("directions-progress").textContent =
      "Progress: " + directionIndex + "/" + directionSequence.length

     if (directionIndex === directionSequence.length) {
      completeMultitaskingChallenge()
     }
    }
    return
   }
  }

  if (activeMultitaskingChallenge === "math" && ["1", "2", "3"].includes(event.key)) {
   event.preventDefault()
   const optionIndex = Number(event.key) - 1
   const button = document.querySelector(
    '.math-option[data-option="' + optionIndex + '"]'
   )
   if (button) button.click()
   return
  }

  if (event.key.toLowerCase() !== "e") return
  if (!gameStarted) return
  if (modifiersOn["Invisible Ink"] !== true) return

  event.preventDefault()

  blacklightOn = !blacklightOn
  const blacklight = document.getElementById("blacklight")
  blacklight.hidden = !blacklightOn

  if (!blacklightOn) {
    for (const item of invisibleCells) {
      item.cell.style.color = "transparent"
      item.cell.style.webkitTextStroke = ""
      item.cell.style.textShadow = "none"
    }
  } else {
    refreshInvisibleCells()
    highlightInvisibleCells()
  }
})