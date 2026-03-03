let Horses_FORM = {
  Horses: {
    type: 'Horses',
    content: [
      {
        type: 'select',
        label: 'In which County are the horses kept?',
        value: null,
        required: true,
        name: 'county',
        options: [
          {"county_id": 30, "name": "BARINGO", "value": "BARINGO"},
          {"county_id": 36, "name": "BOMET", "value": "BOMET"},
          {"county_id": 39, "name": "BUNGOMA", "value": "BUNGOMA"},
          {"county_id": 40, "name": "BUSIA", "value": "BUSIA"},
          {"county_id": 28, "name": "ELGEYO MARAKWET", "value": "ELGEYO MARAKWET"},
          {"county_id": 14, "name": "EMBU", "value": "EMBU"},
          {"county_id": 7, "name": "GARISSA", "value": "GARISSA"},
          {"county_id": 43, "name": "HOMABAY", "value": "HOMABAY"},
          {"county_id": 11, "name": "ISIOLO", "value": "ISIOLO"},
          {"county_id": 34, "name": "KAJIADO", "value": "KAJIADO"},
          {"county_id": 37, "name": "KAKAMEGA", "value": "KAKAMEGA"},
          {"county_id": 35, "name": "KERICHO", "value": "KERICHO"},
          {"county_id": 22, "name": "KIAMBU", "value": "KIAMBU"},
          {"county_id": 3, "name": "KILIFI", "value": "KILIFI"},
          {"county_id": 20, "name": "KIRINYAGA", "value": "KIRINYAGA"},
          {"county_id": 45, "name": "KISII", "value": "KISII"},
          {"county_id": 42, "name": "KISUMU", "value": "KISUMU"},
          {"county_id": 15, "name": "KITUI", "value": "KITUI"},
          {"county_id": 2, "name": "KWALE", "value": "KWALE"},
          {"county_id": 31, "name": "LAIKIPIA", "value": "LAIKIPIA"},
          {"county_id": 5, "name": "LAMU", "value": "LAMU"},
          {"county_id": 16, "name": "MACHAKOS", "value": "MACHAKOS"},
          {"county_id": 17, "name": "MAKUENI", "value": "MAKUENI"},
          {"county_id": 9, "name": "MANDERA", "value": "MANDERA"},
          {"county_id": 10, "name": "MARSABIT", "value": "MARSABIT"},
          {"county_id": 12, "name": "MERU", "value": "MERU"},
          {"county_id": 44, "name": "MIGORI", "value": "MIGORI"},
          {"county_id": 1, "name": "MOMBASA", "value": "MOMBASA"},
          {"county_id": 21, "name": "MURANGA", "value": "MURANGA"},
          {"county_id": 47, "name": "NAIROBI", "value": "NAIROBI"},
          {"county_id": 32, "name": "NAKURU", "value": "NAKURU"},
          {"county_id": 29, "name": "NANDI", "value": "NANDI"},
          {"county_id": 33, "name": "NAROK", "value": "NAROK"},
          {"county_id": 46, "name": "NYAMIRA", "value": "NYAMIRA"},
          {"county_id": 18, "name": "NYANDARUA", "value": "NYANDARUA"},
          {"county_id": 19, "name": "NYERI", "value": "NYERI"},
          {"county_id": 25, "name": "SAMBURU", "value": "SAMBURU"},
          {"county_id": 41, "name": "SIAYA", "value": "SIAYA"},
          {"county_id": 6, "name": "TAITA TAVETA", "value": "TAITA TAVETA"},
          {"county_id": 4, "name": "TANA RIVER", "value": "TANA RIVER"},
          {"county_id": 13, "name": "THARAKA-NITHI", "value": "THARAKA-NITHI"},
          {"county_id": 26, "name": "TRANSZOIA", "value": "TRANSZOIA"},
          {"county_id": 23, "name": "TURKANA", "value": "TURKANA"},
          {"county_id": 27, "name": "UASIN GISHU", "value": "UASIN GISHU"},
          {"county_id": 38, "name": "VIHIGA", "value": "VIHIGA"},
          {"county_id": 8, "name": "WAJIR", "value": "WAJIR"},
          {"county_id": 24, "name": "WEST POKOT", "value": "WEST POKOT"}
      ]
      },
      {
        type: 'multi_select',
        name: 'breed',
        required: true,
        value: null,
        label:
          'Which type of breed  is the household currently keeping in County?',
        options: [{name: 'Horses', value: 'Horses'}],
        selected:[]
      },
  {
  structures: [],
  structures: [
    {
      label: 'Foal (less than 1 year)',
      name: 'male_foal_less_than_1yr',
      value: "0",
      required: true,
      type: 'text',
      keyboardType: 'numeric',
    },
    {
      label: 'Foal (less than 1 year)',
      name: 'female_foal_less_than_1yr',
      value: "0",
      required: true,
      type: 'text',
      keyboardType: 'numeric',
    },
    {
      label: 'Yearling (1 year or more to less than 2 years)',
      name: 'male_yearling_1yr_less_than_2yrs',
      value: "0",
      required: true,
      type: 'text',
      keyboardType: 'numeric',
    },
    {
      label: 'Yearling (1 year or more to less than 2 years)',
      name: 'female_yearling_1yr_less_than_2yrs',
      value: "0",
      required: true,
      type: 'text',
      keyboardType: 'numeric',
    },
    {
      label: 'Young stock (2 years or more to less than 4 years)	',
      name: 'male_yearling_2yr_less_than_4yrs',
      value: "0",
      required: true,
      type: 'text',
      keyboardType: 'numeric',
    },
    {
      label: ' Young stock (2 years or more to less than 4 years)	',
      name: 'female_yearling_2yr_less_than_4yrs',
      value: "0",
      required: true,
      type: 'text',
      keyboardType: 'numeric',
    },
    {
      label: 'Adult stock (more than 4 years). 		',
      name: 'male_adult_more_4yrs',
      value: "0",
      required: true,
      type: 'text',
      keyboardType: 'numeric',
    },
    {
      label: 'Adult stock (more than 4 years).',
      name: 'female_adult_more_4yrs',
      value: "0",
      required: true,
      type: 'text',
      keyboardType: 'numeric',
    },
  ],
},    
{
  type: 'select',
  name: 'Production system',
  label:
            'What is the MAIN type of livestock production system practised by the household in keeping horses?',
  options: [
            {
              name: 'Rotational grazing(paddocking)',
              value: 'Rotational grazing(paddocking)',
              code:1,
            }, 
            {
              name: 'Open grazing',
              value: 'Open grazing',
              code:2,
            },
            {
              name: 'Tethering',
              value: 'Tethering',
              code:3,
            },
            {
              name: 'Zero grazing',
              value: 'Zero grazing',
              code:4,
            },
          ]
},
{
  type: 'select',
  name: 'production system',
  label:
    'What is the MAIN type of livestock production system practised by the household in keeping guinea fowls?',
  options: [
    {
      name: 'Communal grazing',
      value: 'Communal grazing',
      code:1,
    },
    {
      name: 'Pastoral',
      value: 'Pastoral',
      code:2,
    },
    {
      name: 'Rotational grazing(paddocking)',
      value: 'Rotational grazing(paddocking)',
      code:3,
    },
    {
      name: 'Open grazing',
      value: 'Open grazing',
      code:4,
    },
    {
      name: 'tethering',
      value: 'tethering',
      code:5,
    },
  ]
},
    {
      type: 'select',
      name: 'type of feeds',
      required:true,
      label:
        'Which type of feeds is the household using in horse production?',
      options: [
        {
          name: 'Pasture',
          value: 'Pasture',
          code:1,
        },
        {
          name: 'Silage',
          value: 'Silage',
          code:2,
        },
        {
          name: 'Hay',
          value: 'Hay',
          code:3,
        },
        {
          name: 'Crop residues',
          value: 'Crop residues',
          code:4,
        },
        {
          name: 'Horse meal',
          value: 'Horse meal',
          code:5,
        },
        {
          name: 'Wheat bran',
          value: 'Wheat bran',
          code:6,
        },
        {
          name: 'Maize germ',
          value: 'Maize germ',
          code:7,
        },
        {
          name: 'Cotton seed cake',
          value: 'Cotton seed cake',
          code:8,
        },
        {
          name: 'Sunflower cake',
          value: 'Sunflower cake',
          code:9,
        },
        {
          name: 'Brewer waste',
          value: 'Brewer waste',
          code:10,
        },
        {
          name: 'Molasses',
          value: 'Molasses',
          code:11,
        },
        {
          name: 'Soyabean',
          value: 'Soyabean',
          code:12,
        },
        {
          name: 'Urban waste and garbage',
          value: 'Urban waste and garbage',
          code:13,
        },
        {
          name: 'Vitamins',
          value: 'Vitamins',
          code:14,
        },
        {
          name: 'Amino acids',
          value: 'Amino acids',
          code:15,
        },
        {
          name: 'Minerals',
          value: 'Minerals',
          code:16,
        },
      ]
    },
//there is a skip logic in main source of feed for code 2 to 7
{
type: 'select',
name: 'main source of feeds',
label:
  'What was the main source of the horse feed?',
options: [
  {
    name: 'Own farm',
    value: 'Own farm',
    code:1,
  },
  {
    name: 'Communal grazing',
    value: 'Communal grazing',
    code:2,
  },
  {
    name: 'Purchased from agrodealers',
    value: 'Purchased from agrodealers',
    code:3,
  },
  {
    name: 'Purchased from other farmers',
    value: 'Purchased from other farmers',
    code:4,
  },
  {
    name: 'Government subsidy',
    value: 'Government subsidy',
    code:5,
  },
  {
    name: 'Donation from other agencies',
    value: 'Donation from other agencies',
    code:6,
  },
  {
    name: 'Other(Specify)',
    value: 'Other(Specify)',
    code:7,
  },
]
},

{
type: 'select',
name: 'Types of on-farm forages',
label:
  'Which types of on-farm forages does the household produce in horse production?',
options: [
  {
    name: 'Natural Pastures',
    value: 'Natural Pastures',
    code:1,
  },
  {
    name: 'Improved Pastures',
    value: 'Improved Pastures',
    code:2,
  },
  {
    name: 'Crop based fodder',
    value: 'Crop based fodder',
    code:3,
  },
  {
    name: 'Non Crop fodder',
    value: 'Non Crop fodder',
    code:4,
  },
]
},
{
structures: [],
structures: [
  {
    label: 'Natural pastures',
    name: 'Area(Acres)_Natural_pastures',
    value: "0",
    required: true,
    type: 'text',
    keyboardType: 'numeric',
  },
  {
    label: 'Improved pastures',
    name: 'Area(Acres)_Improved_pastures',
    value: "0",
    required: true,
    type: 'text',
    keyboardType: 'numeric',
  },
  {
    label: 'Crop based fodder',
    name: 'Area(Acres)_Crop_based_fodder',
    value: "0",
    required: true,
    type: 'text',
    keyboardType: 'numeric',
  },
  {
    label: 'Non crop fodder',
    name: 'Area(Acres)_Non_crop_fodder',
    value: "0",
    required: true,
    type: 'text',
    keyboardType: 'numeric',
  },
  ],
},
  {
    type: 'select',
    name: 'Breeding services',
    label:
      'Does the household use any breeding services in horse production?',
    options: [
      {
        name: 'Yes',
        value: 'Yes',
        code:1,
      },
      {
        name: 'No',
        value: 'No',
        code:2,
      },
    ]
  },
  {
    type: 'select',
    name: 'Breeding methods',
    label:
      'What breeding methods does the household use in horse production?',
    options: [
      {
        name: 'Natural',
        value: 'Natural',
        code:1,
      },
      {
        name: 'Artificial insemination',
        value: 'Artificial insemination',
        code:2,
      },
      {
        name: 'Use of hormones',
        value: 'Use of hormones',
        code:3,
      },
      {
        name: 'Other(Specify)',
        value: 'Other(Specify)',
        code:4,
      },   
    ]
  },
  {
    type: 'select',
    name: 'Source of Breeding services',
    label:
      'What is the MAIN source of breeding service(s) used by the household in donkey production?',
    options: [
      {
        name: 'Goverment',
        value: 'Goverment',
        code:1,
      },
      {
        name: 'Private providers',
        value: 'Private providers',
        code:2,
      },
      {
        name: 'Community driven services',
        value: 'Community driven services',
        code:3,
      },
      {
        name: 'Other farmers',
        value: 'Other farmers',
        code:4,
      },   
      {
        name: 'Other(Specify)',
        value: 'Other(Specify)',
        code:5,
      },   
    ]
  },
  {
    type: 'select',
    name: 'Purpose',
    label:
      'What is the main purpose of keeping donkeys?',
    options: [
      {
        name: 'Local market sale',
        value: 'Local market sale',
        code:1,
      },
      {
        name: 'Export market',
        value: 'Export market',
        code:2,
      },
      {
        name: 'Racing',
        value: 'Racing',
        code:3,
      },
      {
        name: 'Tourism',
        value: 'Tourism',
        code:4,
      },
      {
        name: 'Companionship',
        value: 'Companionship',
        code:5,
      },
    ]
  }, 
]
},
};  
export {Horses_FORM};
