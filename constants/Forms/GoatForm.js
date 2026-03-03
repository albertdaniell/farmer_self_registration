let GOAT_FORM = {
  'Dairy Goats': {
    type: 'Dairy Goats',
    content: [
      {
        type: 'select',
        label: 'In which County are the dairy goats kept?',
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
        selected: [],
        name: 'breed',
        required: true,
        label:
          'Which type of breed of Dairy Goats is the household currently keeping in county {…}?',
        options: [
          {name: 'Torgenburg', value: 'Torgenburg'},
          {name: 'Saanen', value: 'Saanen'},
          {name: 'Kenyan Alpine', value: 'Kenyan Alpine'},
        ],
      },
   
    ],
    structures:[]
  },
  'Meat Goats': {
    type: 'Meat Goats',
    content: [
      {
        type: 'select',
        label: 'In which County are the meat goats kept?',
        value: null,
        required: true,
        name: 'county',
        options:[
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
        selected: [],
        name: 'breed',
        required: true,
        value: null,
        label:
          'Which type of breed of Dairy Goats is the household currently keeping in county {…}?',
        options: [
          {name: 'Small E. A. Goat', value: 'Small E. A. Goat'},
          {name: 'Galla', value: 'Galla'},
          {name: 'Boer', value: 'Boer'},
        ],
      },
      {
        type: 'text',
        name: 'adult_female',
        label:
          'How many of the adult female Dairy Goats kept in county {…} are currently in milk (lactating)?',
        required: true,
        value: null,
        keyboardType: 'numeric',
      },
      
      {
        type: 'select',
        name: 'livestock_production',
        required: true,
        value: null,
        label:
          'What is the MAIN type of livestock production system practised by the household in keeping Dairy Goats?',
        options: [
          {
            name: 'Rotational grazing/paddocking',
            value: 'Rotational grazing/paddocking  ',
          },
          {name: 'Zero grazing ', value: 'Zero grazing'},
          {name: 'Semi zero grazing ', value: 'Semi zero grazing'},
          {name: 'Open Browsing', value: 'Open Browsing'},
          {name: 'Tethering ', value: 'Tethering'},
        ],
      },
    ],
    structures:[]
  },

  structures: [
    
    {
      label: 'How many [replace_value] male Kid (Less than 3 months)',
      name: 'male_kid_less_3_months',
      value: "0",
      required: true,
      type:"text",
      keyboardType:"numeric"
    },
    {
        label: 'How many [replace_value] female Kid (Less than 3 months)',
        name: 'female_kid_less_3_months',
      value: "0",
      required: true,
      type:"text",
      keyboardType:"numeric"
    },
    {
      label: 'How many [replace_value] male Young (3 to 7 months)	',
      name: 'male_young_btwn_3_7',
      value: "0",
      required: true,
      type:"text",
      keyboardType:"numeric"
    },
    {
        label: 'How many [replace_value] female Young (3 to 7 months)	',
        name: 'female_young_btwn_3_7',
      value: "0",
      required: true,
      type:"text",
      keyboardType:"numeric"
    },
    {
      label: 'How many [replace_value] male Adult (above 7 months)',
      name: 'male_above_7_months',
      value: "0",
      required: true,
      type:"text",
      keyboardType:"numeric"
    },
    {
      label: 'How many [replace_value] female Adult (above 7 months)',
      name: 'female_above_7_months',
      value: "0",
      required: true,
      type:"text",
      keyboardType:"numeric"
    },
  
],
};

export {GOAT_FORM}
