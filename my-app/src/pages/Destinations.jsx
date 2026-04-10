// importing DestinationCard component
import DestinationCard from '../components/DestinationCard'

// functional component for Destinations page
function Destinations() {

  // array of places (list of destination objects)
  const places = [

    // first place object
    {
      name: "Goa", // destination name
      location: "Goa, India", // location
      price: "15000", // price
      rating: "4.7", // rating
      image: "https://images.unsplash.com/photo-1587922546307-776227941871" // image URL
    },

    // second place object
    {
      name: "Manali",
      location: "Himachal Pradesh, India",
      price: "12000",
      rating: "4.8",
      image: "https://images.unsplash.com/photo-1597040663342-45b6af3d91a5"
    },

    // third place object
    {
      name: "Kerala",
      location: "Kerala, India",
      price: "18000",
      rating: "4.9",
      image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944"
    },

    // fourth place object
    {
      name: "Udaipur",
      location: "Rajasthan, India",
      price: "14000",
      rating: "4.6",
      image: "https://images.unsplash.com/photo-1599661046289-e31897846e41"
    },

    // fifth place object
    {
      name: "Ladakh",
      location: "Ladakh, India",
      price: "20000",
      rating: "4.9",
      image: "https://images.unsplash.com/photo-1583847268964-b28dc8f51f92"
    }
  ];

  // return JSX (UI part)
  return (

    // main container div
    <div className="collections">

      {/* heading */}
      <h2>Popular Destinations</h2>

      {/* container for cards */}
      <div className="card-container">

        {/* map function → loops through places array */}
        {places.map((item, index) => (

          // calling DestinationCard component for each item
          <DestinationCard key={index} data={item} />

        ))}

      </div>
    </div>
  )
}

// exporting component
export default Destinations