// import { useEffect, useState } from "react";

import { useMemo, useState } from "react";



// const images = [
//     'images/image1.jpg',
//     'images/image2.jpg',
//     'images/image3.jpg'
// ];

// function NewApp() {
//     const [imageIndex, setImageIndex] = useState(0);

//     useEffect(() => {
//         const interval = setInterval(() => {
//             setImageIndex((prevIndex) => (prevIndex + 1) % images.length);
//         }, 3000);

//         return () => clearInterval(interval); // cleanup on unmount
//     }, []);

//     const handleNext = () => {
//         setImageIndex((prevIndex) => (prevIndex + 1) % images.length);
//     };

//     return (
//         <div className="w-full h-screen flex flex-col items-center justify-center">
//             <img
//                 src={images[imageIndex]}
//                 alt="slideshow"
//                 className="w-96 h-64 object-cover rounded-lg"
//             />
//             <button
//                 onClick={handleNext}
//                 className="mt-4 px-4 py-2 bg-blue-600 text-white rounded"
//             >
//                 Next Image
//             </button>
//         </div>
//     );
// }

// export default NewApp;





// function NewApp()  {
//      const [count,setCount] = useState(0);

//      const double = useMemo(() => {
//         return count * 2
//      },[count])

//      return (

//         <>
//             <p>Count:{count}</p>
//             <p>double:{double}</p>
//             <button onClick={() => setCount(count + 1)}>+</button>
//             <button onClick={() => setCount(count-1)}>-</button>
//         </>
//      )
// }

// export default NewApp


// usememo 






























