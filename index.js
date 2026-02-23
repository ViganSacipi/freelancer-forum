/**
 * @typedef Freelancer
 * @property {string} name
 * @property {string} occupation
 * @property {number} rate
 */

// === Constants ===
const NAMES = ["Alice", "Bob", "Carol", "Dave", "Eve"];
const OCCUPATIONS = ["Writer", "Teacher", "Programmer", "Designer", "Engineer"];
const PRICE_RANGE = { min: 20, max: 200 };
const NUM_FREELANCERS = 100;
function getRandomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}
function makeFreelancer() {
    const name = NAMES[Math.floor(Math.random() * NAMES.length)];
    const occupation = OCCUPATIONS[Math.floor(Math.random() * OCCUPATIONS.length)];
    const rate =
        Math.floor(Math.random() * (PRICE_RANGE.max - PRICE_RANGE.min + 1)) +
        PRICE_RANGE.min;

    return {
        name,
        occupation,
        rate
    };
}
let freelancers = [];

for (let i = 0; i < NUM_FREELANCERS; i++) {
    freelancers.push(makeFreelancer());
}
function getAverageRate(freelancers) {
    let total = 0;

    for (const freelancer of freelancers) {
        total += freelancer.rate;
    }

    return total / freelancers.length;
}
let averageRate = getAverageRate(freelancers);
function FreelancerRow(freelancer) {
    const tr = document.createElement("tr");

    tr.innerHTML = `
    <td>${freelancer.name}</td>
    <td>${freelancer.occupation}</td>
    <td>$${freelancer.rate}</td>
  `;

    return tr;
}
function FreelancerRows() {
    const tbody = document.createElement("tbody");

    for (const freelancer of freelancers) {
        tbody.appendChild(FreelancerRow(freelancer));
    }

    return tbody;
}
function AverageRate() {
    const p = document.createElement("p");
    p.textContent = `The average rate is $${averageRate.toFixed(2)}.`;
    return p;
}
function render() {
    const app = document.querySelector("#app");

    app.innerHTML = `
    <h1>Freelancer Forum</h1>
    <table>
      <thead>
        <tr>
          <th>Name</th>
          <th>Occupation</th>
          <th>Rate</th>
        </tr>
      </thead>
    </table>
  `;

    app.querySelector("table").appendChild(FreelancerRows());
    app.appendChild(AverageRate());
}

render();