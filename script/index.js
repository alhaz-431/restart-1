
let cart = [];

// 🔹 load all products
const loadLessions = () => {
  fetch('https://fakestoreapi.com/products')
    .then(res => res.json())
    .then(json => displayLesson(json));
};

// 🔹 load single product
const loadLevelWord = (id) => {

  const url = `https://fakestoreapi.com/products/${id}`;

  fetch(url)
    .then(res => res.json())
    .then((data) => displayLevelWord([data])); // object → array
};

// 🔹 show modal with details
const displayLevelWord = (words) => {

  const wordContainer = document.getElementById("word-container");
  wordContainer.innerHTML = "";

  words.forEach((word) => {

    const card = document.createElement("div");

    card.innerHTML = `
      <div class="card bg-base-100 shadow-sm">
        <figure>
          <img src="${word.image}" class="h-60 object-contain p-4 mx-auto"/>
        </figure>

        <div class="card-body">

          <div class="flex gap-2">
            <div class="badge badge-outline">${word.category}</div>
            <div class="badge badge-outline">
              Rating: ${word.rating.rate}
            </div>
          </div>

          <h2 class="card-title">
            ${word.title}
            <div class="badge badge-secondary">$${word.price}</div>
          </h2>

          <p>${word.description}</p>

          <div class="card-actions justify-end mt-4">
            <button 
              onclick="addToCart(${word.id})"
              class="btn btn-sm btn-primary">
              Add to Cart
            </button>
          </div>

        </div>
      </div>
    `;

    wordContainer.append(card);
  });

  document.getElementById("details_modal").showModal();
};

// 🔹 display all products
const displayLesson = (lessons) => {

  const levelContainer = document.getElementById('level-container');
  levelContainer.innerHTML = '';

  lessons.forEach(lesson => {

    const btnDiv = document.createElement('div');

    btnDiv.innerHTML = `
      <div class="card bg-base-100 w-96 shadow-sm">

        <figure>
          <img src="${lesson.image}" class="h-48 object-contain p-4"/>
        </figure>

        <div class="card-body">

          <div class="flex gap-2">
            <div class="badge badge-outline">${lesson.category}</div>
            <div class="badge badge-outline">
              Rating: ${lesson.rating.rate}
            </div>
          </div>

          <h2 class="card-title">
            ${lesson.title.slice(0, 20)}
            <div class="badge badge-secondary">$${lesson.price}</div>
          </h2>

          <p>${lesson.description.slice(0, 80)}...</p>

          <div class="card-actions justify-between items-center mt-3">

            <div class="flex gap-2">

              <button 
                onclick="loadLevelWord(${lesson.id})"
                class="btn btn-xs btn-outline btn-primary">
                Details
              </button>

              <button 
                onclick="addToCart(${lesson.id})"
                class="btn btn-xs btn-primary">
                Add
              </button>

            </div>

          </div>

        </div>
      </div>
    `;

    levelContainer.appendChild(btnDiv);
  });
};

// 🔹 add to cart
const addToCart = (id) => {
  cart.push(id);
  updateCartCount();
};

// 🔹 cart counter update
const updateCartCount = () => {
  document.getElementById("cart-count").innerText = cart.length;
};

// 🔹 init
loadLessions();


// const loadLessions = () => {
//   fetch('https://fakestoreapi.com/products')
//     .then(res => res.json())
//     .then(json => displayLesson(json));
// };
// // details
// const loadLevelWord = (id) => {
// // console.log(id);
// const url = `https://fakestoreapi.com/products/${id}`;
// console.log(url);

//   fetch(url)
//     .then(res => res.json())
//     .then((data) =>displayLevelWord(data.data));
//     // .then((data) =>displayLevelWord(data));
// }

// const displayLevelWord= (words) => {
// // console.log(words)
// const wordContainer = document.getElementById("word-container");
// wordContainer.innerHTML = "";

// words.forEach((word) => {
//   console.log(word)
//   const card = document.createElement("div");
//   card.innerHTML=`
//     <div class="card bg-base-100 w-96 shadow-sm">
//         <figure>
//           <img src="${word.image}" alt="${word.title}" class="h-48 object-contain p-4"/>
//         </figure>
        
         

//         <div class="card-body">

