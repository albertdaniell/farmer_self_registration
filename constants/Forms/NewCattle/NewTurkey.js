import uuid from 'react-native-uuid';

let NEW_TURKEY_FORM = {
  name: 'Turkey Ducks Geese',
  herd_structure: [],

  heading: 'SECTION FH: TURKEY_DUCKS_GEESE',
  content: [
    {
      type: 'multi_select',
      required: true,
      name: 'feed_type_turkey_duck_geese',
      label:
        'Which type of feeds is the household using in turkey, duck or geese production?	',
      value: [],
      options: [
        {
          value: 'Pasture',
        },
        {
          value: 'Chick Marsh',
        },
        {
          value: 'Growers Marsh',
        },
        {
          value: 'Layers Marsh',
        },
        {
          value: 'Broiler Starter',
        },
        {
          value: 'Broiler Finisher',
        },
        {
          value: 'Cereal Grains',
        },
        {
          value: 'Swill',
        },
        {
          value: 'Urban Waste and Garbage',
        },
        {
          value: 'Vitamins',
        },
        {
          value: 'Amino Acids',
        },
        {
          value: 'Minerals',
        },
      ],
    },
    {
      type: 'multi_select',
      required: true,
      name: 'feed_main_source_turkey_duck_geese',
      label: 'What is the main source of the turkey(s), ducks or geese feed?	',
      value: [],
      options: [
        {
          name: 'Own farm',
          value: 'Own farm',
          code: '01',
          uuid: 'Own farm turkey_duck_geese turkey duck geese',
          questions: [
            {
              type: 'multi_select',
              name: 'types_of_on_farm_forages_turkey_duck_geese_feed',
              value: [],
              required: true,
              label:
                'Which types of on-farm forages does the household produce in turkey_duck_geese production?',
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
                      name: 'acreage_natural_pasture_turkey_duck_geese',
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
                      name: 'acreage_improved_pasture_turkey_duck_geese',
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
                      name: 'acreage_crop_based_fodder_turkey_duck_geese',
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
                      name: 'acreage_non_crop_fodder_turkey_duck_geese',
                      keyboardType: 'decimal-pad',
                    },
                  ],
                },
              ],
            },
          ],
        },

        {
          value: 'Purchased from agrodealers',
          code: '03',
        },
        {
          value: 'Purchased from other farmers',
          code: '04',
        },
        {
          value: 'Government Subsidy',
          code: '05',
        },
        {
          value: 'Donation from other agencies',
          code: '06',
        },
        {
          value: 'Other (Specify)',
          code: '07',
          uuid: 'Others_type_turkey_feeds',
          questions: [
            {
              label:
                'What is the other type of turkey(s), ducks or geese feed?',
              value: '',
              type: 'text',
              name: 'other_turkey_feed',
            },
          ],
        },
      ],
    },

    {
      label:
        'Does the household use any breeding services in turkey, duck and geese production?',
      required: true,
      type: 'radio',
      value: [],
      name: 'turkey_duck_geesebreeding_services',
      options: [
        {
          name: 'Yes',
          value: 'Yes',
          code: '01',
          uuid: 'Yes_turkey_duck_geesebreeding_services',
          parallel_uuid: ['No_turkey_duck_geesebreeding_services'],
          questions: [
            {
              label:
                'What breeding methods does the household use in turkey, duck and geese production?',
              required: true,
              type: 'multi_select',
              value: [],
              name: 'turkey_duck_geesebreeding_methods',
              options: [
                {
                  value: 'Natural',
                  code: '01',
                  uuid: 'Natural',
                },
                {
                  value: 'Artificial Insemination (AI)',
                  code: '02',
                  uuid: 'Artificial Insemination (AI)',
                },
                {
                  value: 'Sexing',
                  code: '03',
                  uuid: 'Sexing',
                },
                {
                  value: 'Artificial Incubation',
                  code: '04',
                  uuid: 'Artificial Incubation',
                },
                {
                  value: 'Hatchery Management',
                  code: '05',
                  uuid: 'Hatchery Management',
                },
                {
                  value: 'Other (Specify)',
                  code: '06',
                  uuid: 'Other (Specify)',
                  questions: [
                    {
                      label:
                        'What Other breeding methods does the household use in turkey, duck and geese production?',
                      required: true,
                      type: 'text',
                      value: '',
                      name: 'turkey_duck_geeseother_breeding_methods',
                    },
                  ],
                },
              ],
            },
            {
              label:
                'What is the MAIN source of breeding service(s) used by the household in turkey(s), ducks or geese production?	',
              required: true,
              type: 'radio',
              value: [],
              name: 'turkey_duck_geese_source_breeding_service',
              options: [
                {
                  value: 'Government',
                  code: '01',
                  uuid: 'Government',
                  parallel_uuid: [
                    'Private providers',
                    'Community driven services',
                    'Other farmers',
                    'Other (Specify) breeding service',
                  ],
                },
                {
                  value: 'Private providers',
                  code: '02',
                  uuid: 'Private providers',
                  parallel_uuid: [
                    'Government',
                    'Community driven services',
                    'Other farmers',
                    'Other (Specify) breeding service',
                  ],
                },
                {
                  value: 'Community driven services',
                  code: '03',
                  uuid: 'Community driven services',
                  parallel_uuid: [
                    'Government',
                    'Private providers',
                    'Other farmers',
                    'Other (Specify) breeding service',
                  ],
                },
                {
                  value: 'Other farmers',
                  code: '04',
                  uuid: 'Other farmers',
                  parallel_uuid: [
                    'Government',
                    'Private providers',
                    'Community driven services',
                    'Other (Specify) breeding service',
                  ],
                },
                {
                  value: 'Other (Specify)',
                  code: '05',
                  uuid: 'Other (Specify) breeding service',
                  parallel_uuid: [
                    'Government',
                    'Private providers',
                    'Community driven services',
                    'Other farmers',
                  ],
                  questions: [
                    {
                      label:
                        'What Other MAIN source of breeding service(s) used by the household in rabbit production?',
                      required: true,
                      type: 'text',
                      value: '',
                      name: 'rabbit_other_main_source_breeding_services',
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          name: 'No',
          value: 'No',
          code: '02',
          uuid: 'No_turkey_duck_geesebreeding_services',
          parallel_uuid: ['Yes_turkey_duck_geesebreeding_services'],
        },
      ],
    },
    {
      type: 'multi_select',
      value: [],
      label: 'What is the main purpose of keeping turkey(s), ducks or geese?',
      options: [
        {
          value: 'Local market Sale',
          code: '01',
          uuid: 'local_market_sale',
          parallel_uuid: [
            'export_market',
            'meat_consumption',
            'egg_consumption',
            'tourism',
            'ornamental',
            'training',
            'other_use',
          ],
        },
        {
          value: 'Export market',
          code: '02',
          uuid: 'export_market',
          parallel_uuid: [
            'local_market_sale',
            'meat_consumption',
            'egg_consumption',
            'tourism',
            'ornamental',
            'training',
            'other_use',
          ],
        },
        {
          value: 'Meat consumption',
          code: '03',
          uuid: 'meat_consumption',
          parallel_uuid: [
            'local_market_sale',
            'export_market',
            'egg_consumption',
            'tourism',
            'ornamental',
            'training',
            'other_use',
          ],
        },
        {
          value: 'Egg consumption',
          code: '04',
          uuid: 'egg_consumption',
          parallel_uuid: [
            'local_market_sale',
            'export_market',
            'meat_consumption',
            'tourism',
            'ornamental',
            'training',
            'other_use',
          ],
        },
        {
          value: 'Tourism',
          code: '05',
          uuid: 'tourism',
          parallel_uuid: [
            'local_market_sale',
            'export_market',
            'meat_consumption',
            'egg_consumption',
            'ornamental',
            'training',
            'other_use',
          ],
        },
        {
          value: 'Ornamental',
          code: '06',
          uuid: 'ornamental',
          parallel_uuid: [
            'local_market_sale',
            'export_market',
            'meat_consumption',
            'egg_consumption',
            'tourism',
            'training',
            'other_use',
          ],
        },
        {
          value: 'Training',
          code: '07',
          uuid: 'training',
          parallel_uuid: [
            'local_market_sale',
            'export_market',
            'meat_consumption',
            'egg_consumption',
            'tourism',
            'ornamental',
            'other_use',
          ],
        },
        {
          value: 'Other',
          code: '08',
          uuid: 'other_use',
          parallel_uuid: [
            'local_market_sale',
            'export_market',
            'meat_consumption',
            'egg_consumption',
            'tourism',
            'ornamental',
            'training',
          ],
          questions: [
            {
              type: 'text',
              label:
                'What is the other purpose of keeping turkey(s), ducks or geese?',
              value: '',
              name: 'other_purpose_turkey_duck_goose',
            },
          ],
        },
      ],
    },
  ],
};

export {NEW_TURKEY_FORM};
