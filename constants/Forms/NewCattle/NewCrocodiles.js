let NEW_CROCODILES_FORM = {
  name: 'Crocodiles',
  herd_structure: [],

  heading: 'SECTION FL: CROCODILES',
  content: [
    {
      label:
        'Whats is the area in square meters currently in use for crocodile farming in county {…}?',
      type: 'text',
      value: 0,
      required: true,
      name: 'area_farming_crocodile',
      keyboardType: 'numeric',
      placeholder: 'Area in M2 for farming Crocodile',
    },
    {
      label:
        'What is the MAIN type of livestock production system practised by the household in keeping crocodiles?',
      required: true,
      type: 'radio',
      value: [],
      name: 'crocodile_livestock_production_system',
      options: [
        {
          name: 'Small enclosures',
          value: 'Small enclosures',
          code: '01',
          uuid: 'Small enclosures',
          parallel_uuid: ['Small enclosures', 'Other (Specify)'],
        },
        {
          name: 'Large enclosures',
          value: 'Large enclosures',
          code: '02',
          uuid: 'Large enclosures',
          parallel_uuid: ['Small enclosures', 'Other (Specify)'],
        },
        {
          name: 'Other (Specify)',
          value: 'Other (Specify)',
          code: '03',
          uuid: 'Other (Specify)',
          parallel_uuid: ['Small enclosures', 'Large enclosures'],
          questions: [
            {
              label:
                'What is the Other MAIN type of livestock production system practised by the household in keeping crocodiles?',
              required: true,
              type: 'text',
              value: '',
              name: 'crocodile_livestock_production_system',
            },
          ],
        },
      ],
    },
    {
      label:
        'Which type of feeds is the household using in crocodile production?',
      required: true,
      type: 'multi_select',
      value: [],
      name: 'crocodile_feeds',
      options: [
        {
          name: 'Insects',
          value: 'Insects',
          code: '01',
          uuid: 'Insects',
        },
        {
          name: 'Small Fish',
          value: 'Small Fish',
          code: '02',
          uuid: 'Small Fish',
        },
        {
          name: 'Whole Animals (poultry, small mammals)',
          value: 'Whole Animals (poultry, small mammals)',
          code: '03',
          uuid: 'Whole Animals (poultry, small mammals)',
        },
        {
          name: 'Meat Cuts (Larger pieces of meat)',
          value: 'Meat Cuts (Larger pieces of meat)',
          code: '04',
          uuid: 'Meat Cuts (Larger pieces of meat)',
        },
        {
          name: 'Commercial Diets (protein, fat, vitamins, and minerals)',
          value: 'Commercial Diets (protein, fat, vitamins, and minerals)',
          code: '05',
          uuid: 'Commercial Diets (protein, fat, vitamins, and minerals)',
        },
      ],
    },
    {
      label:
        'Does the household use any breeding services in crocodile production?',
      required: true,
      type: 'radio',
      value: [],
      name: 'crocodile_breeding_services',
      options: [
        {
          name: 'Yes',
          value: 'Yes',
          code: '01',
          uuid: 'Yes_crocodile_breeding_services',
          parallel_uuid: ['No_crocodile_breeding_services'],
          questions: [
            {
              label:
                'What breeding methods does the household use in crocodile production?',
              required: true,
              type: 'multi_select',
              value: [],
              name: 'crocodile_breeding_methods',
              options: [
                {
                  name: 'Natural',
                  value: 'Natural',
                  code: '01',
                  uuid: 'Natural',
                },
                {
                  name: 'Artificial Insemination (AI) ',
                  value: 'Artificial Insemination (AI)',
                  category: 'Assisted Reproductive Technologies',
                  code: '02',
                  uuid: 'Artificial Insemination (AI)',
                },
                {
                  name: 'Semen collection (electro-ejaculation)',
                  value: 'Semen collection (electro-ejaculation)',
                  category: 'Assisted Reproductive Technologies',
                  code: '03',
                  uuid: 'Semen collection (electro-ejaculation)',
                },
                {
                  name: 'Other (Specify)',
                  value: 'Other (Specify)',
                  code: '06',
                  uuid: 'Other(Specify)',
                  questions: [
                    {
                      label:
                        'What Other breeding methods does the household use in crocodile production?',
                      required: true,
                      type: 'text',
                      value: '',
                      name: 'crocodile_other_breeding_methods',
                    },
                  ],
                },
              ],
            },
            {
              label:
                'What is the MAIN source of breeding service(s) used by the household in crocodile production?',
              required: true,
              type: 'radio',
              value: [],
              name: 'crocodile_main_source_breeding_services',
              options: [
                {
                  value: 'Govermnment',
                  code: '01',
                  uuid: 'Govermnment',
                  parallel_uuid: [
                    'Private providers',
                    'Community driven services',
                    'Other farmers',
                    'Other-(Specify) breeding services',
                  ],
                },
                {
                  value: 'Private providers',
                  code: '02',
                  uuid: 'Private providers',
                  parallel_uuid: [
                    'Govermnment',
                    'Community driven services',
                    'Other farmers',
                    'Other-(Specify) breeding services',
                  ],
                },
                {
                  value: 'Community driven services',
                  code: '03',
                  uuid: 'Community driven services',
                  parallel_uuid: [
                    'Govermnment',
                    'Private providers',
                    'Other farmers',
                    'Other-(Specify) breeding services',
                  ],
                },
                {
                  value: 'Other farmers',
                  code: '04',
                  uuid: 'Other farmers',
                  parallel_uuid: [
                    'Govermnment',
                    'Private providers',
                    'Community driven services',
                    'Other-(Specify) breeding services',
                  ],
                },
                {
                  value: 'Other (Specify)',
                  code: '04',
                  uuid: 'Other-(Specify) breeding services',
                  parallel_uuid: [
                    'Govermnment',
                    'Private providers',
                    'Community driven services',
                    'Other farmers',
                  ],
                  questions: [
                    {
                      label:
                        'What Other MAIN source of breeding service(s) used by the household in crocodile production?',
                      required: true,
                      type: 'text',
                      value: '',
                      name: 'crocodile_other_main_source_breeding_services',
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
          uuid: 'No_crocodile_breeding_services',
          parallel_uuid: ['Yes_crocodile_breeding_services'],
        },
      ],
    },
    {
      label: 'What is the main purpose of keeping crocodiles?',
      required: true,
      type: 'multi_select',
      value: [],
      options: [
        {
          value: 'Local market Sale',
          code: '01',
          uuid: 'local_market_sale',
          parallel_uuid: [
            'export_market',
            'meat_consumption',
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
            'tourism',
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
            'meat_consumption',
            'ornamental',
            'training',
            'other_use',
          ],
        },
        {
          value: 'Ornamental',
          code: '05',
          uuid: 'ornamental',
          parallel_uuid: [
            'local_market_sale',
            'export_market',
            'meat_consumption',
            'tourism',
            'training',
            'other_use',
          ],
        },
        {
          value: 'Training',
          code: '06',
          uuid: 'training',
          parallel_uuid: [
            'local_market_sale',
            'export_market',
            'meat_consumption',
            'tourism',
            'ornamental',
            'other_use',
          ],
        },
        {
          value: 'Other',
          code: '07',
          uuid: 'other_use',
          parallel_uuid: [
            'local_market_sale',
            'export_market',
            'meat_consumption',
            'tourism',
            'ornamental',
            'training',
          ],
          questions: [
            {
              type: 'text',
              label: 'What is the other purpose of keeping crocodiles?',
              value: '',
              name: 'other_purpose_crocodiles',
            },
          ],
        },
      ],
    },
  ],
};

export {NEW_CROCODILES_FORM};