//          <div>
//               <div class="badge badge-outline">${word.category}</div>
//               <div class="badge badge-outline">
//                 Rating: ${word.rating.rate}
//               </div>
//             </div>
//           <h2 class="card-title">
            
//             ${word.title.slice(0, 20)}
//             <div class="badge badge-secondary">$${word.price}</div>
//           </h2>
      


//           <p>${word.description.slice(0, 80)}...</p>

//           <div class="card-actions justify-between items-center mt-3">

          

//             <div class="flex gap-2">
             
//             </div>

//           </div>
//         </div>
//       </div>`;

// wordContainer.append(card)

// });

// };

// // end
// const displayLesson = (lessons) => {
//   const levelContainer = document.getElementById('level-container');
//   levelContainer.innerHTML = '';

//   lessons.forEach(lesson => {
// //  for(let lesson of lessons ){
//     const btnDiv = document.createElement('div');

//     btnDiv.innerHTML = `
//       <div class="card bg-base-100 w-96 shadow-sm">
//         <figure>
//           <img src="${lesson.image}" alt="${lesson.title}" class="h-48 object-contain p-4"/>
//         </figure>
        
         

//         <div class="card-body">

//          <div>
//               <div class="badge badge-outline">${lesson.category}</div>
//               <div class="badge badge-outline">
//                 Rating: ${lesson.rating.rate}
//               </div>
//             </div>
//           <h2 class="card-title">
            
//             ${lesson.title.slice(0, 20)}
//             <div class="badge badge-secondary">$${lesson.price}</div>
//           </h2>
      


//           <p>${lesson.description.slice(0, 80)}...</p>

//           <div class="card-actions justify-between items-center mt-3">

          

//             <div class="flex gap-2">
//               <button 
              
//                 onclick="loadLevelWord(${lesson.id})"
//                 class="btn btn-xs btn-outline btn-primary">
//                 Details
//               </button>

//               <button 
//                 onclick="addToCart(${lesson.id})"
//                 class="btn btn-xs btn-primary">
//                 Add
//               </button>
//             </div>

//           </div>
//         </div>
//       </div>
//     `;

//     levelContainer.appendChild(btnDiv);
//   });
// };



// // details


// loadLessions();


// // last1
// const loadLessions = () => {
//   fetch('https://fakestoreapi.com/products')
//     .then(res => res.json())
//     .then(json => displayLesson(json));
// };
// // details
// const loadLevelWord = (id) => {
// // console.log(id);
// const url = `https://fakestoreapi.com/products/${id}`;
// console.log(url);

//   fetch(url)
//     .then(res => res.json())
//     // .then(data =>displayLevelWord(data.data));
//     .then(data =>displayLevelWord(data));
// }

// const displayLevelWord= (words) => {
// // console.log(words)
// const wordContainer = document.getElementById("word-container");
// wordContainer.innerHTML = "";

// words.forEach(word => {
//   console.log(word)
//   const card = document.createElement("div");
//   card.innerHTML=`
//     <div class="card bg-base-100 w-96 shadow-sm">
//         <figure>
//           <img src="${lesson.image}" alt="${lesson.title}" class="h-48 object-contain p-4"/>
//         </figure>
        
         

//         <div class="card-body">

//          <div>
//               <div class="badge badge-outline">${lesson.category}</div>
//               <div class="badge badge-outline">
//                 Rating: ${lesson.rating.rate}
//               </div>
//             </div>
//           <h2 class="card-title">
            
//             ${lesson.title.slice(0, 20)}
//             <div class="badge badge-secondary">$${lesson.price}</div>
//           </h2>
      


//           <p>${lesson.description.slice(0, 80)}...</p>

//           <div class="card-actions justify-between items-center mt-3">

          

//             <div class="flex gap-2">
//               <button 
              
//                 onclick="loadLevelWord(${lesson.id})"
//                 class="btn btn-xs btn-outline btn-primary">
//                 Details
//               </button>

//               <button 
//                 onclick="addToCart(${lesson.id})"
//                 class="btn btn-xs btn-primary">
//                 Add
//               </button>
//             </div>

//           </div>
//         </div>
//       </div>`;

// wordContainer.append(card)

// });

// };

// // end
// const displayLesson = (lessons) => {
//   const levelContainer = document.getElementById('level-container');
//   levelContainer.innerHTML = '';

