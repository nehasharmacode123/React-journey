const resObj = [
  {
    id: 1,
    name: "Pizza Hut",
    cloudinaryImageId: "enj3srsnhbltbom2ovvh",
    cuisines: ["Pizza", "Italian", "Fast Food"],
    avgRating: 4.1,
    costForTwo: "₹400 for two",
    deliveryTime: "30 mins",
    aggregatedDiscountInfoV2: {
      header: "50% OFF",
      shortDescriptionList: [
        {
          meta: "50% off up to ₹100 | Use code PIZZA50",
          discountType: "Percentage",
          operationType: "RESTAURANT"
        }
      ],
      descriptionList: [
        {
          meta: "50% off up to ₹100 on orders above ₹199",
          discountType: "Percentage",
          operationType: "RESTAURANT"
        }
      ],
      subHeader: "",
      headerType: 0,
      superFreedel: ""
    }
  },
  {
    id: 2,
    name: "Biryani By Kilo",
    cloudinaryImageId: "gp1ityra6utvzqn6ghnv",
    cuisines: ["Biryani", "Mughlai"],
    avgRating: 4.3,
    costForTwo: "₹600 for two",
    deliveryTime: "40 mins",
    aggregatedDiscountInfoV2: {
      header: "₹150 OFF",
      shortDescriptionList: [
        {
          meta: "Flat ₹150 off | Use code BBK150",
          discountType: "Flat",
          operationType: "RESTAURANT"
        }
      ],
      descriptionList: [
        {
          meta: "Flat ₹150 off on orders above ₹499",
          discountType: "Flat",
          operationType: "RESTAURANT"
        }
      ],
      subHeader: "",
      headerType: 0,
      superFreedel: ""
    }
  },
  {
    id: 3,
    name: "KFC",
    cloudinaryImageId: "vkhcohhmqfczycw9vsar",
  cuisines: ["Chicken", "Fast Food", "Burgers"],
    avgRating: 4.0,
    costForTwo: "₹500 for two",
    deliveryTime: "25 mins",
    aggregatedDiscountInfoV2: {
      header: "FREE DELIVERY",
      shortDescriptionList: [
        {
          meta: "Free Delivery on orders above ₹199",
          discountType: "FREE_DELIVERY",
          operationType: "RESTAURANT"
        }
      ],
      descriptionList: [
        {
          meta: "Enjoy Free Delivery on your first order",
          discountType: "FREE_DELIVERY",
          operationType: "RESTAURANT"
        }
      ],
      subHeader: "",
      headerType: 0,
      superFreedel: ""
    }
  }
];

export default resObj;