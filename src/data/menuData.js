// British Cafe menu - prices are in DT.
// Names and prices come from the printed menu (typos on the printed menu are corrected).
// Works with the Tasty code as it is: only this file changed.
// NOTE: the sub-menu keys "chocolat" / "naturel" are only technical names that the old
// Tasty code accepts for a 2-button toggle; the buttons show the "title" text.

import IconCafe from "../Components/Assets/CaféIcon.svg";
import IconMilkshake from "../Components/Assets/Milkshake.svg";
import IconJus from "../Components/Assets/Boissons.svg";
import IconMojito from "../Components/Assets/Mojito.svg";
import IconIceCream from "../Components/Assets/Ice_Cream.svg";
import IconCrepe from "../Components/Assets/Crepe.svg";
import IconGaufre from "../Components/Assets/Gauffre.svg";
import IconPancake from "../Components/Assets/Pancake.svg";
import IconJwajem from "../Components/Assets/Jwajem.svg";
import IconOmlette from "../Components/Assets/Omlette.svg";
import IconWaffle from "../Components/Assets/Waffle.svg";
import IconThee from "../Components/Assets/thee.svg";
import IconSalad from "../Components/Assets/Salade.svg";
import IconTacos from "../Components/Assets/Tacos.svg";
import IconSnacks from "../Components/Assets/Snacks.svg";
import IconIcedCoffee from "../Components/Assets/IcedCoffee.svg";
import IconCroissant from "../Components/Assets/Croissant.svg";
import IconDessert from "../Components/Assets/Dessert.svg";
import IconSoftDrinks from "../Components/Assets/Soft-Drinks.svg";
import IconBox from "../Components/Assets/Box.svg";

import ImageComingSoon from "../Components/Assets/ImageComingSoon.png";
import IconBreakFast from "../Components/Assets/Petit-déjeuner.svg";
import img_cafeH from "../Components/Assets/Café.webp";
import img_cafe1 from "../Components/Assets/Café_img_1.webp";
import img_cafe2 from "../Components/Assets/Café_img_2.webp";
import img_cafe3 from "../Components/Assets/Café_img_3.webp";
import img_iced from "../Components/Assets/iced_Coffe.jpg";
import img_iced3 from "../Components/Assets/IcedCoffe3.jpg";
import img_iced2 from "../Components/Assets/IcedCoffe2.jpg";
import img_jusH from "../Components/Assets/aa.webp";
import img_jus1 from "../Components/Assets/Jus_img_1.webp";
import img_jus2 from "../Components/Assets/Jus_img_2.webp";
import img_jus3 from "../Components/Assets/Jus_img_3.webp";
import img_shakeH from "../Components/Assets/Milkshake_img.webp";
import img_shake1 from "../Components/Assets/Milkshake_img_1.webp";
import img_shake2 from "../Components/Assets/Milkshake_img_2.webp";
import img_shake3 from "../Components/Assets/Milkshake_img_3.webp";
import img_mojitoH from "../Components/Assets/Mojito.webp";
import img_mojito2 from "../Components/Assets/Mojito_img_2.webp";
import img_mojito3 from "../Components/Assets/Mojito_img_3.webp";
import img_british from "../Components/Assets/BritishHeader.jpg";
import img_glace1 from "../Components/Assets/IceCream_yagh_img_1.webp";
import img_glace2 from "../Components/Assets/IceCream_yagh_img_2.webp";
import img_glace3 from "../Components/Assets/IceCream_yagh_img_3.webp";
import img_glace4 from "../Components/Assets/IceCream_img_3.webp";
import img_crepeH from "../Components/Assets/Crepe_img.webp";
import img_crepe1 from "../Components/Assets/Crepe_img_1.webp";
import img_gaufreH from "../Components/Assets/Gauffre_img.webp";
import img_gaufre1 from "../Components/Assets/Gauffre_img_1.webp";
import img_gaufre2 from "../Components/Assets/Gauffre_img_2.webp";
import img_gaufre3 from "../Components/Assets/Gauffre_img_3.webp";
import img_pancakeH from "../Components/Assets/pancake_img.webp";
import img_pancake1 from "../Components/Assets/Pancake_img_1.webp";
import img_pancake2 from "../Components/Assets/Pancake_img_2.webp";
import img_pancake3 from "../Components/Assets/Pancake_img_3.webp";
import img_omelette2 from "../Components/Assets/omelette2.jpg";
import img_omelette1 from "../Components/Assets/omelette1.jpg";
import img_omelette3 from "../Components/Assets/omelette3.jpg";
import img_wrapH from "../Components/Assets/MalfoufBest.webp";
import img_tea1 from "../Components/Assets/Tea1.jpg";
import img_tea2 from "../Components/Assets/Tea2.jpg";
import img_tea3 from "../Components/Assets/Tea3.jpg";
import img_croissant1 from "../Components/Assets/Croissant1.jpg";
import img_croissant2 from "../Components/Assets/Croissant2.jpg";
import img_croissant3 from "../Components/Assets/Croissant3.jpg";

