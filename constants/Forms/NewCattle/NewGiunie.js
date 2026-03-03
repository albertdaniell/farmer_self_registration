let NEW_GUINIE = {
  name: 'Guinea Fowl',
  herd_structure: [],

  heading: 'SECTION FN: GUINEA FOWLS',
  content: [
    //   label:
    //     'Which age categories of guinea fowls does the household currently keep in county {…}?	',
    //   type: 'multi_select',
    //   name: 'age_categories_guinea fowls',
    //   value: [],
    //   options: [
    //     {
    //       name: 'Immature',
    //       value: 'Immature',
    //       code: 1,
    //       uuid: 'Immature guinea fowls',
    //       questions: [
    //         {
    //           label: 'How many Immature guinea fowls',
    //           type: 'text',
    //           name: 'Immature_guinea_fowls',
    //           value: 0,
    //         },
    //       ],
    //     },
    //     {
    //       name: 'Mature',
    //       value: 'Mature',
    //       code: 1,
    //       uuid: 'Mature guinea fowls',
    //       questions: [
    //         {
    //           label: 'How many mature guinea fowls',
    //           type: 'text',
    //           name: 'mature_guinea_fowls',
    //           value: 0,
    //         },
    //       ],
    //     },
    //   ],
    // },

    {
      required: true,

      label:
        'What is the MAIN type of livestock production system practised by the household in keeping guinea fowls?	',
      type: 'radio',
      name: 'prod_system_guinea fowls',
      value: [],
      options: [
        {
          value: 'Extensive',
          code: '01',
          uuid: 'Extensive',
          parallel_uuid: ['Intensive', 'guinea_fowls_prod_system_others'],
        },
        {
          value: 'Intensive',
          code: '02',
          uuid: 'Intensive',
          parallel_uuid: ['Extensive', 'guinea_fowls_prod_system_others'],
        },
        {
          value: 'Other (Specify)',
          code: '03',
          uuid: 'guinea_fowls_prod_system_others',
          parallel_uuid: ['Extensive', 'Intensive'],
          questions: [
            {
              name: 'guinea_fowls_prod_system_others',
              value: '',
              label:
                'What is the other livestock production system practised by the household in keeping guinea fowls?',
              type: 'text',
            },
          ],
        },
      ],
    },
    {
      required: true,

      label:
        'Which type of feeds is the household using in guinea fowl production?',
      type: 'multi_select',
      name: 'feeds_guinea fowls',
      value: [],
      options: [
        {
          value: 'Green forage (fresh grass, leaves, vegetables)',
          code: '01',
        },
        {
          value: 'Insects',
          code: '02',
        },
        {
          value: 'Grains (maize, wheat, sorghum)',
          code: '03',
        },
        {
          value: 'Starter feed',
          code: '04',
        },
        {
          value: 'Grower feed',
          code: '05',
        },
        {
          value: 'Layer feed',
          code: '06',
        },
        {
          value: 'Vitamins',
          code: '07',
        },
        {
          value: 'Amino acids',
          code: '08',
        },
        {
          value: 'Minerals',
          code: '09',
        },
      ],
    },
    {
      required: true,

      label:
        'Does the household use any breeding services in guinea fowl production?',
      name: 'breeding_services_guinea',
      type: 'radio',
      value: [],
      options: [
        {
          name: 'Yes',
          value: 'Yes',
          uuid: 'yes_breeding_services',
          parallel_uuid: ['no_breeding_services'],
          questions: [
            {
              type: 'multi_select',
              name: 'yes_breeding_services_method',
              label:
                'What breeding methods does the household use in guinea fowl production?',
              value: [],
              options: [
                {
                  value: 'Natural',
                  code: '01',
                },
                {
                  value: 'Artificial Incubation',
                  code: '02',
                },
                {
                  value: 'Hatchery management',
                  code: '03',
                },
                {
                  value: 'Other (Specify)',
                  code: '04',
                  uuid: 'other_breeding_methods',
                  questions: [
                    {
                      name: 'other_breeding_methods',
                      type: 'text',
                      label: 'Specify Other breeding methods',
                      value: '',
                    },
                  ],
                },
              ],
            },
            {
              type: 'radio',
              value: [],
              name: 'yes_household_use_any_breeding_services_guiniea_breeding_main_source',
              label:
                'What is the MAIN source of the breeding service(s) used in guiniea production?	',
              options: [
                {
                  value: 'Government',
                  code: '01',
                  uuid: 'Government',
                  parallel_uuid: [
                    'Private providers',
                    'Community driven services',
                    'Other farmers',
                    'other_breeding_main_source',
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
                    'other_breeding_main_source',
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
                    'other_breeding_main_source',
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
                    'other_breeding_main_source',
                  ],
                },
                {
                  value: 'Other (Specify)',
                  code: '05',
                  uuid: 'other_breeding_main_source',
                  parallel_uuid: [
                    'Government',
                    'Private providers',
                    'Community driven services',
                    'Other farmers',
                  ],
                  questions: [
                    {
                      name: 'other_breeding_main_source',
                      type: 'text',
                      label: 'Specify Other breeding sources',
                      value: '',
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
          uuid: 'no_breeding_services',
          parallel_uuid: ['yes_breeding_services'],
        },
      ],
    },
    {
      type: 'multi_select',
      value: [],
      label: 'What is the purpose of keeping guinea?',
      options: [
        {
          value: 'Local market Sale',
          code: '01',
          uuid: 'local_market_sale',
          parallel_uuid: [
            'export_market',
            'egg_consumption',
            'tourism',
            'companionship',
            'meat_consumption',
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
            'egg_consumption',
            'tourism',
            'companionship',
            'meat_consumption',
            'ornamental',
            'training',
            'other_use',
          ],
        },
        {
          value: 'Egg consumption',
          code: '03',
          uuid: 'egg_consumption',
          parallel_uuid: [
            'local_market_sale',
            'export_market',
            'tourism',
            'companionship',
            'meat_consumption',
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
            'egg_consumption',
            'companionship',
            'meat_consumption',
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
            'egg_consumption',
            'tourism',
            'meat_consumption',
            'ornamental',
            'training',
            'other_use',
          ],
        },
        {
          value: 'Meat consumption',
          code: '06',
          uuid: 'meat_consumption',
          parallel_uuid: [
            'local_market_sale',
            'export_market',
            'egg_consumption',
            'tourism',
            'companionship',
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
            'egg_consumption',
            'tourism',
            'companionship',
            'meat_consumption',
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
            'egg_consumption',
            'tourism',
            'companionship',
            'meat_consumption',
            'ornamental',
            'other_use',
          ],
        },
        {
          value: 'Other',
          code: '09',
          uuid: 'other_use',
          parallel_uuid: [
            'local_market_sale',
            'export_market',
            'egg_consumption',
            'tourism',
            'companionship',
            'meat_consumption',
            'ornamental',
            'training',
          ],
          questions: [
            {
              type: 'text',
              label: 'What is the other purpose of keeping guinea?',
              value: '',
              name: 'other_purpose_guinea',
            },
          ],
        },
      ],
    },
  ],
};

export {NEW_GUINIE};
