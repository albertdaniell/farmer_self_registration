import uuid from 'react-native-uuid';

let NEW_DONKEY = {
  name: 'Donkeys',
  herd_structure:[],

  heading:"SECTION FE: DONKEYS",
  content: [
   
    {
      required:true,

      label:
        'What is the MAIN type of livestock production system practised by the household in keeping donkeys?	',
      value: [],
      type: 'radio',
      name: 'production_system_donkey',

      uuid: uuid.v4(),
      options: [
        {name: 'Communal grazing', value: 'Communal grazing', code: '01'},
        {name: 'Pastoral', value: 'Pastoral', code: '02'},
        {
          name: 'Rotational grazing (paddocking)',
          value: 'Rotational grazing (paddocking)',
          code: '03',
        },
        {name: 'Open Grazing', value: 'Open Grazing', code: '04'},
        {name: 'Tethering', value: 'Tethering', code: '05'},
      ],
    },
    {
      type: 'multi_select',
      name: 'feeds_donkey',
      value: [],
      required: true,
      label: 'Which type of feeds is the household using in donkey?',
      selected: [],
      options: [
        {name: 'Pasture', value: 'Pasture', code: '01'},
        {name: 'Hay', value: 'Hay', code: '02'},
        {name: 'Crop residues', value: 'Crop residues', code: '03'},
        {name: 'Wheat bran', value: 'Wheat bran', code: '04'},
        {name: 'Maize germ', value: 'Maize germ', code: '05'},
        {name: 'Cotton seed cake', value: 'Cotton seed cake', code: '06'},
        {name: 'Sunflower cake', value: 'Sunflower cake', code: '07'},
        {name: 'Molasses', value: 'Molasses', code: '08'},
        {
          name: 'Urban Waste and garbage',
          value: 'Urban Waste and garbage',
          code: '09',
        },
        {name: 'Vitamins', value: 'Vitamins', code: '10'},
        {name: 'Amino acids', value: 'Amino acids', code: '11'},
        {name: 'Minerals', value: 'Minerals', code: '12'},
      ],
    },
    {
      type: 'multi_select',
      name: 'source_donkey_feed',
      value: [],
      required: true,
      label: 'What is the MAIN source of the donkey feed?',
      options: [
        {
          name: 'Own farm',
          value: 'Own farm',
          code: '01',
          uuid: 'Own farm donkey feed',
          questions: [
            {
              type: 'multi_select',
              value: [],
              required: true,
              label:
                'Which types of on-farm forages does the household produce in donkey production?',
              options: [
                {
                  value: 'Natural Pastures',
                  code: '01',
                  uuid: uuid.v4(),
                  questions: [
                    {
                      type: 'text',
                      label:
                        'What is the area in acres under Natural Pastures forage produced?',
                      value: 0,
                      name: 'acreage_natural_pasture_donkey',
                      keyboardType: 'decimal-pad',
                    },
                  ],
                },
                {
                  value: 'Improved Pastures',
                  code: '02',
                  uuid: uuid.v4(),
                  questions: [
                    {
                      type: 'text',
                      label:
                        'What is the area in acres under Improved Pastures forage produced?',
                      value: 0,
                      name: 'acreage_improved_pasture_donkey',
                      keyboardType: 'decimal-pad',
                    },
                  ],
                },
                {
                  value: 'Crop Based Fodder',
                  code: '03',
                  uuid: uuid.v4(),
                  questions: [
                    {
                      type: 'text',
                      label:
                        'What is the area in acres under Crop Based Fodder forage produced?',
                      value: 0,
                      name: 'acreage_crop_based_fodder_donkey',
                      keyboardType: 'decimal-pad',
                    },
                  ],
                },
                {
                  value: 'Non Crop Fodder',
                  code: '04',
                  uuid: uuid.v4(),
                  questions: [
                    {
                      type: 'text',
                      label:
                        'What is the area in acres under Non Crop Fodder forage produced?',
                      value: 0,
                      name: 'acreage_non_crop_fodder_donkey',
                      keyboardType: 'decimal-pad',
                    },
                  ],
                },
              ],
            },
          ],
        },
        { value: 'Communal Grazing', code: '02'},
        {
          value: 'Purchased from agrodealers',
          code: '03',
        },
        {
          value: 'Purchased from other farmers',
          code: '04',
        },
        {name: 'Government Subsidy', value: 'Government Subsidy', code: '05'},
        {
          value: 'Donation from other agencies',
          code: '06',
        },
        {
          value: 'Other (Specify)',
          code: '06',
          uuid: 'other_donkey_feed_type',
          questions: [
            {
              type: 'text',
              label: 'What is the other type of donkey feed',
              value: '',
              name: 'other_donkey_feed',
            },
          ],
        },
      ],
    },
    {
      type: 'radio',
      label:
        'Does the household use any breeding services in donkey production?',
      value: [],
      required: true,
      name: 'household_use_any_breeding_services_donkey',
      options: [
        {
          name: 'Yes',
          value: 'Yes',
          code: 1,
          uuid: 'yes_household_use_any_breeding_services_donkey',
          parallel_uuid: ['no_household_use_any_breeding_services_donkey'],
          questions: [
            {
              label:
                'What breeding methods does the household use in donkey production?',
              type: 'multi_select',
              name: 'yes_household_use_any_breeding_services_donkey_breeding_method',
              value: [],
              options: [
                {
                  value: 'Natural',
                  code: '01',
                },
                {
                  value: 'Artificial Insemination (AI)',
                  code: '02',
                },

                {
                  value: 'Embryo Transfer',
                  code: '03',
                },

                {
                  value: 'Other (Specify)',
                  code: '04',
                  uuid: uuid.v4(),
                  questions: [
                    {
                      name: 'breeding_services_donkey_other',
                      value: '',
                      label:
                        'What other breeding services in donkey production does the household use?',
                      type: 'text',
                    },
                  ],
                },
              ],
            },
            {
              type: 'radio',
              value: [],
              name: 'yes_household_use_any_breeding_services_donkey_breeding_main_source',
              label:
                'What is the MAIN source of the breeding service(s) used in donkey production?	',
              options: [
                {
                  value: "Government",
                  code: "01",
                  uuid: "Government",
                  parallel_uuid: [
                    "Private providers",
                    "Community driven services",
                    "Other farmers",
                    "Other (Specify)",
                  ],
                },
                {
                  value: "Private providers",
                  code: "02",
                  uuid: "Private providers",
                  parallel_uuid: [
                    "Government",
                    "Community driven services",
                    "Other farmers",
                    "Other (Specify)",
                  ],
                },
                {
                  value: "Community driven services",
                  code: "03",
                  uuid: "Community driven services",
                  parallel_uuid: [
                    "Government",
                    "Private providers",
                    "Other farmers",
                    "Other (Specify)",
                  ],
                },
                {
                  value: "Other farmers",
                  code: "04",
                  uuid: "Other farmers",
                  parallel_uuid: [
                    "Government",
                    "Private providers",
                    "Community driven services",
                    "Other (Specify)",
                  ],
                },
                {
                  value: "Other (Specify)",
                  code: "05",
                  uuid: "Other (Specify)",
                  parallel_uuid: [
                    "Government",
                    "Private providers",
                    "Community driven services",
                    "Other farmers",
                  ],
                  questions:
                  [ {
                    type: 'text',
                    label: 'Name the Other Donkey Production Breeding Service Provider',
                    value: '',
                    placeholder: 'Specify service provider',
                  },]
                },
              ]
            },
          ],
        },
        {
          name: 'No',
          value: 'No',
          code: 2,
          parallel_uuid: ['yes_household_use_any_breeding_services_donkey'],
          uuid: 'no_household_use_any_breeding_services_donkey',
        },
      ],
    },
    {
      "required": true,
      "type": "multi_select",
      "value": [],
      "label": "What is the purpose of keeping donkey?",
      "options": [
        {
          "value": "Local market Sale",
          "code": "01",
          "uuid": "local_market_sale",
          "parallel_uuid": ["tourism", "draught", "ornamental", "training", "other_use"]
        },
        {
          "value": "Tourism",
          "code": "02",
          "uuid": "tourism",
          "parallel_uuid": ["local_market_sale", "draught", "ornamental", "training", "other_use"]
        },
        {
          "value": "Draught",
          "code": "03",
          "uuid": "draught",
          "parallel_uuid": ["local_market_sale", "tourism", "ornamental", "training", "other_use"]
        },
        {
          "value": "Ornamental",
          "code": "04",
          "uuid": "ornamental",
          "parallel_uuid": ["local_market_sale", "tourism", "draught", "training", "other_use"]
        },
        {
          "value": "Training",
          "code": "05",
          "uuid": "training",
          "parallel_uuid": ["local_market_sale", "tourism", "draught", "ornamental", "other_use"]
        },
        {
          "value": "Other",
          "code": "06",
          "uuid": "other_use",
          "parallel_uuid": ["local_market_sale", "tourism", "draught", "ornamental", "training"],
          "questions": [
            {
              "type": "text",
              "label": "What is the other purpose of keeping donkey?",
              "value": "",
              "name": "other_purpose_donkey"
            }
          ]
        }
      ]
    }
  ],
};

export {NEW_DONKEY};