//   lessons.forEach(lesson => {
//     const btnDiv = document.createElement('div');

//     btnDiv.innerHTML = `
//       <div class="card bg-base-100 w-96 shadow-sm">
//         <figure>
//           <img src="${lesson.image}" alt="${lesson.title}" class="h-48 object-contain p-4"/>
//         </figure>
        
         

//         <div class="card-body">

//          <div>
//               <div class="badge badge-outline">${lesson.category}</div>
//               <div class="badge badge-outline">
//                 Rating: ${lesson.rating.rate}
//               </div>
//             </div>
//           <h2 class="card-title">
            
//             ${lesson.title.slice(0, 20)}
//             <div class="badge badge-secondary">$${lesson.price}</div>
//           </h2>
      


//           <p>${lesson.description.slice(0, 80)}...</p>

//           <div class="card-actions justify-between items-center mt-3">

          

//             <div class="flex gap-2">
//               <button 
              
//                 onclick="loadLevelWord(${lesson.id})"
//                 class="btn btn-xs btn-outline btn-primary">
//                 Details
//               </button>

//               <button 
//                 onclick="addToCart(${lesson.id})"
//                 class="btn btn-xs btn-primary">
//                 Add
//               </button>
//             </div>

//           </div>
//         </div>
//       </div>
//     `;

//     levelContainer.appendChild(btnDiv);
//   });
// };



// // details


// loadLessions();





// thik last

// const loadLessions = () => {
//   fetch('https://fakestoreapi.com/products')
//     .then(res => res.json())
//     .then(json => displayLesson(json));
// };

// const displayLesson = (lessons) => {
//   const levelContainer = document.getElementById('level-container');
//   levelContainer.innerHTML = '';

//   lessons.forEach(lesson => {
//     const btnDiv = document.createElement('div');

//     btnDiv.innerHTML = `
//       <div class="card bg-base-100 w-96 shadow-sm">
//         <figure>
//           <img src="${lesson.image}" alt="${lesson.title}" class="h-48 object-contain p-4"/>
//         </figure>
        
         

//         <div class="card-body">

//          <div>
//               <div class="badge badge-outline">${lesson.category}</div>
//               <div class="badge badge-outline">
//                 Rating: ${lesson.rating.rate}
//               </div>
//             </div>
//           <h2 class="card-title">
            
//             ${lesson.title.slice(0, 20)}
//             <div class="badge badge-secondary">$${lesson.price}</div>
//           </h2>
      


//           <p>${lesson.description.slice(0, 80)}...</p>

//           <div class="card-actions justify-between items-center mt-3">

          

//             <div class="flex gap-2">
//               <button 
//                 onclick="showDetails(${lesson.id})"
//                 class="btn btn-xs btn-outline btn-primary">
//                 Details
//               </button>

//               <button 
//                 onclick="addToCart(${lesson.id})"
//                 class="btn btn-xs btn-primary">
//                 Add
//               </button>
//             </div>

//           </div>
//         </div>
//       </div>
//     `;

//     levelContainer.appendChild(btnDiv);
//   });
// };



// // details


// loadLessions();




// 4 ekhane 4 ti ace
// const loadLessions = () => {
//   fetch('https://fakestoreapi.com/products')
//     .then(res => res.json())
//     .then(json => displayLesson(json));
// };

// const displayLesson = (lessons) => {
//   const levelContainer = document.getElementById('level-container');
//   levelContainer.innerHTML = '';

//   lessons.forEach(lesson => {
//     const btnDiv = document.createElement('div');

//     btnDiv.innerHTML = `
//       <div class="card bg-base-100 w-96 shadow-sm">
//         <figure>
//           <img src="${lesson.image}" alt="${lesson.title}" class="h-48 object-contain p-4"/>
//         </figure>
        
         

//         <div class="card-body">

//          <div>
//               <div class="badge badge-outline">${lesson.category}</div>
//               <div class="badge badge-outline">
//                 Rating: ${lesson.rating.rate}
//               </div>
//             </div>
//           <h2 class="card-title">
            
//             ${lesson.title.slice(0, 20)}
//             <div class="badge badge-secondary">$${lesson.price}</div>
//           </h2>
      


//           <p>${lesson.description.slice(0, 80)}...</p>

