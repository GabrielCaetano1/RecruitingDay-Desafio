function shuffleFacts() {
    const facts = Array.from(document.getElementById('factsList').children);
    for (let i = facts.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        facts[i].parentNode.insertBefore(facts[j], facts[i]);
    }
}

function revealAnswer(id) {
    const answer = document.getElementById('answer' + id);
    if (answer.style.display === 'none') {
        answer.style.display = 'block';
    } else {
        answer.style.display = 'none';
    }
}