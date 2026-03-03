import uuid from 'react-native-uuid';

let AQUACULTURE_FORM = [
  {
    type: 'multi_select',
    name: 'purpose_of_fish_farming',
    value: [],
    required: true,
    label: 'What is purpose of fish farming?',
    options: [
      {
        uuid: uuid.v4(),
        code: 1,
        value: 'Table size fish for Consumption',
      },
      {
        uuid: uuid.v4(),
        code: 1,
        value: 'Table size fish for sale',
      },
      {
        uuid: uuid.v4(),
        code: 2,
        value: 'Hatchery (Fingerlings/Broodstock)',
      },
      {
        uuid: uuid.v4(),
        code: 3,
        value: 'Ornamental (Aquarium) fish',
      },
      {
        uuid: uuid.v4(),
        code: 4,
        value: 'Others specify',
        questions: [
          {
            required: true,
            option_code: 4,
            type: 'text',
            name: 'other_purpose_of_fish',
            value: '',
            required: true,
            label: 'What is the other purpose of fish farming?',
          },
        ],
      },
    ],
  },
  {
    type: 'multi_select',
    name: 'aquaculture_type',
    value: [],
    required: true,
    label: 'What is the condition of water (Aquaculture type)?',
    options: [
      {
        uuid: uuid.v4(),
        code: 1,
        value: 'Fresh water',
        questions: [
          {
            required: true,

            option_code: 1,
            type: 'multi_select',
            name: 'fish_types',
            value: [],
            required: true,
            label: 'What Fresh water species are reared in your farm?',
            options: [
              {
                uuid: uuid.v4(),
                code: 1,
                value: 'Tilapia',
                questions: [
                  {
                    option_code: 1,
                    type: 'text',
                    name: 'number_of_tilapia_finglerings',
                    value: 0,
                    keyboardType: 'numeric',
                    required: true,
                    label:
                      'How many Tilapia fingerlings do you have stocked in your farm as at today?',
                    options: [],
                  },
                ],
              },
              {
                uuid: uuid.v4(),
                code: 2,
                value: 'Catfish',
                questions: [
                  {
                    option_code: 2,
                    type: 'text',
                    name: 'number_of_catfish_finglerings',
                    value: 0,
                    keyboardType: 'numeric',
                    required: true,
                    label:
                      'How many Catfish fingerlings do you have stocked in your farm as at today?',
                    options: [],
                  },
                ],
              },
              {
                uuid: uuid.v4(),

                code: 3,
                name: 'Common carps',
                value: 'Common carps',
                questions: [
                  {
                    option_code: 3,
                    required: true,

                    type: 'text',
                    name: 'number_of_common_carps_finglerings',
                    value: 0,
                    keyboardType: 'numeric',
                    required: true,
                    label:
                      'How many Common Carps fingerlings do you have stocked in your farm as at today?',
                    options: [],
                  },
                ],
              },
              {
                uuid: uuid.v4(),

                code: 4,
                name: 'Trout',
                value: 'Trout',
                questions: [
                  {
                    option_code: 4,
                    required: true,

                    type: 'text',
                    name: 'number_of_trout_finglerings',
                    value: 0,
                    keyboardType: 'numeric',

                    required: true,
                    label:
                      'How many Trout fingerlings do you have stocked in your farm as at today?',
                    options: [],
                  },
                ],
              },
              {
                uuid: uuid.v4(),
                code: 5,
                value: 'Lungfish',
                questions: [
                  {
                    option_code: 5,
                    required: true,
                    type: 'text',
                    name: 'number_of_lungfish_finglerings',
                    value: 0,
                    keyboardType: 'numeric',

                    required: true,
                    label:
                      'How many Lungfish fingerlings do you have stocked in your farm as at today?',
                    options: [],
                  },
                ],
              },
              {
                uuid: uuid.v4(),

                code: 6,
                value: 'Koi carp',
                questions: [
                  {
                    option_code: 6,
                    required: true,

                    type: 'text',
                    name: 'number_of_koi_carp_finglerings',
                    value: 0,
                    keyboardType: 'numeric',

                    required: true,
                    label:
                      'How many Koi Carp fingerlings do you have stocked in your farm as at today?',
                    options: [],
                  },
                ],
              },
              {
                uuid: uuid.v4(),

                code: 7,
                value: 'Goldfish',
                questions: [
                  {
                    option_code: 7,
                    required: true,

                    type: 'text',
                    name: 'number_of_goldfish_finglerings',
                    value: 0,
                    keyboardType: 'numeric',

                    required: true,
                    label:
                      'How many Goldfish fingerlings do you have stocked in your farm as at today?',
                    options: [],
                  },
                ],
              },
              {
                uuid: uuid.v4(),

                code: 8,
                value: 'Large Mouth Bass',
                questions: [
                  {
                    option_code: 8,
                    required: true,

                    type: 'text',
                    name: 'number_of_large_mouth_bass_finglerings',
                    value: 0,
                    keyboardType: 'numeric',

                    required: true,
                    label:
                      'How many Large Mouth Bass fingerlings do you have stocked in your farm as at today?',
                    options: [],
                  },
                ],
              },
              {
                uuid: uuid.v4(),

                code: 9,
                value: 'Swordtail',
                questions: [
                  {
                    option_code: 9,
                    required: true,

                    type: 'text',
                    name: 'number_of_swordtail_finglerings',
                    value: 0,
                    keyboardType: 'numeric',

                    required: true,
                    label:
                      'How many Swordtail fingerlings do you have stocked in your farm as at today?',
                    options: [],
                  },
                ],
              },
              {
                uuid: uuid.v4(),

                code: 10,
                value: 'Tilapia Jipe',
                questions: [
                  {
                    option_code: 10,
                    required: true,

                    type: 'text',
                    name: 'number_of_tilapia_jipe_finglerings',
                    value: 0,
                    keyboardType: 'numeric',

                    required: true,
                    label:
                      'How many Tilapia Jipe fingerlings do you have stocked in your farm as at today?',
                    options: [],
                  },
                ],
              },
              {
                uuid: uuid.v4(),
                code: 11,
                value: 'Others specify',
                questions: [
                  {
                    option_code: 11,
                    required: true,

                    type: 'text',
                    name: 'other_finglerings_freshwater',
                    value: '',
                    keyboardType: 'default',
                    required: true,
                    label:
                      'What other fresh water species do you rear in your farm as at today?',
                    options: [],
                  },
                  {
                    option_code: 10,
                    required: true,

                    type: 'text',
                    name: 'number_of_other_finglerings_freshwater',
                    value: 0,
                    keyboardType: 'numeric',

                    required: true,
                    label:
                      'How many other fresh water species do you rear in your farm as at today?',
                    options: [],
                  },
                ],
              },
            ],
          },
        ],
      },
      {
        uuid: uuid.v4(),
        code: 2,
        value: 'Marine',
        questions: [
          {
            required: true,

            option_code: 2,
            type: 'multi_select',
            name: 'fish_types',
            value: [],
            required: true,
            label: 'What Marine water species are reared in your farm?',
            options: [
              {
                uuid: uuid.v4(),
                code: 1,
                name: 'Milkfish',
                value: 'Milkfish',
                questions: [
                  {
                    option_code: 1,

                    type: 'text',
                    name: 'number_of_milkfish_finglerings',
                    value: 0,
                    keyboardType: 'numeric',

                    required: true,
                    label:
                      'How many Milkfish fingerlings do you have stocked in your farm as at today?',
                    options: [],
                  },
                ],
              },
              {
                uuid: uuid.v4(),

                code: 2,
                name: 'Silver Pompano',
                value: 'Silver Pompano',
                questions: [
                  {
                    option_code: 2,
                    required: true,

                    type: 'text',
                    name: 'number_of_silver_pompano_finglerings',
                    value: 0,
                    keyboardType: 'numeric',

                    required: true,
                    label:
                      'How many Silver Pompano fingerlings do you have stocked in your farm as at today?',
                    options: [],
                  },
                ],
              },
              {
                uuid: uuid.v4(),

                code: 3,
                name: 'Prawn',
                value: 'Prawn',
                questions: [
                  {
                    option_code: 3,
                    required: true,

                    type: 'text',
                    name: 'number_of_prawn_finglerings',
                    value: 0,
                    keyboardType: 'numeric',

                    required: true,
                    label:
                      'How many Prawn fingerlings do you have stocked in your farm as at today?',
                    options: [],
                  },
                ],
              },
              {
                uuid: uuid.v4(),

                code: 4,
                name: 'Groupers',
                value: 'Groupers',
                questions: [
                  {
                    option_code: 4,
                    required: true,

                    type: 'text',
                    name: 'number_of_groupers_finglerings',
                    value: 0,
                    keyboardType: 'numeric',

                    required: true,
                    label:
                      'How many Groupers fingerlings do you have stocked in your farm as at today?',
                    options: [],
                  },
                ],
              },
              {
                uuid: uuid.v4(),

                code: 5,
                name: 'Seaweed',
                value: 'Seaweed',
              },
              {
                uuid: uuid.v4(),

                code: 6,
                name: 'Lobsters',
                value: 'Lobsters',
                questions: [
                  {
                    option_code: 6,
                    required: true,

                    type: 'text',
                    name: 'number_of_lobster_finglerings',
                    value: 0,
                    keyboardType: 'numeric',

                    required: true,
                    label:
                      'How many Lobster fingerlings do you have stocked in your farm as at today?',
                    options: [],
                  },
                ],
              },
              {
                uuid: uuid.v4(),

                code: 7,
                name: 'Mullet',
                value: 'Mullet',
                questions: [
                  {
                    option_code: 7,
                    required: true,

                    type: 'text',
                    name: 'number_of_mullet_finglerings',
                    value: 0,
                    keyboardType: 'numeric',

                    required: true,
                    label:
                      'How many Mullet fingerlings do you have stocked in your farm as at today?',
                    options: [],
                  },
                ],
              },
              {
                uuid: uuid.v4(),

                code: 8,
                name: 'Oyster',
                value: 'Oyster',
                questions: [
                  {
                    option_code: 8,
                    required: true,

                    type: 'text',
                    name: 'number_of_oyester_finglerings',
                    value: 0,
                    keyboardType: 'numeric',

                    required: true,
                    label:
                      'How many Oyester fingerlings do you have stocked in your farm as at today?',
                    options: [],
                  },
                ],
              },
              {
                uuid: uuid.v4(),

                code: 9,
                name: 'Invertebrates',
                value: 'Invertebrates',
                questions: [
                  {
                    option_code: 9,
                    required: true,

                    type: 'text',
                    name: 'number_of_invertebrate_finglerings',
                    value: 0,
                    keyboardType: 'numeric',

                    required: true,
                    label:
                      'How many Invertebrate fingerlings do you have stocked in your farm as at today?',
                    options: [],
                  },
                ],
              },
              {
                uuid: uuid.v4(),
                code: 10,
                value: 'Others specify',
                // value: '',
                questions: [
                  {
                    option_code: 10,
                    required: true,

                    type: 'text',
                    name: 'other_finglerings_marine',
                    value: '',
                    keyboardType: 'default',

                    required: true,
                    label:
                      'What other marine water species do you rear in your farm as at today?',
                    options: [],
                  },
                  {
                    option_code: 10,
                    required: true,

                    type: 'text',
                    name: 'number_of_other_finglerings_marine',
                    value: 0,
                    keyboardType: 'numeric',

                    required: true,
                    label:
                      'How many other marine water species do you rear in your farm as at today?',
                    options: [],
                  },
                ],
              },
            ],
          },
        ],
      },
      {
        uuid: uuid.v4(),
        code: 3,
        value: 'Brackish',
        questions: [
          {
            option_code: 3,
            type: 'multi_select',
            name: 'fish_types',
            value: [],
            required: true,
            label: 'What Brackish water species are reared in your farm?',
            options: [
              {
                uuid: uuid.v4(),
                code: 1,
                name: 'Artemia',
                value: 'Artemia',
                questions: [
                  {
                    option_code: 1,
                    required: true,

                    type: 'text',
                    name: 'number_of_artemia_finglerings',
                    value: 0,
                    keyboardType: 'numeric',

                    required: true,
                    label:
                      'How many Artemia fingerlings do you have stocked in your farm as at today?',
                    options: [],
                  },
                ],
              },
              {
                uuid: uuid.v4(),

                code: 2,
                name: 'Shrimp',
                value: 'Shrimp',
                questions: [
                  {
                    option_code: 2,
                    required: true,

                    type: 'text',
                    name: 'number_of_shrimp_finglerings',
                    value: 0,
                    keyboardType: 'numeric',

                    required: true,
                    label:
                      'How many Shrimp fingerlings do you have stocked in your farm as at today?',
                    options: [],
                  },
                ],
              },
              {
                uuid: uuid.v4(),
                code: 3,
                name: 'Crabs',
                value: 'Crabs',
                questions: [
                  {
                    option_code: 3,
                    required: true,

                    type: 'text',
                    name: 'number_of_crabs_finglerings',
                    value: 0,
                    keyboardType: 'numeric',

                    required: true,
                    label:
                      'How many Crabs fingerlings do you have stocked in your farm as at today?',
                    options: [],
                  },
                ],
              },
              {
                uuid: uuid.v4(),
                code: 4,
                name: 'Others specify',
                value: 'Others specify',
                questions: [
                  {
                    option_code: 10,
                    required: true,
                    type: 'text',
                    name: 'other_finglerings_brackish',
                    value: '',
                    keyboardType: 'default',
                    required: true,
                    label:
                      'What other brackish species do you rear in your farm as at today?',
                    options: [],
                  },
                  {
                    option_code: 10,
                    required: true,
                    type: 'text',
                    name: 'number_of_other_finglerings_brackish',
                    value: 0,
                    keyboardType: 'numeric',
                    required: true,
                    label:
                      'How many other brackish species do you rear in your farm as at today?',
                    options: [],
                  },
                ],
              },
            ],
          },
        ],
      },
    ],
  },

  {
    type: 'radio',
    name: 'subsidy_beneficiary',
    value: [],
    label: 'Have you benefited from Subsidy?',
    required: true,
    options: [
      {
        uuid: 'subsidy_beneficiary_yes',
        parallel_uuid: ['subsidy_beneficiary_no'],
        code: 1,
        value: 'Yes',
        questions: [
          {
            option_code: 1,
            type: 'multi_select',
            name: 'subsidy_source',
            value: [],
            required: true,
            label:
              'If you have you benefited from subsidy, indicate the source',
            options: [
              {
                code: 1,
                value: 'National Government',
              },
              {
                code: 2,
                value: 'County Government',
              },
              {
                code: 3,
                value: 'Development partners',
              },
            ],
          },
        ],
      },
      {
        uuid: 'subsidy_beneficiary_no',
        parallel_uuid: ['subsidy_beneficiary_yes'],
        code: 2,
        value: 'No',
      },
    ],
  },
  {
    type: 'multi_select',
    name: 'sources_of_income',
    value: [],
    label: 'What are your sources of income?',
    required: true,

    options: [
      {
        code: 1,
        uuid: 'Sale of farming produce',
        value: 'Sale of farming produce',
        parallel_uuid: [
          'Non-farm Trading',
          'Salary from employment elsewhere',
          'Casual labor elsewhere',
          'Pension',
          'Remittances',
          'Cash transfer',
          'sources_income_others',
        ],
      },
      {
        code: 2,
        uuid: 'Non-farm Trading',
        value: 'Non-farm Trading',
        parallel_uuid: [
          'Sale of farming produce',
          'Salary from employment elsewhere',
          'Casual labor elsewhere',
          'Pension',
          'Remittances',
          'Cash transfer',
          'sources_income_others',
        ],
      },
      {
        code: 3,
        uuid: 'Salary from employment elsewhere',
        value: 'Salary from employment elsewhere',
        parallel_uuid: [
          'Sale of farming produce',
          'Non-farm Trading',
          'Casual labor elsewhere',
          'Pension',
          'Remittances',
          'Cash transfer',
          'sources_income_others',
        ],
      },
      {
        code: 4,
        uuid: 'Casual labor elsewhere',
        value: 'Casual labor elsewhere',
        parallel_uuid: [
          'Sale of farming produce',
          'Non-farm Trading',
          'Salary from employment elsewhere',
          'Pension',
          'Remittances',
          'Cash transfer',
          'sources_income_others',
        ],
      },
      {
        code: 5,
        uuid: 'Pension',
        value: 'Pension',
        parallel_uuid: [
          'Sale of farming produce',
          'Non-farm Trading',
          'Salary from employment elsewhere',
          'Casual labor elsewhere',
          'Remittances',
          'Cash transfer',
          'sources_income_others',
        ],
      },
      {
        uuid: 'Remittances',
        value: 'Remittances',
        parallel_uuid: [
          'Sale of farming produce',
          'Non-farm Trading',
          'Salary from employment elsewhere',
          'Casual labor elsewhere',
          'Pension',
          'Cash transfer',
          'sources_income_others',
        ],
      },
      {
        code: 7,
        uuid: 'Cash transfer',
        value: 'Cash transfer',
        parallel_uuid: [
          'Sale of farming produce',
          'Non-farm Trading',
          'Salary from employment elsewhere',
          'Casual labor elsewhere',
          'Pension',
          'Remittances',
          'sources_income_others',
        ],
      },
      {
        uuid: 'sources_income_others',
        code: 8,
        value: 'Other Specify',
        questions: [
          {
            option_code: 8,
            required: true,
            type: 'text',
            name: 'other_income_source',
            value: '',
            label: 'What is your other source of income?',
            options: [],
          },
        ],
        parallel_uuid: [
          'Sale of farming produce',
          'Non-farm Trading',
          'Salary from employment elsewhere',
          'Casual labor elsewhere',
          'Pension',
          'Remittances',
          'Cash transfer',
        ],
      },
    ],
  },

  {
    label: 'Do you use inputs?',
    type: 'radio',
    name: 'use_inputs',
    value: [],
    options: [
      {
        value: 'Yes',
        uuid: 'yes_inputs',
        parallel_uuid: ['no_inputs'],
        questions: [
          {
            type: 'multi_select',
            name: 'main_inputs',
            value: [],
            label: 'What are your main inputs?',
            options: [
              {
                code: 1,
                value: 'Fingerlings',
                uuid: 'fingerlings_main_inputs',
                parallel_uuid: [
                  'local_feeds_main_inputs',
                  'manufactured_feeds_main_inputs',
                  'fertilizers_main_inputs',
                  'manure_main_inputs',
                  'nets_main_inputs',
                  'medicine_vaccine_main_inputs',
                  'hormones_main_inputs',
                  'packaging_main_inputs',
                  'others_main_inputs',
                ],
              },
              {
                code: 2,
                value: 'Local feeds',
                uuid: 'local_feeds_main_inputs',
                parallel_uuid: [
                  'fingerlings_main_inputs',
                  'manufactured_feeds_main_inputs',
                  'fertilizers_main_inputs',
                  'manure_main_inputs',
                  'nets_main_inputs',
                  'medicine_vaccine_main_inputs',
                  'hormones_main_inputs',
                  'packaging_main_inputs',
                  'others_main_inputs',
                ],
              },
              {
                code: 3,
                value: 'Manufactured feeds',
                uuid: 'manufactured_feeds_main_inputs',
                parallel_uuid: [
                  'fingerlings_main_inputs',
                  'local_feeds_main_inputs',
                  'fertilizers_main_inputs',
                  'manure_main_inputs',
                  'nets_main_inputs',
                  'medicine_vaccine_main_inputs',
                  'hormones_main_inputs',
                  'packaging_main_inputs',
                  'others_main_inputs',
                ],
              },
              {
                code: 4,
                value: 'Fertilizers',
                uuid: 'fertilizers_main_inputs',
                parallel_uuid: [
                  'fingerlings_main_inputs',
                  'local_feeds_main_inputs',
                  'manufactured_feeds_main_inputs',
                  'manure_main_inputs',
                  'nets_main_inputs',
                  'medicine_vaccine_main_inputs',
                  'hormones_main_inputs',
                  'packaging_main_inputs',
                  'others_main_inputs',
                ],
              },
              {
                code: 5,
                value: 'Manure',
                uuid: 'manure_main_inputs',
                parallel_uuid: [
                  'fingerlings_main_inputs',
                  'local_feeds_main_inputs',
                  'manufactured_feeds_main_inputs',
                  'fertilizers_main_inputs',
                  'nets_main_inputs',
                  'medicine_vaccine_main_inputs',
                  'hormones_main_inputs',
                  'packaging_main_inputs',
                  'others_main_inputs',
                ],
              },
              {
                code: 6,
                value: 'Nets',
                uuid: 'nets_main_inputs',
                parallel_uuid: [
                  'fingerlings_main_inputs',
                  'local_feeds_main_inputs',
                  'manufactured_feeds_main_inputs',
                  'fertilizers_main_inputs',
                  'manure_main_inputs',
                  'medicine_vaccine_main_inputs',
                  'hormones_main_inputs',
                  'packaging_main_inputs',
                  'others_main_inputs',
                ],
              },
              {
                code: 7,
                value: 'Medicine/ Vaccine',
                uuid: 'medicine_vaccine_main_inputs',
                parallel_uuid: [
                  'fingerlings_main_inputs',
                  'local_feeds_main_inputs',
                  'manufactured_feeds_main_inputs',
                  'fertilizers_main_inputs',
                  'manure_main_inputs',
                  'nets_main_inputs',
                  'hormones_main_inputs',
                  'packaging_main_inputs',
                  'others_main_inputs',
                ],
              },
              {
                code: 8,
                value: 'Hormones',
                uuid: 'hormones_main_inputs',
                parallel_uuid: [
                  'fingerlings_main_inputs',
                  'local_feeds_main_inputs',
                  'manufactured_feeds_main_inputs',
                  'fertilizers_main_inputs',
                  'manure_main_inputs',
                  'nets_main_inputs',
                  'medicine_vaccine_main_inputs',
                  'packaging_main_inputs',
                  'others_main_inputs',
                ],
              },
              {
                code: 9,
                value: 'Packaging',
                uuid: 'packaging_main_inputs',
                parallel_uuid: [
                  'fingerlings_main_inputs',
                  'local_feeds_main_inputs',
                  'manufactured_feeds_main_inputs',
                  'fertilizers_main_inputs',
                  'manure_main_inputs',
                  'nets_main_inputs',
                  'medicine_vaccine_main_inputs',
                  'hormones_main_inputs',
                  'others_main_inputs',
                ],
              },
              {
                code: 10,
                value: 'Others',
                uuid: 'others_main_inputs',
                parallel_uuid: [
                  'fingerlings_main_inputs',
                  'local_feeds_main_inputs',
                  'manufactured_feeds_main_inputs',
                  'fertilizers_main_inputs',
                  'manure_main_inputs',
                  'nets_main_inputs',
                  'medicine_vaccine_main_inputs',
                  'hormones_main_inputs',
                  'packaging_main_inputs',
                ],
                questions: [
                  {
                    label: 'What is the other main input?',
                    name: 'others_main_inputs',
                    type: 'text',
                    value: '',
                  },
                ],
              },
            ],
          },
        ],
      },
      {
        value: 'No',
        uuid: 'no_inputs',
        parallel_uuid: ['yes_inputs'],
      },
    ],
  },
  {
    type: 'text',
    label:
      'What percentage of household income comes from fish farming activities?',
    value: '',
    required: true,
    keyboardType: 'numeric',
    max: 100,
    minimum: 0,
    name: 'percentage_household_income',
  },
  {
    type: 'multi_select',
    label:
      'Where do you access financial / credit services to facilitate your farming operations?',
    required: true,
    name: 'access_financial',
    value: [],

    options: [
      {value: 'Self (Salary or Savings)'},
      {value: 'Family'},
      {value: 'Commercial Bank'},
      {value: 'Business partners'},
      {value: 'Savings & Credit groups'},
      {value: 'Cooperatives'},
      {value: 'Micro-finance institutions'},
      {value: 'Non-governmental donors'},
      {value: 'Mobile Money saving & loans'},
      {value: 'Farmer Organization'},
      {value: 'Other money lenders'},
    ],
  },
  {
    type: 'select',
    label: 'Do you insure your fish?',
    value: '',
    required: true,
    mode: 'dropdown',
    name: 'insure_fish',
    options: [
      {name: 'Yes', value: 'Yes'},
      {name: 'No', value: 'No'},
    ],
  },
  {
    type: 'narration',
    label:
      'Selecting a production system below will generate a section for you to give more information.',
  },
  {
    type: 'multi_select',
    name: 'production_systems',
    value: [],
    label: 'What production system do you have on your farm?',
    // notes:"S",
    required: true,
    options: [
      {
        uuid: uuid.v4(),
        code: 1,
        name: 'Ponds',
        value: 'Ponds',
      },
      {
        uuid: uuid.v4(),
        code: 2,
        name: 'Cages',
        value: 'Cages',
      },
      {
        uuid: uuid.v4(),

        code: 3,
        name: 'Tanks',
        value: 'Tanks',
      },
      {
        uuid: uuid.v4(),

        code: 4,
        name: 'RAS',
        value: 'RAS',
      },
      {
        uuid: uuid.v4(),
        code: 5,
        name: 'Race ways',
        value: 'Race ways',
      },
      {
        uuid: uuid.v4(),
        code: 6,
        name: 'Aquaponic',
        value: 'Aquaponic',
      },
      {
        uuid: uuid.v4(),
        code: 7,
        name: 'Dams',
        value: 'Dams',
      },
    ],
  },
  {
    required: true,
    type: 'radio',
    name: 'aqua_production_level',
    value: [],
    label: 'Which is your production level?',
    options: [
      {
        code: 1,
        value: 'Extensive',
      },
      {
        code: 2,
        value: 'Semi Intensive',
      },
      {
        code: 3,
        value: 'Intensive',
      },
    ],
  },

  {
    required: true,
    option_code: 111,
    type: 'radio',
    name: 'aquaculture_system_management',
    value: [],
    required: true,
    label: 'Does your household undertake aquaculture system management?',
    options: [
      {
        value: 'Yes',
        uuid: 'Yes_aquaculture_system_management',
        parallel_uuid: ['No_aquaculture_system_management'],
        questions:[{
          required: true,
          option_code: 111,
          type: 'multi_select',
          name: 'aquaculture_system_management',
          value: [],
          required: true,
          label: 'What Aquaculture system management does your household undertake?',
          options: [
            {
              code: 1,
              uuid: 'Liming',
              value: 'Liming',
            },
            {
              code: 2,
              uuid: 'Drying',
              value: 'Drying',
            },
            {
              code: 3,
              uuid: 'Water Quality Testing',
              value: 'Water Quality Testing',
            },
            {
              code: 4,
              uuid: 'Aeration',
              value: 'Aeration',
            },
            {
              code: 5,
              uuid: 'Fertilization',
              value: 'Fertilization',
            },
            {
              code: 6,
              uuid: 'Others',
              value: 'Others',
              questions: [
                {
                  label:"What other Aquaculture system management does your household undertake?",
                  type:"text",
                  value:"",
                  required:true,
                }
              ],
            },
          ],
        },]
      },
      {
        value: 'No',
        uuid: 'No_aquaculture_system_management',
        parallel_uuid: ['Yes_aquaculture_system_management'],
      },
    ],
  },
];

export {AQUACULTURE_FORM};
