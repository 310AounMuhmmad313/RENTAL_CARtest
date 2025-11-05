    const cars = [

      {
        name: "Toyota Corolla",
        category: "Economy",
        image: "crola.jfif",
        price: "PKR 7,000/day"
      },
      {
        name: "Honda Civic",
        category: "Standard",
        image: "civix.jfif",
        price: "PKR 9,000/day"
      },
      {
        name: "Suzuki Alto",
        category: "Compact",
        image: "alto.jfif",
        price: "PKR 5,000/day"
      },
      {
        name: "Toyota Fortuner",
        category: "SUV",
        image: "land.jfif",
        price: "PKR 15,000/day"
      },
      {
        name: "Mercedes Benz",
        category: "Luxury",
        image: "mrcds.jfif",
        price: "PKR 25,000/day"
      },
      {
        name: "Hiace Van",
        category: "Family",
        image: "Va.jfif",
        price: "PKR 12,000/day"
      }
    ];
let cardcontainer = document.getElementById('card');
cars.forEach(car =>{
    let cardui =  `
 <div class="bg-white shadow-lg rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300">
      <img src="${car.image}" alt="${car.name}" class="w-full h-48 object-cover">
      <div class="p-5">
        <h2 class="text-xl font-bold text-gray-800">${car.name}</h2>
        <p class="text-sm text-gray-500 mb-2">${car.category}</p>
        <p class="text-orange-500 font-semibold">${car.price}</p>
        <button class="mt-4 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md">Book Now</button>
      </div>
    </div>
     
      `;
      console.log(cardui);
      cardcontainer.innerHTML += cardui;
})
function btn(){
    let cardcontainer = document.getElementById('card');
cars.forEach(car =>{
    let cardui =  `
 <div class="bg-white shadow-lg rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300">
      <img src="${car.image}" alt="${car.name}" class="w-full h-48 object-cover">
      <div class="p-5">
        <h2 class="text-xl font-bold text-gray-800">${car.name}</h2>
        <p class="text-sm text-gray-500 mb-2">${car.category}</p>
        <p class="text-orange-500 font-semibold">${car.price}</p>
        <button class="mt-4 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md">Book Now</button>
      </div>
    </div>
     
      `;
      
    
      console.log(cardui);
      document.write(cardui);
})
}