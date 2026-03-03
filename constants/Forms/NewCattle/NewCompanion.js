import uuid from 'react-native-uuid';

let NEW_COMPANION_ANIMAL = {
  name: 'Companion Animals',
  herd_structure: [],

  heading: 'SECTION FO: COMPANION ANIMALS',
  content: [
    {
      required: true,
      label:
        'What is the MAIN type of livestock production system practised by the household in keeping companion animals?',
      type: 'radio',
      name: 'type_production_system_companion_animals',
      value: [],
      options: [
        {
          name: 'Indoors',
          value: 'Indoors',
          uuid: 'prod_system_indoors',
          parallel_uuid: ['prod_system_outdoors', 'prod_system_others'],
        },
        {
          name: 'Outdoors',
          value: 'Outdoors',
          uuid: 'prod_system_outdoors',
          parallel_uuid: ['prod_system_indoors', 'prod_system_others'],
        },
        {
          name: 'Others (Specify)',
          value: 'Others (Specify)',
          uuid: 'prod_system_others',
          parallel_uuid: ['prod_system_indoors', 'prod_system_outdoors'],
          questions: [
            {
              type: 'text',
              name: 'prod_system_others',
              label:
                'What is the other type of livestock production system practised by the household in keeping companion animals?',
              value: '',
            },
          ],
        },
      ],
    },
    {
      label:
        'Which type of feeds is the household using in keeping companion animals?	',
      type: 'multi_select',
      name: 'feed_companion_animals',
      value: [],
      required: true,
      options: [
        {
          name: 'Dry commercial pet food (dog/cat meal)',
          value: 'Dry commercial pet food (dog/cat meal)',
          code: '01',
        },
        {
          name: 'Wet commercial pet food (canned or pouched)',
          value: 'Wet commercial pet food (canned or pouched)',
          code: '02',
        },
        {
          name: 'Raw Food (raw meat, bones, organs)',
          value: 'Raw Food (raw meat, bones, organs)',
          code: '03',
        },
        {name: 'Homemade Diets', value: 'Homemade Diets', code: '04'},
        {
          name: 'Supplements/additives',
          value: 'Supplements/additives',
          code: '05',
        },
        {name: 'Vitamins', value: 'Vitamins', code: '06'},
        {name: 'Minerals', value: 'Minerals', code: '07'},
      ],
    },
    {
      type: 'radio',
      label:
        'Does the household use any breeding services in companion_animals production?',
      value: [],
      required: true,
      name: 'household_use_any_breeding_services_companion_animals',
      options: [
        {
          name: 'Yes',
          value: 'Yes',
          code: 1,
          uuid: 'yes_household_use_any_breeding_services_companion_animals',
          parallel_uuid: [
            'no_household_use_any_breeding_services_companion_animals',
          ],
          questions: [
            {
              label:
                'What breeding methods does the household use in companion animals production?',
              type: 'multi_select',
              name: 'yes_household_use_any_breeding_services_companion_animals_breeding_method',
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

                {
                  name: 'Other (Specify)',
                  value: 'Other (Specify)',
                  code: '06',
                  uuid: uuid.v4(),
                  questions: [
                    {
                      name: 'breeding_services_companion_animals_other',
                      value: '',
                      label:
                        'What other breeding services in companion_animals production does the household use?',
                      type: 'text',
                    },
                  ],
                },
              ],
            },
            {
              type: 'radio',
              value: [],
              name: 'yes_household_use_any_breeding_services_companion_animals_breeding_main_source',
              label:
                'What is the MAIN source of the breeding service(s) used in companion_animals production?	',
              options: [
                {
                  value: 'Government',
                  code: '01',
                },
                {
                  value: 'Private providers',
                  code: '02',
                },
                {
                  value: 'Community driven services',
                  code: '03',
                },
                {
                  value: 'Other farmers',
                  code: '04',
                },
                {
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
          parallel_uuid: [
            'yes_household_use_any_breeding_services_companion_animals',
          ],
          uuid: 'no_household_use_any_breeding_services_companion_animals',
        },
      ],
    },
    {
      type: 'multi_select',
      value: [],
      name: 'main_purpose_of_keeping_companion_animals',
      label: 'What is the purpose of keeping companion animals?',
      options: [
        {
          value: 'Local market Sale',
          code: '01',
          uuid: 'local_market_sale',
          parallel_uuid: [
            'export_market',
            'companionship',
            'security',
            'breeding',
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
            'companionship',
            'security',
            'breeding',
            'ornamental',
            'training',
            'other_use',
          ],
        },
        {
          value: 'Companionship',
          code: '03',
          uuid: 'companionship',
          parallel_uuid: [
            'local_market_sale',
            'export_market',
            'security',
            'breeding',
            'ornamental',
            'training',
            'other_use',
          ],
        },
        {
          value: 'Security',
          code: '04',
          uuid: 'security',
          parallel_uuid: [
            'local_market_sale',
            'export_market',
            'companionship',
            'breeding',
            'ornamental',
            'training',
            'other_use',
          ],
        },
        {
          value: 'Breeding',
          code: '05',
          uuid: 'breeding',
          parallel_uuid: [
            'local_market_sale',
            'export_market',
            'companionship',
            'security',
            'ornamental',
            'training',
            'other_use',
          ],
        },
        {
          value: 'Ornamental',
          code: '07',
          uuid: 'ornamental',
          parallel_uuid: [
            'local_market_sale',
            'export_market',
            'companionship',
            'security',
            'breeding',
            'training',
            'other_use',
          ],
        },
        {
          value: 'Training',
          code: '08',
          uuid: 'training',
          parallel_uuid: [
            'local_market_sale',
            'export_market',
            'companionship',
            'security',
            'breeding',
            'ornamental',
            'other_use',
          ],
        },
        {
          value: 'Other',
          code: '06',
          uuid: 'other_use',
          parallel_uuid: [
            'local_market_sale',
            'export_market',
            'companionship',
            'security',
            'breeding',
            'ornamental',
            'training',
          ],
          questions: [
            {
              type: 'text',
              label: 'What is the other purpose of keeping companion animals?',
              name: 'other_purpose_companion_animals',
              value: '',
            },
          ],
        },
      ],
    },
  ],
};

export {NEW_COMPANION_ANIMAL};
