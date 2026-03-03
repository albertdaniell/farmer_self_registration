import uuid from 'react-native-uuid';

let NEW_HORSES_FORM = {
  name: 'Horses',
  herd_structure: [],

  heading: 'SECTION FF: HORSES',
  content: [
    {
      label:
        'What is the MAIN type of livestock production system practised by the household in keeping horses?	',
      value: [],
      type: 'select',
      name: 'production_system_horse',

      uuid: uuid.v4(),
      options: [
        {
          name: 'Rotational grazing (paddocking)',
          value: 'Rotational grazing (paddocking)',
          code: '01',
        },
        {
          name: 'Open Grazing',
          value: 'Open Grazing',
          code: '02',
        },
        {
          name: 'Tethering',
          value: 'Tethering',
          code: '03',
        },
        {
          name: 'Zero Grazing',
          value: 'Zero Grazing',
          code: '04',
        },
      ],
    },
    {
      type: 'multi_select',
      name: 'feeds_horse',
      value: [],
      required: true,
      label: 'Which type of feeds is the household using in horse?',
      selected: [],
      options: [
        {
          name: 'Pasture',
          value: 'Pasture',
          code: '01',
        },
        {
          name: 'Silage',
          value: 'Silage',
          code: '02',
        },
        {
          name: 'Hay',
          value: 'Hay',
          code: '03',
        },
        {
          name: 'Crop residues',
          value: 'Crop residues',
          code: '04',
        },
        {
          name: 'Horse Meal',
          value: 'Horse Meal',
          code: '05',
        },
        {
          name: 'Wheat bran',
          value: 'Wheat bran',
          code: '06',
        },
        {
          name: 'Maize germ',
          value: 'Maize germ',
          code: '07',
        },
        {
          name: 'Cotton seed cake',
          value: 'Cotton seed cake',
          code: '08',
        },
        {
          name: 'Sunflower cake',
          value: 'Sunflower cake',
          code: '09',
        },
        {
          name: 'Brewer’s waste',
          value: 'Brewer’s waste',
          code: '10',
        },
        {
          name: 'Molasses',
          value: 'Molasses',
          code: '11',
        },
        {
          name: 'Soyabean',
          value: 'Soyabean',
          code: '12',
        },
        {
          name: 'Urban Waste and garbage',
          value: 'Urban Waste and garbage',
          code: '13',
        },
        {
          name: 'Vitamins',
          value: 'Vitamins',
          code: '14',
        },
        {
          name: 'Amino acids',
          value: 'Amino acids',
          code: '15',
        },
        {
          name: 'Minerals',
          value: 'Minerals',
          code: '16',
        },
      ],
    },
    {
      type: 'multi_select',
      name: 'source_horse_feed',
      value: [],
      required: true,
      label: 'What is the MAIN source of the horse feed?',
      options: [
        {
          name: 'Own farm',
          value: 'Own farm',
          code: '01',
          uuid: 'Own farm horse feed',
          questions: [
            {
              type: 'multi_select',
              name: 'types_of_on_farm_forages_horse_feed',
              value: [],
              required: true,
              label:
                'Which types of on-farm forages does the household produce in horse production?',
              options: [
                {
                  name: 'Natural Pastures',
                  value: 'Natural Pastures',
                  code: '01',
                  uuid: uuid.v4(),
                  questions: [
                    {
                      type: 'text',
                      label:
                        'What is the area in acres under Natural Pastures forage produced?',
                      value: 0,
                      name: 'acreage_natural_pasture_horse',
                      keyboardType: 'decimal-pad',
                    },
                  ],
                },
                {
                  name: 'Improved Pastures',
                  value: 'Improved Pastures',
                  code: '02',
                  uuid: uuid.v4(),
                  questions: [
                    {
                      type: 'text',
                      label:
                        'What is the area in acres under Improved Pastures forage produced?',
                      value: 0,
                      name: 'acreage_improved_pasture_horse',
                      keyboardType: 'decimal-pad',
                    },
                  ],
                },
                {
                  name: 'Crop Based Fodder',
                  value: 'Crop Based Fodder',
                  code: '03',
                  uuid: uuid.v4(),
                  questions: [
                    {
                      type: 'text',
                      label:
                        'What is the area in acres under Crop Based Fodder forage produced?',
                      value: 0,
                      name: 'acreage_crop_based_fodder_horse',
                      keyboardType: 'decimal-pad',
                    },
                  ],
                },
                {
                  name: 'Non Crop Fodder',
                  value: 'Non Crop Fodder',
                  code: '04',
                  uuid: uuid.v4(),
                  questions: [
                    {
                      type: 'text',
                      label:
                        'What is the area in acres under Non Crop Fodder forage produced?',
                      value: 0,
                      name: 'acreage_non_crop_fodder_horse',
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          name: 'Communal Grazing',
          value: 'Communal Grazing',
          code: '02',
        },
        {
          name: 'Purchased from agrodealers',
          value: 'Purchased from agrodealers',
          code: '03',
        },
        {
          name: 'Purchased from other farmers',
          value: 'Purchased from other farmers',
          code: '04',
        },
        {
          name: 'Government Subsidy',
          value: 'Government Subsidy',
          code: '05',
        },
        {
          name: 'Donation from other agencies',
          value: 'Donation from other agencies',
          code: '06',
        },
        {
          name: 'Other (Specify)',
          value: 'Other (Specify)',
          code: '07',
          uuid: 'other_horse_feed_type',
          questions: [
            {
              type: 'text',
              label: 'What is the other type of horse feed',
              value: '',
              name: 'other_horse_feed',
            },
          ],
        },
      ],
    },

    {
      type: 'radio',
      label:
        'Does the household use any breeding services in horse production?',
      value: [],
      required: true,
      name: 'household_use_any_breeding_services_horse',
      options: [
        {
          name: 'Yes',
          value: 'Yes',
          code: 1,
          uuid: 'yes_household_use_any_breeding_services_horse',
          parallel_uuid: ['no_household_use_any_breeding_services_horse'],
          questions: [
            {
              label:
                'What breeding methods does the household use in horse production?',
              type: 'multi_select',
              name: 'yes_household_use_any_breeding_services_horse_breeding_method',
              value: [],
              options: [
                {
                  name: 'Natural',
                  value: 'Natural',
                  code: '01',
                },
                {
                  name: 'Artificial Insemination (AI)',
                  value: 'Artificial Insemination (AI)',
                  code: '02',
                },
                {
                  name: 'Use of Homones',
                  value: 'Use of Homones',
                  code: '03',
                },
                // {
                //   name: 'Embryo Transfer',
                //   value: 'Embryo Transfer',
                //   code: '04',
                // },
                // {
                //   name: 'Sexed Semen',
                //   value: 'Sexed Semen',
                //   code: '05',
                // },
                {
                  name: 'Other (Specify)',
                  value: 'Other (Specify)',
                  code: '06',
                  uuid: uuid.v4(),
                  questions: [
                    {
                      name: 'breeding_services_horse_other',
                      value: '',
                      label:
                        'What other breeding services in horse production does the household use?',
                      type: 'text',
                    },
                  ],
                },
              ],
            },
            {
              type: 'select',
              value: [],
              name: 'yes_household_use_any_breeding_services_horse_breeding_main_source',
              label:
                'What is the MAIN source of the breeding service(s) used in horse production?	',
              options: [
                {
                  name: 'Government',
                  value: 'Government',
                  code: '01',
                },
                {
                  name: 'Private providers',
                  value: 'Private providers',
                  code: '02',
                },
                {
                  name: 'Community driven services',
                  value: 'Community driven services',
                  code: '03',
                },
                {
                  name: 'Other farmers',
                  value: 'Other farmers',
                  code: '04',
                },
                {
                  name: 'Other (Specify)',
                  value: 'Other (Specify)',
                  code: '05',
                },
              ],
            },
          ],
        },
        {
          name: 'No',
          value: 'No',
          code: 2,
          parallel_uuid: ['yes_household_use_any_breeding_services_horse'],
          uuid: 'no_household_use_any_breeding_services_horse',
        },
      ],
    },

    {
      type: 'multi_select',
      value: [],
      label: 'What is the main purpose of keeping horse?',
      options: [
        {
          value: 'Local market Sale',
          code: '01',
          uuid: 'local_market_sale',
          parallel_uuid: [
            'export_market',
            'racing',
            'tourism',
            'companionship',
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
            'racing',
            'tourism',
            'companionship',
            'ornamental',
            'training',
            'other_use',
          ],
        },
        {
          value: 'Racing',
          code: '03',
          uuid: 'racing',
          parallel_uuid: [
            'local_market_sale',
            'export_market',
            'tourism',
            'companionship',
            'ornamental',
            'training',
            'other_use',
          ],
        },
        {
          value: 'Tourism',
          code: '04',
          uuid: 'tourism',
          parallel_uuid: [
            'local_market_sale',
            'export_market',
            'racing',
            'companionship',
            'ornamental',
            'training',
            'other_use',
          ],
        },
        {
          value: 'Companionship',
          code: '05',
          uuid: 'companionship',
          parallel_uuid: [
            'local_market_sale',
            'export_market',
            'racing',
            'tourism',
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
            'racing',
            'tourism',
            'companionship',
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
            'racing',
            'tourism',
            'companionship',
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
            'racing',
            'tourism',
            'companionship',
            'ornamental',
            'training',
          ],
          questions: [
            {
              type: 'text',
              label: 'What is the other purpose of keeping horse?',
              value: '',
              name: 'other_purpose_horse',
            },
          ],
        },
      ],
    },
  ],
};

export {NEW_HORSES_FORM};
