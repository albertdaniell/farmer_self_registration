let NEW_RABBIT_FORM = {
  name: 'Rabbits',
  herd_structure: [],

  heading: 'SECTION FI: RABBITS',
  content: [
    {
      label:
        'What is the MAIN type of livestock production system practised by the household in keeping rabbits?',
      required: true,
      type: 'radio',
      value: [],
      name: 'rabbit_livestock_production_system',
      options: [
        {
          name: 'Cage system',
          value: 'Cage system',
          code: '01',
          uuid: 'Cage system',
        },
        {
          name: 'Slatted floor',
          value: 'Slatted floor',
          code: '02',
          uuid: 'Slatted floor',
        },
      ],
    },
    {
      label: 'Which type of feeds is the household using in rabbit production?',
      required: true,
      type: 'multi_select',
      value: [],
      name: 'rabbit_feeds',
      options: [
        {
          name: 'Forages (Weeds)',
          value: 'Forages (Weeds)',
          code: '01',
          uuid: 'Forages (Weeds)',
        },
        {
          name: 'Rabbit Pellets',
          value: 'Rabbit Pellets',
          category: 'Components',
          code: '02',
          uuid: 'Rabbit Pellets',
        },
        {
          name: 'Vitamins',
          value: 'Vitamins',
          category: 'Supplements/additives',
          code: '03',
          uuid: 'Vitamins',
        },
        {
          name: 'Amino acids',
          value: 'Amino acids',
          category: 'Supplements/additives',
          code: '04',
          uuid: 'Amino acids',
        },
        {
          name: 'Minerals',
          value: 'Minerals',
          category: 'Supplements/additives',
          code: '05',
          uuid: 'Minerals',
        },
      ],
    },
    {
      label: 'What is the MAIN source of the rabbit feed?',
      required: true,
      type: 'radio',
      value: [],
      name: 'rabbit_main_source_feed',
      options: [
        {
          name: 'Own farm',
          value: 'Own farm',
          code: '01',
          uuid: 'Own farm',
          parallel_uuid: [
            'Communal Grazing',
            'Government Subsidy',
            'Purchased from agrodealers',
            'Purchased from other farmers',
            'Other (Specify)',
            'Donation from other agencies',
          ],
          questions: [
            {
              label:
                'Which types of on-farm forages does the household produce in rabbit production?',
              required: true,
              type: 'multi_select',
              value: [],
              name: 'rabbit_on-farm_forages',
              options: [
                {
                  name: 'Natural Pastures',
                  value: 'Natural Pastures',
                  code: '01',
                  uuid: 'Natural Pastures',
                  questions: [
                    {
                      type: 'text',
                      value: 0,
                      name: 'area_in_acres_natural_pastures',
                      keyboardType: 'numeric',
                      label:
                        'What is the area in acres under each under Natural Pastures?',
                      placeholder: 'Area in acres under Natural pastures',
                    },

                    {
                      type: 'text',
                      value: 0,
                      name: 'area_in_acres_crop_based_fodder',
                      keyboardType: 'numeric',
                      label:
                        'What is the area in acres under Crop Based Fodder?',
                      placeholder: 'Area in acres under Crop Based Fodder',
                    },
                    {
                      type: 'text',
                      value: 0,
                      name: 'area_in_acres_non_crop_fodder',
                      keyboardType: 'numeric',
                      label: 'What is the area in acres under Non Crop Fodder?',
                      placeholder: 'Area in acres under Non Crop Fodder',
                    },
                  ],
                },
                {
                  name: 'Improved Pastures',
                  value: 'Improved Pastures',
                  code: '02',
                  uuid: 'Improved Pastures',
                  questions: [
                    {
                      type: 'text',
                      value: 0,
                      name: 'area_in_acres_improved_pastures',
                      keyboardType: 'numeric',
                      label:
                        'What is the area in acres under Improved Pastures?',
                      placeholder: 'Area in acres under Improved Pastures',
                    },
                  ],
                },
                {
                  name: 'Crop Based Fodder',
                  value: 'Crop Based Fodder',
                  code: '03',
                  uuid: 'Crop Based Fodder',
                },
                {
                  name: 'Non Crop Fodder',
                  value: 'Non Crop Fodder',
                  code: '04',
                  uuid: 'Non Crop Fodder',
                },
              ],
            },
          ],
        },

        {
          name: 'Purchased from agrodealers',
          value: 'Purchased from agrodealers',
          code: '03',
          uuid: 'Purchased from agrodealers',
          parallel_uuid: [
            'Communal Grazing',
            'Government Subsidy',
            'Own farm',
            'Purchased from other farmers',
            'Other (Specify)',
            'Donation from other agencies',
          ],
        },
        {
          name: 'Purchased from other farmers',
          value: 'Purchased from other farmers',
          code: '04',
          uuid: 'Purchased from other farmers',
          parallel_uuid: [
            'Communal Grazing',
            'Government Subsidy',
            'Own farm',
            'Purchased from agrodealers',
            'Other (Specify)',
            'Donation from other agencies',
          ],
        },
        {
          name: 'Government Subsidy',
          value: 'Government Subsidy',
          code: '05',
          uuid: 'Government Subsidy',
          parallel_uuid: [
            'Communal Grazing',
            'Other (Specify)',
            'Own farm',
            'Donation from other agencies',
            'Purchased from agrodealers',
            'Purchased from other farmers',
          ],
        },
        {
          name: 'Donation from other agencies',
          value: 'Donation from other agencies',
          code: '06',
          uuid: 'Donation from other agencies',
          parallel_uuid: [
            'Communal Grazing',
            'Other (Specify)',
            'Government Subsidy',
            'Own farm',
            'Purchased from agrodealers',
            'Purchased from other farmers',
          ],
        },
        {
          name: 'Other (Specify)',
          value: 'Other (Specify)',
          code: '07',
          uuid: 'Other (Specify)',
          parallel_uuid: [
            'Communal Grazing',
            'Donation from other agencies',
            'Government Subsidy',
            'Own farm',
            'Purchased from other farmers',
            'Purchased from agrodealers',
          ],
          questions: [
            {
              label: 'What is Other the MAIN source of the rabbit feed?',
              required: true,
              type: 'text',
              value: '',
              name: 'rabbit_other_main_source',
            },
          ],
        },
      ],
    },
    {
      label:
        'Does the household use any breeding services in rabbit production?',
      required: true,
      type: 'radio',
      value: [],
      name: 'rabbit_breeding_services',
      options: [
        {
          name: 'Yes',
          value: 'Yes',
          code: '01',
          uuid: 'Yes_rabbit_breeding_services',
          parallel_uuid: ['No_rabbit_breeding_services'],
          questions: [
            {
              label:
                'What breeding methods does the household use in rabbit production?',
              required: true,
              type: 'multi_select',
              value: [],
              name: 'rabbit_breeding_methods',
              options: [
                {
                  name: 'Natural',
                  value: 'Natural',
                  code: '01',
                  uuid: 'Natural',
                },
                {
                  name: 'Artificial Insemination (AI)',
                  value: 'Artificial Insemination (AI)',
                  category: 'Assisted Reproductive Technologies',
                  code: '02',
                  uuid: 'Artificial Insemination (AI)',
                },
                {
                  name: 'Other (Specify)',
                  value: 'Other (Specify)',
                  code: '03',
                  uuid: 'Other (Specify)',
                  questions: [
                    {
                      label:
                        'What Other breeding methods does the household use in rabbit production?',
                      required: true,
                      type: 'text',
                      value: '',
                      name: 'rabbit_other_breeding_methods',
                    },
                  ],
                },
              ],
            },
            {
              label:
                'What is the MAIN source of breeding service(s) used by the household in rabbit production?',
              required: true,
              type: 'radio',
              value: [],
              name: 'rabbit_main_source_breeding_services',
              options: [
                {
                  value: 'Govermnment',
                  code: '01',
                  uuid: 'Govermnment',
                },
                {
                  value: 'Private providers',
                  code: '02',
                  uuid: 'Private providers',
                },
                {
                  value: 'Community driven services',
                  code: '03',
                  uuid: 'Community driven services',
                },
                {
                  value: 'Other farmers',
                  code: '04',
                  uuid: 'Other farmers',
                },
                {
                  value: 'Other (Specify)',
                  code: '04',
                  uuid: 'Other (Specify)',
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
          uuid: 'No_rabbit_breeding_services',
          parallel_uuid: ['Yes_rabbit_breeding_services'],
        },
      ],
    },
    {
      label: 'What is the purpose of keeping rabbits?',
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
            'ornamental',
            'training',
            'other_use',
          ],
        },
        {
          value: 'Ornamental',
          code: '04',
          uuid: 'ornamental',
          parallel_uuid: [
            'local_market_sale',
            'export_market',
            'meat_consumption',
            'training',
            'other_use',
          ],
        },
        {
          value: 'Training',
          code: '05',
          uuid: 'training',
          parallel_uuid: [
            'local_market_sale',
            'export_market',
            'meat_consumption',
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
            'meat_consumption',
            'ornamental',
            'training',
          ],
          questions: [
            {
              type: 'text',
              label: 'What is the other purpose of keeping rabbits?',
              value: '',
              name: 'other_purpose_rabbits',
            },
          ],
        },
      ],
    },
  ],
};

export {NEW_RABBIT_FORM};