export const iconMap = {
  1: IconBreakFast,
  2: IconCroissant,
  3: IconCafe,
  4: IconThee,
  5: IconIcedCoffee,
  6: IconCrepe,
  7: IconGaufre,
  8: IconTacos,
  9: IconBox,
  10: IconJwajem,
  11: IconPancake,
  12: IconOmlette,
  13: IconSnacks,
  14: IconSalad,
  15: IconDessert,
  16: IconIceCream,
  17: IconJus,
  18: IconMilkshake,
  19: IconMojito,
  20: IconSoftDrinks,
};

export const menuData = {
  1: {
    category: "Petit-Déj",
    icon: iconMap[1],
    headerImage: ImageComingSoon,
    ModalImages: [ImageComingSoon],
    items: [
      {
        id: "i1",
        name: "Good Morning",
        price: "7.000 DT",
        ingredients: "Croissant nature / Eau 0.5L / Jus / Café / Granola",
      },
      {
        id: "i2",
        name: "Petit Déj Solo",
        price: "12.000 DT",
        ingredients:
          "Croissant / Eau 0.5L / Jus / Café / Omelette / Pancake ou Gaufre",
      },
      {
        id: "i3",
        name: "Petit Déj Duo",
        price: "22.000 DT",
        ingredients:
          "Croissant / Eau 1L / Jus / Café / Omelette / Pancake / Gaufre / Boule à boule",
      },
    ],
  },
  2: {
    category: "Croissant",
    icon: iconMap[2],
    headerImage: img_croissant1,
    ModalImages: [img_croissant1, img_croissant2, img_croissant3],
    subcategories: {
      chocolat: {
        title: "Sucré",
        items: [
          {
            id: "s1",
            name: "Croissant Nature",
            price: "2.000 DT",
          },
          {
            id: "s2",
            name: "Nutella",
            price: "6.500 DT",
          },
          {
            id: "s3",
            name: "Fruits Secs",
            price: "7.500 DT",
          },
          {
            id: "s4",
            name: "British",
            price: "8.500 DT",
          },
          {
            id: "s5",
            name: "Ice",
            price: "6.500 DT",
          },
          {
            id: "s6",
            name: "Suppléments sucrés",
            price: "",
            ingredients:
              "Nutella 3.500 DT / Fruits Secs 3.500 DT / Chocolat 1.500 DT / Boule Glace 1.500 DT",
          },
        ],
      },
      naturel: {
        title: "Salé",
        items: [
          {
            id: "s1",
            name: "Croissant Jambon",
            price: "6.000 DT",
          },
          {
            id: "s2",
            name: "Escalope",
            price: "6.500 DT",
          },
          {
            id: "s3",
            name: "Escalope Panée",
            price: "6.500 DT",
          },
          {
            id: "s4",
            name: "Suppléments salés",
            price: "",
            ingredients:
              "Jambon / Salami 1.500 DT / Frites 1.500 DT / Fromage 1.500 DT",
          },
        ],
      },
    },
  },
  3: {
    category: "Café",
    icon: iconMap[3],
    headerImage: img_cafeH,
    ModalImages: [img_cafeH, img_cafe1, img_cafe2, img_cafe3],
    items: [
      {
        id: "i1",
        name: "Express",
        price: "2.800 DT",
      },
      {
        id: "i2",
        name: "Express Nestlé",
        price: "3.500 DT",
      },
      {
        id: "i3",
        name: "Capucin",
        price: "3.000 DT",
      },
      {
        id: "i4",
        name: "Cappuccino",
        price: "5.500 DT",
      },
      {
        id: "i5",
        name: "Americano",
        price: "3.900 DT",
      },
      {
        id: "i6",
        name: "Café Turc",
        price: "3.300 DT",
      },
      {
        id: "i7",
        name: "Latte",
        price: "3.300 DT",
      },
      {
        id: "i8",
        name: "Milk Chocolate",
        price: "3.000 DT",
      },
      {
        id: "i9",
        name: "Hot Chocolate",
        price: "6.000 DT",
      },
      {
        id: "i10",
        name: "Suppléments",
        price: "",
        ingredients: "Arôme 1.000 DT / Nestlé 1.000 DT",
      },
    ],
  },
  4: {
    category: "Thé & Infusions",
    icon: iconMap[4],
    headerImage: img_tea1,
    ModalImages: [img_tea1, img_tea2, img_tea3],
    items: [
      {
        id: "i1",
        name: "Infusion",
        price: "3.000 DT",
      },
      {
        id: "i2",
        name: "Tisane",
        price: "2.500 DT",
      },
    ],
  },
  5: {
    category: "Iced Coffee",
    icon: iconMap[5],
    headerImage: img_iced,
    ModalImages: [img_iced, img_iced2, img_iced3],
    items: [
      {
        id: "i1",
        name: "Ice Latte",
        price: "6.500 DT",
      },
      {
        id: "i2",
        name: "Ice Americano",
        price: "5.500 DT",
      },
      {
        id: "i3",
        name: "Ice Spanish Latte",
        price: "7.000 DT",
      },
      {
        id: "i4",
        name: "Ice Mocha",
        price: "8.000 DT",
      },
      {
        id: "i5",
        name: "Frappuccino",
        price: "9.500 DT",
      },
      {
        id: "i6",
        name: "Suppléments",
        price: "",
        ingredients: "Arôme 1.000 DT / Nestlé 1.000 DT",
      },
    ],
  },
  6: {
    category: "Crêpes",
    icon: iconMap[6],
    headerImage: img_crepeH,
    ModalImages: [img_crepeH, img_crepe1],
    subcategories: {
      chocolat: {
        title: "Sucrée",
        items: [
          {
            id: "s1",
            name: "Nutella",
            price: "9.000 DT",
          },
          {
            id: "s2",
            name: "Nutella Banane",
            price: "10.000 DT",
          },
          {
            id: "s3",
            name: "Spéculoos",
            price: "9.000 DT",
          },
          {
            id: "s4",
            name: "Fruits Secs",
            price: "10.000 DT",
          },
          {
            id: "s5",
            name: "Chocolat",
            price: "7.500 DT",
          },
          {
            id: "s6",
            name: "British",
            price: "12.000 DT",
          },
          {
            id: "s7",
            name: "Crêpe Tagliatelle",
            price: "9.000 DT",
          },
          {
            id: "s8",
            name: "Crêpe Fruits",
            price: "10.000 DT",
          },
          {
            id: "s9",
            name: "Crêpe Sushi (Nutella)",
            price: "8.000 DT",
          },
          {
            id: "s10",
            name: "Crêpe Sushi (Fruits Secs)",
            price: "9.000 DT",
          },
          {
            id: "s11",
            name: "Fruit (Banane ou Fraise)",
            price: "9.000 DT",
          },
          {
            id: "s12",
            name: "Crêpe Nature",
            price: "5.500 DT",
          },
          {
            id: "s13",
            name: "Suppléments sucrés",
            price: "",
            ingredients:
              "Nutella 3.500 DT / Fruits Secs 3.500 DT / Chocolat 1.500 DT / Boule Glace 1.500 DT",
          },
        ],
      },
      naturel: {
        title: "Salée",
        items: [
          {
            id: "s1",
            name: "Thon",
            price: "8.000 DT",
          },
          {
            id: "s2",
            name: "Jambon",
            price: "7.000 DT",
          },
          {
            id: "s3",
            name: "Escalope",
            price: "9.500 DT",
          },
          {
            id: "s4",
            name: "Escalope Panée",
            price: "10.000 DT",
          },
          {
            id: "s5",
            name: "Suppléments salés",
            price: "",
            ingredients:
              "Jambon / Salami 1.500 DT / Frites 1.500 DT / Fromage 1.500 DT",
          },
        ],
      },
    },
  },
  7: {
    category: "Gaufres",
    icon: iconMap[7],
    headerImage: img_gaufreH,
    ModalImages: [img_gaufre1, img_gaufre2, img_gaufre3],
    items: [
      {
        id: "i1",
        name: "Nutella",
        price: "9.000 DT",
      },
      {
        id: "i2",
        name: "Nutella Banane",
        price: "10.000 DT",
      },
      {
        id: "i3",
        name: "Spéculoos",
        price: "9.000 DT",
      },
      {
        id: "i4",
        name: "Chocolat",
        price: "7.000 DT",
      },
      {
        id: "i5",
        name: "Fruits",
        price: "10.000 DT",
      },
      {
        id: "i6",
        name: "Fruits Secs",
        price: "10.000 DT",
      },
      {
        id: "i7",
        name: "Suppléments sucrés",
        price: "",
        ingredients:
          "Nutella 3.500 DT / Fruits Secs 3.500 DT / Chocolat 1.500 DT / Boule Glace 1.500 DT",
      },
    ],
  },
  8: {
    category: "Tacos",
    icon: iconMap[8],
    headerImage: ImageComingSoon,
    ModalImages: [ImageComingSoon],
    items: [
      {
        id: "i1",
        name: "Salami ou Jambon",
        price: "8.500 DT",
      },
      {
        id: "i2",
        name: "Escalope",
        price: "11.500 DT",
      },
      {
        id: "i3",
        name: "Escalope Panée",
        price: "12.000 DT",
      },
      {
        id: "i4",
        name: "Shawarma",
        price: "11.500 DT",
      },
      {
        id: "i5",
        name: "Viande Hachée",
        price: "13.000 DT",
      },
      {
        id: "i6",
        name: "Tacos British x2",
        price: "19.000 DT",
      },
      {
        id: "i7",
        name: "Suppléments",
        price: "",
        ingredients: "Escalope Panée + Jambon + Omelette",
      },
    ],
  },
  9: {
    category: "Menu Box & British",
    icon: iconMap[9],
    headerImage: ImageComingSoon,
    ModalImages: [ImageComingSoon],
    items: [
      {
        id: "i1",
        name: "Frites Box Nature",
        price: "3.000 DT",
      },
      {
        id: "i2",
        name: "Frites Box Spéciale",
        price: "5.000 DT",
      },
      {
        id: "i3",
        name: "British",
        price: "12.000 DT",
        ingredients: "Escalope / Fromage Algérienne",
      },
    ],
  },
  10: {
    category: "Jwajem",
    icon: iconMap[10],
    headerImage: img_pancakeH,
    ModalImages: [img_pancakeH],
    items: [
      {
        id: "i1",
        name: "Mini",
        price: "5.500 DT",
      },
      {
        id: "i2",
        name: "Moyen",
        price: "7.300 DT",
      },
      {
        id: "i3",
        name: "Maxi",
        price: "9.500 DT",
      },
    ],
  },
  11: {
    category: "Pancake (3 pièces)",
    icon: iconMap[11],
    headerImage: img_pancakeH,
    ModalImages: [img_pancakeH, img_pancake1, img_pancake2, img_pancake3],
    items: [
      {
        id: "i1",
        name: "Nutella",
        price: "9.000 DT",
      },
      {
        id: "i2",
        name: "Fruits Secs",
        price: "9.000 DT",
      },
      {
        id: "i3",
        name: "Chocolat",
        price: "7.000 DT",
      },
      {
        id: "i4",
        name: "British",
        price: "12.000 DT",
      },
      {
        id: "i5",
        name: "Suppléments sucrés",
        price: "",
        ingredients:
          "Nutella 3.500 DT / Fruits Secs 3.500 DT / Chocolat 1.500 DT / Boule Glace 1.500 DT",
      },
    ],
  },
  12: {
    category: "Omelette",
    icon: iconMap[12],
    headerImage: img_omelette2,
    ModalImages: [img_omelette1, img_omelette2, img_omelette3],
    items: [
      {
        id: "i1",
        name: "Thon",
        price: "7.000 DT",
      },
      {
        id: "i2",
        name: "Jambon",
        price: "6.500 DT",
      },
      {
        id: "i3",
        name: "Fromage",
        price: "6.500 DT",
      },
      {
        id: "i4",
        name: "Salami",
        price: "6.500 DT",
      },
      {
        id: "i5",
        name: "Escalope",
        price: "8.000 DT",
      },
    ],
  },
  13: {
    category: "Snacks",
    icon: iconMap[13],
    headerImage: img_british,
    ModalImages: [img_british],
    items: [
      {
        id: "i1",
        name: "Pizza",
        price: "3.500 DT",
      },
      {
        id: "i2",
        name: "Pâté",
        price: "2.500 DT",
      },
      {
        id: "i3",
        name: "Burger Cheese",
        price: "12.000 DT",
      },
      {
        id: "i4",
        name: "Burger Chicken",
        price: "10.000 DT",
      },
      {
        id: "i5",
        name: "Sandwich",
        price: "4.500 DT",
      },
    ],
  },
  14: {
    category: "Salade",
    icon: iconMap[14],
    headerImage: img_british,
    ModalImages: [img_british],
    items: [
      {
        id: "i1",
        name: "Salade César",
        price: "10.000 DT",
      },
    ],
  },
  15: {
    category: "Desserts",
    icon: iconMap[15],
    headerImage: img_british,
    ModalImages: [img_british],
    items: [
      {
        id: "i1",
        name: "Tiramisu",
        price: "5.500 DT",
      },
      {
        id: "i2",
        name: "Cheesecake",
        price: "7.000 DT",
      },
      {
        id: "i3",
        name: "Fondant",
        price: "5.500 DT",
      },
      {
        id: "i4",
        name: "Gâteau Délice Banane",
        price: "5.500 DT",
        ingredients: "Pâte d'amande",
      },
    ],
  },
  16: {
    category: "Glaces",
    icon: iconMap[16],
    headerImage: img_glace1,
    ModalImages: [img_glace1, img_glace2, img_glace3, img_glace4],
    subcategories: {
      chocolat: {
        title: "Glaces",
        items: [
          {
            id: "s1",
            name: "1 Boule",
            price: "3.000 DT",
          },
          {
            id: "s2",
            name: "2 Boules",
            price: "5.000 DT",
          },
          {
            id: "s3",
            name: "3 Boules",
            price: "7.000 DT",
          },
          {
            id: "s4",
            name: "British",
            price: "10.000 DT",
          },
        ],
      },
      naturel: {
        title: "Boule à Boule",
        items: [
          {
            id: "s1",
            name: "Nutella",
            price: "9.000 DT",
          },
          {
            id: "s2",
            name: "Chocolat",
            price: "7.000 DT",
          },
          {
            id: "s3",
            name: "Fruits Secs",
            price: "9.000 DT",
          },
          {
            id: "s4",
            name: "Ice Tail",
            price: "9.000 DT",
          },
        ],
      },
    },
  },
  17: {
    category: "Jus Naturels",
    icon: iconMap[17],
    headerImage: img_jusH,
    ModalImages: [img_jus1, img_jus2, img_jus3],
    items: [
      {
        id: "i1",
        name: "Orange",
        price: "3.600 DT",
      },
      {
        id: "i2",
        name: "Limonade",
        price: "3.500 DT",
      },
      {
        id: "i3",
        name: "Kiwi",
        price: "5.000 DT",
      },
      {
        id: "i4",
        name: "Banane",
        price: "6.000 DT",
      },
      {
        id: "i5",
        name: "Ananas",
        price: "3.700 DT",
      },
      {
        id: "i6",
        name: "Mango",
        price: "3.700 DT",
      },
      {
        id: "i7",
        name: "Fraise",
        price: "4.700 DT",
      },
      {
        id: "i8",
        name: "Framboise",
        price: "5.000 DT",
      },
    ],
  },
  18: {
    category: "Smoothies",
    icon: iconMap[18],
    headerImage: img_shakeH,
    ModalImages: [img_shake1, img_shake2, img_shake3],
    items: [
      {
        id: "i1",
        name: "Smoothie",
        price: "8.000 DT",
      },
      {
        id: "i2",
        name: "Smoothie Cookies",
        price: "9.000 DT",
      },
    ],
  },
  19: {
    category: "Cocktails",
    icon: iconMap[19],
    headerImage: img_mojitoH,
    ModalImages: [img_mojitoH, img_mojito2, img_mojito3],
    items: [
      {
        id: "i1",
        name: "Simple",
        price: "6.500 DT",
      },
      {
        id: "i2",
        name: "British",
        price: "9.500 DT",
      },
      {
        id: "i3",
        name: "Mojito Blue",
        price: "8.000 DT",
      },
      {
        id: "i4",
        name: "Verger",
        price: "6.500 DT",
      },
      {
        id: "i5",
        name: "Red",
        price: "8.000 DT",
      },
      {
        id: "i6",
        name: "Fruit Rouge",
        price: "8.000 DT",
      },
    ],
  },
  20: {
    category: "Soft Drinks",
    icon: iconMap[20],
    headerImage: img_british,
    ModalImages: [img_british],
    items: [
      {
        id: "i1",
        name: "Water 1L",
        price: "2.300 DT",
      },
      {
        id: "i2",
        name: "Water 0.5L",
        price: "1.400 DT",
      },
      {
        id: "i3",
        name: "Canette Soda",
        price: "3.500 DT",
      },
    ],
  },
};
