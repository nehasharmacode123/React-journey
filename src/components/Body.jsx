import RestaurantCard from "./RestaurantCard";
// import resObj from "../../utils/mokeData";
import { useEffect, useState } from "react";
import axios from "axios";


const Body = () => {
  //Local State Variable - Super powerful variable
  const [ListOfResturent, setListOfResturent] = useState([])
  
  useEffect(()=>{
    const fetchData = async () => {
    await axios("https://www.swiggy.com/dapi/restaurants/list/v5?lat=12.9352403&lng=77.624532&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING").then(res => {
      setListOfResturent(res.data?.data?.cards)
    }
    ).catch((err)=>{
      console.log(err);
    })
  }
    fetchData();
  }, []);
  console.log(ListOfResturent)
  return (
    <div className="body">
      {/* we have lots of component */}
      <div className="filter">
        <button
          className="filter-btn"
          onClick={() => {
            const filteredList = ListOfResturent.filter(
              (res) => res.avgRating > 4
            );
            setListOfResturent(filteredList)           
          }}
        >
          Top Rated Restaurants
        </button>
      </div>
      <div className="res-container">
         <RestaurantCard data={ListOfResturent} />
        
      </div>
    </div>
  );
};

export default Body;
