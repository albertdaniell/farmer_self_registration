
{name: 'Section I',
description: 'LAND AND WATER MANAGEMENT',
heading: 'SECTION I:LAND AND WATER MANAGEMENT',

content: [
  {
    label:
      'What sustainable land & environmental Conservation management practices do you carry out on your farm?',
    type: 'multi_select',
    value: [],
    name: 'conservation_management_practices',
    required: true,
    options: [
        {
          "name": "Trashlines",
          "value": "Trashlines",
          "code": "A"
        },
        {
          "name": "Grass Strips",
          "value": "Grass Strips",
          "code": "B"
        },
        {
          "name": "Cutoff Drains",
          "value": "Cutoff Drains",
          "code": "C"
        },
        {
          "name": "Contour Ploughing",
          "value": "Contour Ploughing",
          "code": "D"
        },
        {
          "name": "Terracing",
          "value": "Terracing",
          "code": "E"
        },
        {
          "name": "Deep Ripping",
          "value": "Deep Ripping",
          "code": "F"
        },
        {
          "name": "Mulching",
          "value": "Mulching",
          "code": "G"
        },
        {
          "name": "Cumbered Beds",
          "value": "Cumbered Beds",
          "code": "H"
        },
        {
          "name": "Growing Green Cover Crops",
          "value": "Growing Green Cover Crops",
          "code": "I"
        },
        {
          "name": "Crop Rotation",
          "value": "Crop Rotation",
          "code": "J"
        }
      ]
  },
  {
    label:
      '"What sustainable land & environmental Conservation management technologies do you carry out on your farm?',
    type: 'multi_select',
    value: [],
    name: 'conservation_management_technologies',
    required: true,
    options: [
        {
          "name": "Integrated Pest Management (IPM)",
          "value": "Integrated Pest Management (IPM)",
          "code": "A"
        },
        {
          "name": "Conservation Agriculture (CA)",
          "value": "Conservation Agriculture (CA)",
          "code": "B"
        },
        {
          "name": "Organic Farming",
          "value": "Organic Farming",
          "code": "C"
        },
        {
          "name": "Minimum Tillage",
          "value": "Minimum Tillage",
          "code": "D"
        },
        {
          "name": "Use of Zai pits",
          "value": "Use of Zai pits",
          "code": "E"
        },
        {
          "name": "Biogas Production",
          "value": "Biogas Production",
          "code": "F"
        }
      ]
  },
  {
    label: 'Have you benefited from Govt. Subsidized fertilizer?',
    name: 'benefited_from_gok_fertilizer',
    required: true,
    value: [],
    type: 'select',
    options: [
      {
        name: 'Yes',
        value: 'Yes',
      },
      {
        name: 'No',
        value: 'No',
      },
    ],
  },
  {
    label: 'Do you use lime on your soil?',
    name: 'use_lime',
    required: true,
    value: [],
    type: 'select',
    options: [
      {
        name: 'Yes',
        value: 'Yes',
      },
      {
        name: 'No',
        value: 'No',
      },
    ],
  },
  {
    label: 'Have you done soil testing in the last 3 years?',
    name: 'soil_testing',
    required: true,
    value: [],

    options: [
      {
        name: 'Yes',
        value: 'Yes',
      },
      {
        name: 'No',
        value: 'No',
      },
    ],
  },
  {
    label: 'Do you undertake irrigation?',
    name: 'take_irrigation',
    required: true,
    type: 'select',
    value: [],

    options: [
      {
        name: 'Yes',
        value: 'Yes',
        uuid:"irrigation_yes",
        parallel_uuid:["irrigation_no"],
        questions:[
            {
            label: 'What type of irrigation do you undertake',
            name: 'take_irrigation',
            required: true,
            value: [],
            type: 'multi_select',
            options: [
              {
                name: 'Furrow/Canal',
                value: 'Furrow/Canal',
              },
              {
                name: 'Basin',
                value: 'Basin',
              },
              {
                name: 'Bucket',
                value: 'Bucket',
              },
              {
                name: 'Sprinker',
                value: 'Sprinker',
              },
              {
                name: 'Other',
                value: 'Other',
                uuid:"Other irrigation",
                questions:[
                  {
                    name:"other_material_input",
                    label:"What is the other irrigation you undertake?",
                    value:"",
                    type:"text"
                  }
                ]
              },
            ],
          },
          {
            label: 'What is the reliability of the water source?',
            name: 'reliability_water_source',
            required: true,
            type: 'multi_select',
            value: [],
        
            options: [
                {
                  "name": "Has water throughout the year and the amount is more than required for irrigation",
                  "value": "Has water throughout the year and the amount is more than required for irrigation",
                  "code": "1"
                },
                {
                  "name": "Has just adequate water to meet irrigation requirements",
                  "value": "Has just adequate water to meet irrigation requirements",
                  "code": "2"
                },
                {
                  "name": "Has water throughout the year but it is inadequate during some months",
                  "value": "Has water throughout the year but it is inadequate during some months",
                  "code": "3"
                },
                {
                  "name": "Does not have water during some months",
                  "value": "Does not have water during some months",
                  "code": "4"
                }
              ]
          },
          {
            label: 'What is the main source of water for Irrigation activities?',
            name: 'main_source_of_water',
            required: true,
            type: 'multi_select',
            value: [],
        
            options: [
              {
                name: 'Natural rivers and streams',
                value: 'Natural rivers and streams',
              },
              {name: 'Man-made Dam', value: 'Man-made Dam'},
              {name: 'Shallow well or borehole', value: 'Shallow well or borehole'},
              {name: 'Lake', value: 'Lake'},
              {name: 'Springs', value: 'Springs'},
              {value: 'Ponds',name:"Ponds"},
                  {value: 'Waterpans',name:"Waterpans"},
            ],
          },
          {
            label: 'What method does the  the household use for abstraction of irrigation water?',
            name: 'abstraction_of_irrigation_water',
            required: true,
            type: 'multi_select',
            value: [],
        
            options: [
                {
                  "name": "Gravity",
                  "value": "Gravity",
                  "code": "1"
                },
                {
                  "name": "Pumping (Electricity)",
                  "value": "Pumping (Electricity)",
                  "code": "2"
                },
                {
                  "name": "Pumping (Fuel)",
                  "value": "Pumping (Fuel)",
                  "code": "3"
                },
                {
                  "name": "Pumping (Solar)",
                  "value": "Pumping (Solar)",
                  "code": "4"
                },
                {
                  "name": "Pumping (Manual)",
                  "value": "Pumping (Manual)",
                  "code": "5"
                },
                {
                  "name": "Manual pulley",
                  "value": "Manual pulley",
                  "code": "6"
                },
                {
                  "name": "Bucket",
                  "value": "Bucket",
                  "code": "7"
                }
              ]
          },
          {
            type: 'text',
            label:
              'What is the total area that is developed for irrigation?(Acres) ',
            value: 0,
            name: 'total_area_for_irrigation',
            keyboardType: 'numeric',
          },
          {
            type: 'text',
            label:
              'What is the total size of the cropland (acres) actually irrigated in the last 12 months?',
            value: 0,
            name: 'total_cropland',
            keyboardType: 'numeric',
          },
          {
            type: 'select',
            required: true,
            name: 'annual_crop',
            value: [],
            label:
              'What is the main Annual or temporary enterprise and operated acreage in each farm in that County?		',
            options: [
              {
                name: 'Amaranths',
                value: 'Amaranths',
              },
              {
                name: 'Anthurium',
                value: 'Anthurium',
              },
              {
                name: 'Arabicum',
                value: 'Arabicum',
              },
              {
                name: 'Artemisia',
                value: 'Artemisia',
              },
              {
                name: 'Artichoke',
                value: 'Artichoke',
              },
              {
                name: 'Asparagus',
                value: 'Asparagus',
              },
              {
                name: 'Baby Corn',
                value: 'Baby Corn',
              },
              {
                name: 'Bambara',
                value: 'Bambara',
              },
              {
                name: 'Barley',
                value: 'Barley',
              },
              {
                name: 'Basil',
                value: 'Basil',
              },
              {
                name: 'Beans- Common',
                value: 'Beans- Common',
              },
              {
                name: 'Beans- Lima',
                value: 'Beans- Lima',
              },
              {
                name: 'Beetroot',
                value: 'Beetroot',
              },
              {
                name: 'Begonia',
                value: 'Begonia',
              },
              {
                name: 'Black Nightshade',
                value: 'Black Nightshade',
              },
              {
                name: 'Broad Beans',
                value: 'Broad Beans',
              },
              {
                name: 'Broccoli',
                value: 'Broccoli',
              },
              {
                name: 'Bulb Onion',
                value: 'Bulb Onion',
              },
              {
                name: 'Butter Nut',
                value: 'Butter Nut',
              },
              {
                name: 'Cabbages',
                value: 'Cabbages',
              },
              {
                name: 'Canola',
                value: 'Canola',
              },
              {
                name: 'Capsicum',
                value: 'Capsicum',
              },
              {
                name: 'Carnations',
                value: 'Carnations',
              },
              {
                name: 'Carrots',
                value: 'Carrots',
              },
              {
                name: 'Carthamus',
                value: 'Carthamus',
              },
              {
                name: 'Cauliflower',
                value: 'Cauliflower',
              },
              {
                name: 'Celery',
                value: 'Celery',
              },
              {
                name: 'Chickpeas',
                value: 'Chickpeas',
              },
              {
                name: 'Chilies',
                value: 'Chilies',
              },
              {
                name: 'Chives',
                value: 'Chives',
              },
              {
                name: 'Cinnamon',
                value: 'Cinnamon',
              },
              {
                name: 'Clover',
                value: 'Clover',
              },
              {
                name: 'Corriander',
                value: 'Corriander',
              },
              {
                name: 'Cotton',
                value: 'Cotton',
              },
              {
                name: 'Courgettes',
                value: 'Courgettes',
              },
              {
                name: 'Cowpeas',
                value: 'Cowpeas',
              },
              {
                name: 'Cucumbers',
                value: 'Cucumbers',
              },
              {
                name: 'Desmodium',
                value: 'Desmodium',
              },
              {
                name: 'Dolichos',
                value: 'Dolichos',
              },
              {
                name: 'Dudhi',
                value: 'Dudhi',
              },
              {
                name: 'Easter Lilly',
                value: 'Easter Lilly',
              },
              {
                name: 'Eggplant',
                value: 'Eggplant',
              },
              {
                name: 'Erygium',
                value: 'Erygium',
              },
              {
                name: 'French Beans',
                value: 'French Beans',
              },
              {
                name: 'Garlic',
                value: 'Garlic',
              },
              {
                name: 'Ginger',
                value: 'Ginger',
              },
              {
                name: 'Gladiolus',
                value: 'Gladiolus',
              },
              {
                name: 'Gourd',
                value: 'Gourd',
              },
              {
                name: 'Grain Amaranthus',
                value: 'Grain Amaranthus',
              },
              {
                name: 'Green Grams',
                value: 'Green Grams',
              },
              {
                name: 'Groundnuts',
                value: 'Groundnuts',
              },
              {
                name: 'Gypsophilla',
                value: 'Gypsophilla',
              },
              {
                name: 'Hops',
                value: 'Hops',
              },
              {
                name: 'Jute plant',
                value: 'Jute plant',
              },
              {
                name: 'Kales',
                value: 'Kales',
              },
              {
                name: 'Karella',
                value: 'Karella',
              },
              {
                name: 'Kenaf',
                value: 'Kenaf',
              },
              {
                name: 'Kikuyu grass',
                value: 'Kikuyu grass',
              },
              {
                name: 'Lavender',
                value: 'Lavender',
              },
              {
                name: 'Leaf Amaranth',
                value: 'Leaf Amaranth',
              },
              {
                name: 'Leeks',
                value: 'Leeks',
              },
              {
                name: 'Lemon Grass',
                value: 'Lemon Grass',
              },
              {
                name: 'Lentils',
                value: 'Lentils',
              },
              {
                name: 'Lettuce',
                value: 'Lettuce',
              },
              {
                name: 'Linseed',
                value: 'Linseed',
              },
              {
                name: 'Love grass',
                value: 'Love grass',
              },
              {
                name: 'Lucerne',
                value: 'Lucerne',
              },
              {
                name: 'Lupins',
                value: 'Lupins',
              },
              {
                name: 'Maize',
                value: 'Maize',
              },
              {
                name: 'Millet',
                value: 'Millet',
              },
              {
                name: 'Mint',
                value: 'Mint',
              },
              {
                name: 'Mobydick',
                value: 'Mobydick',
              },
              {
                name: 'Moringa',
                value: 'Moringa',
              },
              {
                name: 'Mushroom',
                value: 'Mushroom',
              },
              {
                name: 'Oats',
                value: 'Oats',
              },
              {
                name: 'Oil Palm',
                value: 'Oil Palm',
              },
              {
                name: 'Okra',
                value: 'Okra',
              },
              {
                name: 'Olives',
                value: 'Olives',
              },
              {
                name: 'Onions',
                value: 'Onions',
              },
              {
                name: 'Orchids',
                value: 'Orchids',
              },
              {
                name: 'Parsley',
                value: 'Parsley',
              },
              {
                name: 'Peas',
                value: 'Peas',
              },
              {
                name: 'Pennisetum',
                value: 'Pennisetum',
              },
              {
                name: 'Peppers',
                value: 'Peppers',
              },
              {
                name: 'Pigeon Peas',
                value: 'Pigeon Peas',
              },
              {
                name: 'Potatoes',
                value: 'Potatoes',
              },
              {
                name: 'Pumpkins',
                value: 'Pumpkins',
              },
              {
                name: 'Pyrethrum',
                value: 'Pyrethrum',
              },
              {
                name: 'Radish',
                value: 'Radish',
              },
              {
                name: 'Rapeseed',
                value: 'Rapeseed',
              },
              {
                name: 'Rhodes grass',
                value: 'Rhodes grass',
              },
              {
                name: 'Rice',
                value: 'Rice',
              },
              {
                name: 'Rosemary',
                value: 'Rosemary',
              },
              {
                name: 'Roses',
                value: 'Roses',
              },
              {
                name: 'Rye',
                value: 'Rye',
              },
              {
                name: 'Scabiosa',
                value: 'Scabiosa',
              },
              {
                name: 'Sesbania',
                value: 'Sesbania',
              },
              {
                name: 'Setaria',
                value: 'Setaria',
              },
              {
                name: 'Simsim',
                value: 'Simsim',
              },
              {
                name: 'Slender Leaf',
                value: 'Slender Leaf',
              },
              {
                name: 'Sorghum',
                value: 'Sorghum',
              },
              {
                name: 'Soybeans',
                value: 'Soybeans',
              },
              {
                name: 'Spider plant',
                value: 'Spider plant',
              },
              {
                name: 'Spinach',
                value: 'Spinach',
              },
              {
                name: 'Spring Onion',
                value: 'Spring Onion',
              },
              {
                name: 'Star grass',
                value: 'Star grass',
              },
              {
                name: 'Stevia',
                value: 'Stevia',
              },
              {
                name: 'Stinging Nettle',
                value: 'Stinging Nettle',
              },
              {
                name: 'Strawberries',
                value: 'Strawberries',
              },
              {
                name: 'Sugar Beet',
                value: 'Sugar Beet',
              },
              {
                name: 'Sunflower',
                value: 'Sunflower',
              },
              {
                name: 'Sweet Potatoes',
                value: 'Sweet Potatoes',
              },
              {
                name: 'Sweet Sorghum',
                value: 'Sweet Sorghum',
              },
              {
                name: 'Themeda Grass',
                value: 'Themeda Grass',
              },
              {
                name: 'Tindori',
                value: 'Tindori',
              },
              {
                name: 'Tobacco',
                value: 'Tobacco',
              },
              {
                name: 'Tomatoes',
                value: 'Tomatoes',
              },
              {
                name: 'Tumeric',
                value: 'Tumeric',
              },
              {
                name: 'Tunguja',
                value: 'Tunguja',
              },
              {
                name: 'Turia',
                value: 'Turia',
              },
              {
                name: 'Turnip',
                value: 'Turnip',
              },
              {
                name: 'Valore',
                value: 'Valore',
              },
              {
                name: 'Vanilla',
                value: 'Vanilla',
              },
              {
                name: 'Veronica',
                value: 'Veronica',
              },
              {
                name: 'Vetches',
                value: 'Vetches',
              },
              {
                name: 'Water melon',
                value: 'Water melon',
              },
              {
                name: 'Wheat',
                value: 'Wheat',
              },
            ],
          },
          {
            type: 'select',
            required: true,
            value: [],
            name: 'perenial_crop',
            label:
              'What is the main  Perennial/Permanent enterprise and  number of trees or plants in each farm in that County?	',
            options: [
              {
                name: 'Aloe',
                value: 'Aloe',
              },
              {
                name: 'Alstromeria',
                value: 'Alstromeria',
              },
              {
                name: 'Apples',
                value: 'Apples',
              },
              {
                name: 'Apricots',
                value: 'Apricots',
              },
              {
                name: 'Arrow root',
                value: 'Arrow root',
              },
              {
                name: 'Avocados',
                value: 'Avocados',
              },
              {
                name: 'Bamboo',
                value: 'Bamboo',
              },
              {
                name: 'Bananas',
                value: 'Bananas',
              },
              {
                name: 'Bixa',
                value: 'Bixa',
              },
              {
                name: 'Bracharia',
                value: 'Bracharia',
              },
              {
                name: 'Calliandra',
                value: 'Calliandra',
              },
              {
                name: 'Cashew nuts',
                value: 'Cashew nuts',
              },
              {
                name: 'Cassava',
                value: 'Cassava',
              },
              {
                name: 'Castor',
                value: 'Castor',
              },
              {
                name: 'Cloves',
                value: 'Cloves',
              },
              {
                name: 'Cocoa',
                value: 'Cocoa',
              },
              {
                name: 'Coconuts',
                value: 'Coconuts',
              },
              {
                name: 'Coffee',
                value: 'Coffee',
              },
              {
                name: 'Custard Apple',
                value: 'Custard Apple',
              },
              {
                name: 'Dates',
                value: 'Dates',
              },
              {
                name: 'Dragon fruit',
                value: 'Dragon fruit',
              },
              {
                name: 'Grapefruits',
                value: 'Grapefruits',
              },
              {
                name: 'Guatemala',
                value: 'Guatemala',
              },
              {
                name: 'Guavas',
                value: 'Guavas',
              },
              {
                name: 'Jack fruit',
                value: 'Jack fruit',
              },
              {
                name: 'Jatropha',
                value: 'Jatropha',
              },
              {
                name: 'Jojoba',
                value: 'Jojoba',
              },
              {
                name: 'Lemons',
                value: 'Lemons',
              },
              {
                name: 'Leucaena',
                value: 'Leucaena',
              },
              {
                name: 'Lime',
                value: 'Lime',
              },
              {
                name: 'Macadamia nuts',
                value: 'Macadamia nuts',
              },
              {
                name: 'Miraa',
                value: 'Miraa',
              },
              {
                name: 'Moringa',
                value: 'Moringa',
              },
              {
                name: 'Napier',
                value: 'Napier',
              },
              {
                name: 'Oil Palm',
                value: 'Oil Palm',
              },
              {
                name: 'Oranges',
                value: 'Oranges',
              },
              {
                name: 'Papyrus',
                value: 'Papyrus',
              },
              {
                name: 'Passion fruits',
                value: 'Passion fruits',
              },
              {
                name: 'Pawpaws',
                value: 'Pawpaws',
              },
              {
                name: 'Peaches',
                value: 'Peaches',
              },
              {
                name: 'Pears',
                value: 'Pears',
              },
              {
                name: 'Pennisetum',
                value: 'Pennisetum',
              },
              {
                name: 'Pineapples',
                value: 'Pineapples',
              },
              {
                name: 'Plantains',
                value: 'Plantains',
              },
              {
                name: 'Plums',
                value: 'Plums',
              },
              {
                name: 'Pyrethrum',
                value: 'Pyrethrum',
              },
              {
                name: 'Rhodes grass',
                value: 'Rhodes grass',
              },
              {
                name: 'Roses',
                value: 'Roses',
              },
              {
                name: 'Sisal',
                value: 'Sisal',
              },
              {
                name: 'Sugar Cane',
                value: 'Sugar Cane',
              },
              {
                name: 'Tangerines',
                value: 'Tangerines',
              },
              {
                name: 'Tea',
                value: 'Tea',
              },
              {
                name: 'White Sapote',
                value: 'White Sapote',
              },
              {
                name: 'Yams',
                value: 'Yams',
              },
              {
                name: 'Apiary area',
                value: 'Apiary area',
              },
              {
                name: 'Natural Pasture',
                value: 'Natural Pasture',
              },
              {
                name: 'Area under Aquacluture',
                value: 'Area under Aquacluture',
              },
              {
                name: 'Area under  established pastures',
                value: 'Area under  established pastures',
              },
              {
                name: 'Area under establised fodder and forages',
                value: 'Area under establised fodder and forages',
              },
            ],
          },
          {
            label:
              'What is the method of abstraction of irrigation water for the household?',
            name: 'method_of_abstraction_of_irrigation',
            required: true,
            type: 'select',
            value: [],
        
            options: [
              {name: 'Gravity', value: 'Gravity'},
              {name: 'Pumping (Electricity)', value: 'Pumping (Electricity)'},
              {name: 'Pumping (Fuel)', value: 'Pumping (Fuel)'},
              {name: 'Pumping (Solar)', value: 'Pumping (Solar)'},
            ],
          },
          {
            label: 'What type of irrigation scheme  does the farm belong to?',
            name: 'method_of_irrigation_scheme',
            required: true,
            type: 'select',
            value: [],
        
            options: [
              {
                name: 'Private on farm initiative',
                value: 'Private on farm initiative',
                uuid:"Private on farm initiative",
                parallel_uuid:["Public irrigation scheme","Community scheme"],
               
        
              },
              {name: 'Community scheme', value: 'Community scheme',
                uuid:"Community scheme",
                parallel_uuid:["Public irrigation scheme","Private on farm initiative"],
                questions:[
                    {
                        type: 'text',
                        label:
                          'If it is a community irrigation scheme,What is the name of the scheme?',
                        value: '',
                        name: 'community_scheme_name',
                        keyboardType: 'default',
                      },
                ]
        
              },
              {name: 'Public irrigation scheme', value: 'Public irrigation scheme',
                uuid:"Public irrigation scheme",
                parallel_uuid:["Community scheme","Private on farm initiative"],
                questions:[
                    {
                        type: 'text',
                        label:
                          'If it is a Public irrigation scheme,What is the name of the scheme?',
                        value: '',
                        name: 'public_scheme_name',
                        keyboardType: 'default',
                      },
                ]
              },
            ],
          },
         
          {
            label: 'What is the implementing body for the irrigation scheme?',
            name: 'implementing_body',
            required: true,
            type: 'multi_select',
            value: [],
        
            options: [
              {name: 'County Government', value: 'County Government'},
              {
                name: 'Ministry of Water, Sanitation & Irrigation',
                value: 'Ministry of Water, Sanitation & Irrigation',
              },
              {
                name: 'National Irrigation Authority',
                value: 'National Irrigation Authority',
              },
              {name: 'Government Ministry', value: 'Government Ministry'},
              {
                name: 'Non Governmental Organisation',
                value: 'Non Governmental Organisation',
              },
            ],
          },
          {
            label:
              'Is there an association or a management unit for the irrigation infrastructure in place?',
            name: 'association_or_a_management_unit_for_the_irrigation',
            required: true,
            type: 'radio',
            value: [],
        
            options: [
              {
                name: 'Yes',
                value: 'Yes',
                uuid:"association_or_a_management_unit_for_the_irrigation_yes",
                parallel_uuid:["association_or_a_management_unit_for_the_irrigation_no"],
                questions:[{
                    type: 'text',
                    label: 'What is the name of the association or the management unit?',
                    value: '',
                    name: 'association_or_a_management_unit_for_the_irrigation_name',
                    keyboardType: 'default',
                  },
                  {
                    label:
                      'Does the association or management unit charge the household an irrigation service fee?',
                    name: 'charge_irrigation_service_fee',
                    required: true,
                    type: 'select',
                    value:[],
                
                    options: [
                      {
                        name: 'Yes',
                        value: 'Yes',
                        uuid:"charge_irrigation_service_fee_yes",
                        parallel_uuid:["charge_irrigation_service_fee_no"],
                        questions:[{
                            label: 'What are the charges based on?',
                            name: 'charge_irrigation_service_fee_based_on',
                            required: true,
                            type: 'select',
                            value: [],
                        
                            options: [
                              {name: 'Group Meter', value: 'Group Meter'},
                              {name: 'Acreage', value: 'Acreage'},
                              {name: 'Others', value: 'Others'},
                            ],
                          },]
                      },
                      {
                        name: 'No',
                        value: 'No',
                        uuid:"charge_irrigation_service_fee_no",
                        parallel_uuid:["charge_irrigation_service_fee_yes"]
                
                      },
                    ],
                  },
                  
                ]
              },
              {
                name: 'No',
                value: 'No',
                uuid:"association_or_a_management_unit_for_the_irrigation_no",
                parallel_uuid:["association_or_a_management_unit_for_the_irrigation_yes"]
        
        
              },
            ],
          },
          
          
          {
            label: 'Do you have an irrigation water storage facility?',
            name: 'have_irrigation_storage_facility',
            required: true,
            type: 'radio',
            value: [],
            options: [
              {
                name: 'Yes',
                value: 'Yes',
                uuid:"have_irrigation_storage_facility_yes",
                parallel_uuid:["have_irrigation_storage_facility_no"],
                questions:[{
                    label: 'What is the capacity of the storage facility (m3)?',
                    name: 'storage_capacity',
                    required: true,
                    type: 'select',
                    value: [],
                    options: [
                      {name: '0 - 1500', value: '0 - 1500'},
                      {name: '1500 - 3000', value: '1500 - 3000'},
                      {name: 'Above 3000', value: 'Above 3000'},
                    ],
                  },
                  {
                    label: 'What is the reliability of the water source?',
                    name: 'reliability_of_water_source',
                    required: true,
                    type: 'select',
                    value: [],
                    options: [
                      {
                        name: 'More than adequate to meet all irrigation needs throughout the year',
                        value:
                          'More than adequate to meet all irrigation needs throughout the year',
                      },
                      {
                        name: 'Just adequate to meet irrigation requirements',
                        value: 'Just adequate to meet irrigation requirements',
                      },
                      {
                        name: 'Inadequate in some months',
                        value: 'Inadequate in some months',
                      },
                      {
                        name: 'Inadequate throughout the year',
                        value: 'Inadequate throughout the year',
                      },
                    ],
                  },
                  {
                    label: 'Is the water storage facility adequate to meet all irrigation needs?',
                    name: 'reliability_of_water_source_to_meet_irrigation_needs',
                    required: true,
                    type: 'select',
                    value: [],
                    options: [
                      {
                        name: 'Yes',
                value: 'Yes',
                      },
                      {
                        name: 'No',
                value: 'No',
                      },
                      
                    ],
                  },
                ]
        
              },
              {
                name: 'No',
                value: 'No',
                uuid:"have_irrigation_storage_facility_no",
                parallel_uuid:["have_irrigation_storage_facility_yes"]
        
        
              },
            ],
          },
          
          {
            label:
              'Is the household part of a Farmer Producer and Marketing Group?',
            name: 'farmer_producer_group',
            required: true,
            type: 'select',
            value: [],
            options: [
              {
                name: 'Yes',
                value: 'Yes',
                uuid:"farmer_producer_group_yes"
              },
              {
                name: 'No',
                value: 'No',
                uuid:"farmer_producer_group_no"

              },
            ],
          },
        ]
      },
      {
        name: 'No',
        value: 'No',
        uuid:"irrigation_no",
        parallel_uuid:["irrigation_yes"]


      },
    ],
  },
  
 
  
],
},