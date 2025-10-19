const facts = [
    "A group of flamingos is called a flamboyance.",
    "The unicorn is the national animal of Scotland.",
    "Honey never spoils.",
    "A day on Venus is longer than a year on Venus.",
    "A shrimp's heart is in its head.",
    "It is impossible for most people to lick their own elbow.",
    "A crocodile cannot stick its tongue out.",
    "The Eiffel Tower can be 15 cm taller during the summer.",
    "A bolt of lightning is six times hotter than the sun.",
    "Like fingerprints, everyone's tongue print is different."
];

const factText = document.getElementById('fact-text');
const newFactButton = document.getElementById('new-fact-button');

newFactButton.addEventListener('click', () => {
    const randomIndex = Math.floor(Math.random() * facts.length);
    factText.textContent = facts[randomIndex];
});
