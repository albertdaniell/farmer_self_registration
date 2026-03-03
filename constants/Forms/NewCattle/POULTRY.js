import uuid from 'react-native-uuid';

let NEW_POULTRY_FORM = {
  name: 'Poultry Chicken',
  herd_structure: [],

  heading: 'SECTION FG: CHICKEN',
  content: [
    {
      type: 'multi_select',
      name: 'poultry_feed_types',
      required: true,
      label:
        'Which type of feeds is the household using in chicken production?',
      value: [],
      options: [
        {
          name: 'Pasture',
          value: 'Pasture',
        },
        {
          name: 'Chick Marsh',
          value: 'Chick Marsh',
        },
        {
          name: 'Kienyeji Marsh',
          value: 'Kienyeji Marsh',
        },

        {
          name: 'Growers Marsh',
          value: 'Growers Marsh',
        },
        {
          name: 'Layers Marsh',
          value: 'Layers Marsh',
        },
        {
          name: 'Broiler Starter',
          value: 'Broiler Starter',
        },
        {
          name: 'Broiler Finisher',
          value: 'Broiler Finisher',
        },
        {
          name: 'Cereal Grains',
          value: 'Cereal Grains',
        },
        {
          name: 'Swill',
          value: 'Swill',
        },
        {
          name: 'Urban Waste and Garbage',
          value: 'Urban Waste and Garbage',
        },
        {
          name: 'Vitamins',
          value: 'Vitamins',
        },
        {
          name: 'Amino Acids',
          value: 'Amino Acids',
        },
        {
          name: 'Minerals',
          value: 'Minerals',
        },

        {
          name: 'Other (Specify)',
          value: 'Other (Specify)',
          uuid: 'Other (Specify) feeds',
          questions: [
            {
              name: 'other_feed',
              value: '',
              label:
                'Which other type of feeds is the household using in chicken production?',
              type: 'text',
            },
          ],
        },
      ],
    },

    {
      type: 'radio',
      name: 'main_source_of_chicken_feed',
      required: true,
      label: 'What is the MAIN source of the chicken feed?',
      value: [],
      options: [
        {
          name: 'main_source_of_chicken_feed_own_farm',
          value: 'Own farm',
          code: '01',
          uuid: 'source_feed_01',
          parallel_uuid: [
            'source_feed_02',
            'source_feed_03',
            'source_feed_04',
            'source_feed_05',
            'source_feed_06',
            'source_feed_07',
          ],
          questions: [
            {
              type: 'multi_select',
              name: 'types_of_on_farm_forages_in_chicken_production',
              label:
                'Which types of on-farm forages does the household produce in chicken production?',
              value: [],
              options: [
                {
                  name: 'chicken_forages_natural_pastures',
                  value: 'Natural Pastures',
                  code: '01',
                  uuid: 'chicken Forages Natural Pastures',
                  questions: [
                    {
                      type: 'text',
                      name: 'acres_under_chicken_forage_natural_pastures',
                      label:
                        'What is the area in acres under natural pastures forage produced?',
                      value: 0,
                      keyboardType: 'numeric',
                    },
                  ],
                },
                {
                  name: 'chicken_forages_improved_pastures',
                  value: 'Improved Pastures',
                  code: '02',
                  uuid: 'chicken Forages Improved Pastures',
                  questions: [
                    {
                      type: 'text',
                      name: 'acres_under_chicken_forage_improved_pastures',
                      label:
                        'What is the area in acres under improved pastures forage produced?',
                      value: 0,
                      keyboardType: 'numeric',
                    },
                  ],
                },
                {
                  name: 'chicken_forages_crop_based_fodder',
                  value: 'Crop Based Fodder',
                  code: '03',
                  uuid: 'chicken Forages Crop Based Fodder',
                  questions: [
                    {
                      type: 'text',
                      name: 'acres_under_chicken_forage_crop_based_fodder',
                      label:
                        'What is the area in acres under crop based fodder forage produced?',
                      value: 0,
                      keyboardType: 'numeric',
                    },
                  ],
                },
                {
                  name: 'chicken_forages_non_crop_fodder',
                  value: 'Non Crop Fodder',
                  code: '03',
                  uuid: 'chicken Forages Non Crop Fodder',
                  questions: [
                    {
                      type: 'text',
                      name: 'acres_under_chicken_forage_non_crop_fodder',
                      label:
                        'What is the area in acres under non crop fodder forage produced?',
                      value: 0,
                      keyboardType: 'numeric',
                    },
                  ],
                },
              ],
            },
          ],
        },

        {
          name: 'main_source_of_chicken_feed_purchased_from_agrodealers',
          value: 'Purchased from agrodealers',
          code: '03',
          uuid: 'source_feed_03',
          parallel_uuid: [
            'source_feed_01',
            'source_feed_02',
            'source_feed_04',
            'source_feed_05',
            'source_feed_06',
            'source_feed_07',
          ],
        },
        {
          name: 'main_source_of_chicken_feed_purchased_from_other_farmers',
          value: 'Purchased from other farmers',
          code: '04',
          uuid: 'source_feed_04',
          parallel_uuid: [
            'source_feed_01',
            'source_feed_02',
            'source_feed_03',
            'source_feed_05',
            'source_feed_06',
            'source_feed_07',
          ],
        },
        {
          name: 'main_source_of_chicken_feed_government_subsidy',
          value: 'Government Subsidy',
          code: '05',
          uuid: 'source_feed_05',
          parallel_uuid: [
            'source_feed_01',
            'source_feed_02',
            'source_feed_03',
            'source_feed_04',
            'source_feed_06',
            'source_feed_07',
          ],
        },
        {
          name: 'main_source_of_chicken_feed_donation_from_other_agencies',
          value: 'Donation from other agencies',
          code: '06',

          uuid: 'source_feed_06',
          parallel_uuid: [
            'source_feed_01',
            'source_feed_02',
            'source_feed_03',
            'source_feed_04',
            'source_feed_05',
            'source_feed_07',
          ],
        },
        {
          name: 'main_source_of_chicken_feed_other_specify',
          value: 'Other(Specify)',
          code: '07',
          uuid: 'source_feed_07',
          parallel_uuid: [
            'source_feed_01',
            'source_feed_02',
            'source_feed_03',
            'source_feed_04',
            'source_feed_05',
            'source_feed_06',
          ],
          questions: [
            {
              type: 'text',
              name: 'other_chicken_feed_source',
              label: 'What other chicken feed source do you have?',
              value: '',
            },
          ],
        },
      ],
    },
    {
      type: 'radio',
      name: 'use_chicken_production_breeding_services',
      required: true,
      label:
        'Does the household use any breeding services in chicken production?',
      value: [],
      options: [
        {
          name: 'use_chicken_production_breeding_services_yes',
          value: 'Yes',
          code: '01',
          uuid: 'Use of Chicken Production Breeding Services Yes',
          parallel_uuid: ['Use of chicken Production Breeding Services No'],
          questions: [
            {
              type: 'multi_select',
              name: 'breeding_methods_in_chicken_production',
              label:
                'What breeding methods does the household use in chicken production?',
              value: [],
              options: [
                {
                  name: 'breeding_methods_in_chicken_production_natural',
                  value: 'Natural',
                  code: '01',
                  category: 'Natural',
                  uuid: 'chicken Breeding Method Natural',
                },
                {
                  name: 'breeding_methods_in_chicken_production_ai',
                  value: 'Artificial Insemination (AI)',
                  code: '02',
                  category: 'Assisted Reproductive Technologies',
                  uuid: 'chicken Breeding Method AI',
                },
                {
                  name: 'breeding_methods_in_chicken_production_use_hormones',
                  value: 'Use Hormones',
                  code: '03',
                  category: 'Assisted Reproductive Technologies',
                  uuid: 'chicken Breeding Use Hormones',
                },
                {
                  name: 'breeding_methods_in_chicken_production_sexing',
                  value: 'Sexing',
                  code: '04',
                  category: 'Assisted Reproductive Technologies',
                  uuid: 'chicken Breeding Sexing',
                },
                {
                  name: 'breeding_methods_in_chicken_production_artificial_incubation',
                  value: 'Artificial Incubation',
                  code: '05',
                  category: 'Assisted Reproductive Technologies',
                  uuid: 'chicken Breeding Artificial Incubation',
                },
                {
                  name: 'breeding_methods_in_chicken_production_hatchery_management',
                  value: 'Hatchery Management',
                  code: '04',
                  category: 'Assisted Reproductive Technologies',
                  uuid: 'chicken Breeding Hatchery Management',
                },
                {
                  name: 'breeding_methods_in_chicken_production_other',
                  value: 'Other (Specify)',
                  code: '07',
                  category: 'Assisted Reproductive Technologies',
                  uuid: 'chicken Breeding Method Other',
                  questions: [
                    {
                      type: 'text',
                      name: 'chicken_breeding_method_other',
                      label: 'What is the other chicken breeding method used?',
                      value: '',
                      keyboardType: 'default',
                    },
                  ],
                },
              ],
            },
            {
              type: 'radio',
              name: 'chicken_production_breeding_services_source',
              label:
                'What is the MAIN source of the breeding service(s) used in chicken production?',
              value: [],
              options: [
                {
                  name: 'chicken_production_breeding_services_source_govt',
                  value: 'Government',
                  code: '01',
                  uuid: 'chicken Production Breeding Service Source Government',
                },
                {
                  name: 'chicken_production_breeding_services_source_private_providers',
                  value: 'Private Providers',
                  code: '02',
                  uuid: 'chicken Production Breeding Service Source Private Providers',
                },
                {
                  name: 'chicken_production_breeding_services_source_community_driven_services',
                  value: 'Community Driven Services',
                  code: '03',
                  uuid: 'chicken Production Breeding Service Source Community Driven Services',
                },
                {
                  name: 'chicken_production_breeding_services_source_other_farmers',
                  value: 'Other Farmers',
                  code: '04',
                  uuid: 'chicken Production Breeding Service Source Other Farmers',
                },
                {
                  name: 'chicken_production_breeding_services_source_other_specify',
                  value: 'Other(Specify)',
                  code: '05',
                  uuid: 'chicken Production Breeding Service Source Other',
                  questions: [
                    {
                      type: 'text',
                      name: 'chicken_production_breeding_service_source_other',
                      label:
                        'Other chicken Production Breeding Service Provider',
                      value: '',
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          name: 'use_chicken_production_breeding_services_no',
          value: 'No',
          code: '02',
          uuid: 'Use of chicken Production Breeding Services No',
          parallel_uuid: ['Use of Chicken Production Breeding Services Yes'],
        },
      ],
    },
    {
      type: 'multi_select',
      required: true,
      label: 'What is the purpose of keeping chicken?',
      value: [],
      options: [
        {
          value: 'Local Market Sale',
          code: '01',
          uuid: 'local_market_sale',
          parallel_uuid: [
            'export_market',
            'meat_consumption',
            'egg_consumption',
            'ornamental',
            'training',
            'other_use',
          ],
        },
        {
          value: 'Export Market',
          code: '02',
          uuid: 'export_market',
          parallel_uuid: [
            'local_market_sale',
            'meat_consumption',
            'egg_consumption',
            'ornamental',
            'training',
            'other_use',
          ],
        },
        {
          value: 'Meat Consumption',
          code: '03',
          uuid: 'meat_consumption',
          parallel_uuid: [
            'local_market_sale',
            'export_market',
            'egg_consumption',
            'ornamental',
            'training',
            'other_use',
          ],
        },
        {
          value: 'Egg Consumption',
          code: '04',
          uuid: 'egg_consumption',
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
            'egg_consumption',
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
            'egg_consumption',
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
            'egg_consumption',
            'ornamental',
            'training',
          ],
          questions: [
            {
              type: 'text',
              label: 'What is the other purpose of keeping chicken?',
              value: '',
              name: 'other_purpose_chicken',
            },
          ],
        },
      ],
    },
  ],
};

export {NEW_POULTRY_FORM};
