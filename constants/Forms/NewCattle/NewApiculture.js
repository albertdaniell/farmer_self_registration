import uuid from 'react-native-uuid';

let NEW_APICULTURE = {
  name: 'Apiculture',
  herd_structure: [],

  heading: 'SECTION FK: APICULTURE',
  content: [
    {
      type: 'multi_select',
      name: '',
      required: true,
      label: 'Which feed type is the household using in bee production?	',
      options: [
        {name: 'Bee Forages', value: 'Bee Forages', code: '01'},
        {name: 'Sugar Syrup', value: 'Sugar Syrup', code: '02'},
        {name: 'Pollen', value: 'Pollen', code: '03'},
        {
          name: 'Other (Specify)',
          value: 'Other (Specify)',
          code: '04',
          uuid: 'Other (Specify) feed',
          questions: [
            {
              type: 'text',
              name: 'other_feed_type',
              value: '',
              label:
                'Which other feed type is the household using in bee production?',
            },
          ],
        },
        {name: 'None', value: 'None', code: '05'},
      ],
      value: [],
    },
    {
      type: 'radio',
      label: 'Does the household use any breeding services in bee production?',
      value: [],
      required: true,
      name: 'household_use_any_breeding_services_bee',
      options: [
        {
          name: 'Yes',
          value: 'Yes',
          code: 1,
          uuid: 'yes_household_use_any_breeding_services_bee',
          parallel_uuid: ['no_household_use_any_breeding_services_bee'],
          questions: [
            {
              label:
                'What breeding methods does the household use in bee production?',
              type: 'multi_select',
              name: 'yes_household_use_any_breeding_services_bee_breeding_method',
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
                  name: 'Queen Rearing',
                  value: 'Queen Rearing',
                  code: '03',
                },

                {
                  name: 'Other (Specify)',
                  value: 'Other (Specify)',
                  code: '04',
                  uuid: uuid.v4(),
                  questions: [
                    {
                      name: 'breeding_services_bee_other',
                      value: '',
                      label:
                        'What other breeding services in bee production does the household use?',
                      type: 'text',
                    },
                  ],
                },
              ],
            },
            {
              type: 'select',
              value: [],
              name: 'yes_household_use_any_breeding_services_bee_breeding_main_source',
              label:
                'What is the MAIN source of the breeding service(s) used in bee production?	',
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
                  uuid: uuid.v4(),
                  questions: [
                    {
                      name: 'breeding_sources_bee_other',
                      value: '',
                      label:
                        'What other breeding sources in bee production does the household use?',
                      type: 'text',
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
          code: 2,
          parallel_uuid: ['yes_household_use_any_breeding_services_bee'],
          uuid: 'no_household_use_any_breeding_services_bee',
        },
      ],
    },
    {
      label: 'What is the main purpose of keeping bees?',
      type: 'multi_select',
      required: true,
      options: [
        {
          name: 'Products for Local market Sale',
          value: 'Products for Local market Sale',
          code: '01',
          uuid: 'local_market_sale',
          parallel_uuid: [
            'export_market',
            'home_consumption',
            'pollination',
            'bees_local_sale',
            'ornamental',
            'training',
          ],
        },
        {
          name: 'Products for Export market',
          value: 'Products for Export market',
          code: '02',
          uuid: 'export_market',
          parallel_uuid: [
            'local_market_sale',
            'home_consumption',
            'pollination',
            'bees_local_sale',
            'ornamental',
            'training',
          ],
        },
        {
          name: 'Products for Home consumption',
          value: 'Products for Home consumption',
          code: '03',
          uuid: 'home_consumption',
          parallel_uuid: [
            'local_market_sale',
            'export_market',
            'pollination',
            'bees_local_sale',
            'ornamental',
            'training',
          ],
        },
        {
          name: 'Pollination services',
          value: 'Pollination services',
          code: '04',
          uuid: 'pollination',
          parallel_uuid: [
            'local_market_sale',
            'export_market',
            'home_consumption',
            'bees_local_sale',
            'ornamental',
            'training',
          ],
        },
        {
          name: 'Bees for local market sale',
          value: 'Bees for local market sale',
          code: '05',
          uuid: 'bees_local_sale',
          parallel_uuid: [
            'local_market_sale',
            'export_market',
            'home_consumption',
            'pollination',
            'ornamental',
            'training',
          ],
        },
        {
          name: 'Ornamental',
          value: 'Ornamental',
          code: '06',
          uuid: 'ornamental',
          parallel_uuid: [
            'local_market_sale',
            'export_market',
            'home_consumption',
            'pollination',
            'bees_local_sale',
            'training',
          ],
        },
        {
          name: 'Training',
          value: 'Training',
          code: '07',
          uuid: 'training',
          parallel_uuid: [
            'local_market_sale',
            'export_market',
            'home_consumption',
            'pollination',
            'bees_local_sale',
            'ornamental',
          ],
        },
      ],
      value: [],
      name: 'main_purpose_bee_keeping',
    },

    {
      related_questions: [],
      type: 'multi_select',
      label:
        'What are the main types of Apiculture farming tools, equipment, and machinery in use?',
      value: [],
      required: true,
      name: 'api_farming_tools',
      options: [
        {
          name: 'Modern bee hives',
          value: 'Modern bee hives',
          code: 'K',
          uuid: uuid.v4(),
          questions: [
            {
              option_code: 'K',
              label: 'How many Modern bee hives do you have?',
              name: 'modern_bee_hives_number',
              value: 0,
              keyboardType: 'numeric',
              required: true,
              type: 'text',
            },
          ],
        },
        {
          name: 'Traditional bee hives',
          value: 'Traditional bee hives',
          code: 'L',
          uuid: uuid.v4(),
          questions: [
            {
              option_code: 'L',
              label: 'How many Traditional bee hives do you have?',
              name: 'traditional_bee_hives_number',
              value: 0,
              keyboardType: 'numeric',
              required: true,
              type: 'text',
            },
          ],
        },
        {
          name: 'Hive tool',
          value: 'Hive tool',
          code: 'M',
          uuid: uuid.v4(),
          questions: [
            {
              option_code: 'M',
              label: 'How many Hive tools do you have?',
              name: 'hive_tool_number',
              value: 0,
              keyboardType: 'numeric',
              required: true,
              type: 'text',
            },
          ],
        },
        {
          name: 'Bee brush',
          value: 'Bee brush',
          code: 'N',
          uuid: uuid.v4(),
          questions: [
            {
              option_code: 'N',
              label: 'How many Bee brushes do you have?',
              name: 'bee_brush_number',
              value: 0,
              keyboardType: 'numeric',
              required: true,
              type: 'text',
            },
          ],
        },
        {
          name: 'Honey strainer',
          value: 'Honey strainer',
          code: 'O',
          uuid: uuid.v4(),
          questions: [
            {
              option_code: 'O',
              label: 'How many Honey strainers do you have?',
              name: 'honey_strainer_number',
              value: 0,
              keyboardType: 'numeric',
              required: true,
              type: 'text',
            },
          ],
        },
        {
          name: 'Frame grip',
          value: 'Frame grip',
          code: 'P',
          uuid: uuid.v4(),
          questions: [
            {
              option_code: 'P',
              label: 'How many Frame grips do you have?',
              name: 'frame_grip_number',
              value: 0,
              keyboardType: 'numeric',
              required: true,
              type: 'text',
            },
          ],
        },
        {
          name: 'Queen excluder',
          value: 'Queen excluder',
          code: 'Q',
          uuid: uuid.v4(),
          questions: [
            {
              option_code: 'Q',
              label: 'How many Queen excluders do you have?',
              name: 'queen_excluder_number',
              value: 0,
              keyboardType: 'numeric',
              required: true,
              type: 'text',
            },
          ],
        },
        {
          name: 'Centrifuge',
          value: 'Centrifuge',
          code: 'R',
          uuid: uuid.v4(),
          questions: [
            {
              option_code: 'R',
              label: 'How many Centrifuges do you have?',
              name: 'centrifuge_number',
              value: 0,
              keyboardType: 'numeric',
              required: true,
              type: 'text',
            },
          ],
        },
        {
          name: 'Others (specify)',
          value: 'Others (specify)',
          code: 'S',
          uuid: uuid.v4(),
          questions: [
            {
              option_code: 'S',
              label: 'Please specify name of other apiculture equipment',
              name: 'other_apiculture_equipment_specify',
              value: '',
              required: true,
              type: 'text',
            },
            {
              option_code: 'S',
              label: 'Please specify their quantity.',
              name: 'other_equipment_specify',
              value: '',
              required: true,
              type: 'text',
              keyboardType: 'numeric',
            },
          ],
        },
      ],
    },
  ],
};

export {NEW_APICULTURE};
