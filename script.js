const people = [
{
    name: "Karan Chaudhary",
    mobile: "9058789682",
    address: "Kachora, Achhnera, Agra - 283101",
    photo: "karan.jpeg"
},
{
    name: "Rakhi Chaudhary",
    mobile: "9560958168",
    address: "Delhi",
    photo: "rakhi.jpeg"
},
{
    name: "Nikita chaudhary",
    mobile: "7505383330",
    address: "Nagla Basua, patholi, agra",
    photo: "nikita.jpeg"
},
{
    name: "Vivek chaudhary",
    mobile: "8273724056",
    address: "Kachora, Achhnera, Agra - 283101",
    photo: "vivek.jpeg"
},
{
name: "Jagdish chaudhary",
    mobile: "9410832084",
    address: "Kachora, Achhnera, Agra - 283101",
    photo: "papa.jpeg"
},
{
name: "chaudhary jagdish house",
address: "Kachora, Achhnera, Agra - 283101",
photo: "home.jpeg"
}
];

const container = document.getElementById("peopleContainer");

people.forEach(person => {

    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
        <img src="${person.photo}" alt="${person.name}">
        <div class="info">
            <h2>${person.name}</h2>
            <p><strong>Mobile:</strong> ${person.mobile}</p>
            <p><strong>Address:</strong> ${person.address}</p>
        </div>
    `;

    container.appendChild(card);
});