//           <div class="card-actions justify-between items-center mt-3">

          

//             <div class="flex gap-2">
//               <button 
//                 onclick="showDetails(${lesson.id})"
//                 class="btn btn-xs btn-outline btn-primary">
//                 Details
//               </button>

//               <button 
//                 onclick="addToCart(${lesson.id})"
//                 class="btn btn-xs btn-primary">
//                 Add
//               </button>
//             </div>

//           </div>
//         </div>
//       </div>
//     `;

//     levelContainer.appendChild(btnDiv);
//   });
// };

// loadLessions();


// 3

// const loadLessions = () => {
//   fetch('https://fakestoreapi.com/products')
//     .then(res => res.json())
//     .then(json => displayLesson(json)); // এখানে json.data না
// };

// const displayLesson = (lessons) => {
//   const levelContainer = document.getElementById('level-container');
//   levelContainer.innerHTML = '';

//   lessons.forEach(lesson => {
//     const btnDiv = document.createElement('div');

//     btnDiv.innerHTML = `
//       <div class="card bg-base-100 w-96 shadow-sm">
//         <figure>
//           <img src="${lesson.image}" alt="${lesson.title}" />
//         </figure>
//         <div class="card-body">
//           <h2 class="card-title">
//             ${lesson.title.slice(0, 20)}
//             <div class="badge badge-secondary">$${lesson.price}</div>

      
//           </h2>
//           <p>${lesson.description.slice(0, 80)}...</p>
//           <div class="card-actions justify-end">
//             <div class="badge badge-outline">${lesson.category}</div>
//             <div class="badge badge-outline">Rating: ${lesson.rating.rate}</div>
//           </div>
//         </div>
//       </div>
//     `;

//     levelContainer.appendChild(btnDiv);
//   });
// };

// loadLessions();




// 2

// const loadLessions = () => {
//   fetch('https://fakestoreapi.com/products')
//     .then(res => res.json())
//     .then(json => displayLesson(json)); 
// };

// const displayLesson = (lessons) => {
//   const levelContainer = document.getElementById('level-container');
//   levelContainer.innerHTML = '';

//   lessons.forEach(lesson => {
//     const btnDiv = document.createElement('div');

//     btnDiv.innerHTML = `
//       <div class="card bg-base-100 w-96 shadow-sm">
//         <figure>
//           <img src="${lesson.image}" alt="${lesson.title}" />
//         </figure>
//         <div class="card-body">
//           <h2 class="card-title">
//             ${lesson.title.slice(0, 20)}
//             <div class="badge badge-secondary">$${lesson.price}</div>
//           </h2>
//           <p>${lesson.description.slice(0, 80)}...</p>
//           <div class="card-actions justify-end">
//             <div class="badge badge-outline">${lesson.category}</div>
//             <div class="badge badge-outline">Rating: ${lesson.rating.rate}</div>
//           </div>
//         </div>
//       </div>
//     `;

//     levelContainer.appendChild(btnDiv);
//   });
// };

// loadLessions();





// 1

// const loadLessions = () =>{
//     fetch('https://fakestoreapi.com/products')
//     // fetch('https://openapi.programming-hero.com/levels/all')
//     .then(res=> res.json())
//     .then((json) => displayLesson(json.data));
// };

// const displayLesson=(lessons)=>{
//     // console.log(lessons)
//     const levelContainer = document.getElementById('level-container');
//     levelContainer.innerHTML = '';

//     for(let lesson of lessons ){
      
//        const btnDiv = document.createElement('div')
//        btnDiv.innerHTML =

// //        `
// // <button>Lesson</button>
       
// //        `


//        `<div class="card bg-base-100 w-96 shadow-sm">
//   <figure>
//     <img
//       src="https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp"
//       alt="Shoes" />
//   </figure>
//   <div class="card-body">
//     <h2 class="card-title">
//       Card Title
//       <div class="badge badge-secondary">NEW</div>
//     </h2>
//     <p>A card component has a figure, a body part, and inside body there are title and actions parts</p>
//     <div class="card-actions justify-end">
//       <div class="badge badge-outline">Fashion</div>
//       <div class="badge badge-outline">Products</div>
//     </div>
//   </div>
// </div>`;




// levelContainer.append(btnDiv);
//     }

// }
// loadLessions()