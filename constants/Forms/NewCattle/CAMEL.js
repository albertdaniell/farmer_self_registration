let NEW_CAMEL_FORM = {
  name: 'Camel',
  herd_structure:[],

  content: [
    
    {
      type: 'multi_select',
      name: 'camel_production_system_practiced',
      required: true,
      label:
        'What is the MAIN type of livestock production system practised by the household in keeping Camels?',
      value: [],
      options: [
        {
          name: 'camel_production_system_ranching',
          value: 'Ranching',
          code: '01',
          uuid: 'Camel Production System Ranching',
        },
        {
          name: 'camel_production_system_communal_grazing',
          value: 'Communal Grazing',
          code: '02',
          uuid: 'Camel Production System Communal Grazing',
        },
        {
          name: 'camel_production_system_pastrol',
          value: 'Pastrol',
          code: '03',
          uuid: 'Camel Production System Pastrol',
        },
        {
          name: 'camel_production_system_rotational_grazing_paddocking',
          value: 'Rotational grazing (paddocking)',
          code: '04',
          uuid: 'Camel Production System Rotational grazing (paddocking)',
        },
        {
          name: 'camel_production_system_open_field_browsing',
          value: 'Open Field Browsing',
          code: '04',
          uuid: 'Camel Production System Open Field Browsing',
        },
      ],
    },
    {
      type: 'multi_select',
      name: 'type_of_feeds_in_camel_production',
      required: true,
      label: 'Which type of feeds is the household using in Camel production?',
      value: [],
      options: [
        {
          name: 'type_of_feed_in_camel_production_pasture',
          value: 'Pasture',
          code: '01',
          category: 'Forages/roughages',
          uuid: 'type_of_feed_in_camel_production_pasture',
        },
        {
          name: 'type_of_feed_in_camel_production_tree_leaves_and_twigs_browse',
          value: 'Tree LEaves and twigs (Browse)',
          code: '02',
          category: 'Forages/roughages',
          uuid: 'type_of_feed_in_camel_production_tree_leaves_and_twigs_browse',
        },
        {
          name: 'type_of_feed_in_camel_production_vitamins',
          value: 'Vitamins',
          code: '03',
          category: 'Supplements/additives',
          uuid: 'type_of_feed_in_camel_production_vitamins',
        },
        {
          name: 'type_of_feed_in_camel_production_amino_acids',
          value: 'Amino acids',
          code: '04',
          category: 'Supplements/additives',
          uuid: 'type_of_feed_in_camel_production_amino_acids',
        },
        {
          name: 'type_of_feed_in_camel_production_minerals',
          value: 'Minerals',
          code: '05',
          category: 'Supplements/additives',
          uuid: 'type_of_feed_in_camel_production_minerals',
        },
        // {
        //     name:'type_of_feed_in_camel_production_minerals_other',
        //     value:'Other (Specificy)',
        //     code:'06',
        //     category:'Supplements/additives',
        //     uuid:'type_of_feed_in_camel_production_minerals'

        // },
      ],
    },
    {
      type: 'radio',
      name: 'main_source_of_camel_feed',
      required: true,
      label: 'What is the MAIN source of the camel feed?',
      value: [],
      options: [
        {
          name: 'main_source_of_camel_feed_own_farm',
          value: 'Own farm',
          code: '01',
          uuid: 'Camel Feed Source Own farm',
          questions: [
            {
              type: 'multi_select',
              name: 'types_of_on_farm_forages_in_camel_production',
              label:
                'Which types of on-farm forages does the household produce in camel production?',
              value: [],
              options: [
                {
                  name: 'camel_forages_natural_pastures',
                  value: 'Natural Pastures',
                  code: '01',
                  uuid: 'camel Forages Natural Pastures',
                  questions: [
                    {
                      type: 'text',
                      name: 'acres_under_camel_forage_natural_pastures',
                      label:
                        'What is the area in acres under natural pastures forage produced?',
                      value: 0,
                      keyboardType: 'numeric',
                    },
                  ],
                },
                {
                  name: 'camel_forages_improved_pastures',
                  value: 'Improved Pastures',
                  code: '02',
                  uuid: 'camel Forages Improved Pastures',
                  questions: [
                    {
                      type: 'text',
                      name: 'acres_under_camel_forage_improved_pastures',
                      label:
                        'What is the area in acres under improved pastures forage produced?',
                      value: 0,
                      keyboardType: 'numeric',
                    },
                  ],
                },
                {
                  name: 'camel_forages_crop_based_fodder',
                  value: 'Crop Based Fodder',
                  code: '03',
                  uuid: 'camel Forages Crop Based Fodder',
                  questions: [
                    {
                      type: 'text',
                      name: 'acres_under_camel_forage_crop_based_fodder',
                      label:
                        'What is the area in acres under crop based fodder forage produced?',
                      value: 0,
                      keyboardType: 'numeric',
                    },
                  ],
                },
                {
                  name: 'camel_forages_non_crop_fodder',
                  value: 'Non Crop Fodder',
                  code: '03',
                  uuid: 'camel Forages Non Crop Fodder',
                  questions: [
                    {
                      type: 'text',
                      name: 'acres_under_camel_forage_non_crop_fodder',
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
          parallel_uuid: [
            'Camel Feed SourceCommunal Grazing',
            'Camel Feed SourcePurchased from agrodealers',
            'Camel Feed Source Purchased from other farmers',
            'Camel Feed Source Government Subsidy',
            'Camel Feed Source Donation from other agencies',
            'Other(camel Feed Source)',
          ],
        },
        {
          name: 'main_source_of_camel_feed_communal_grazing',
          value: 'Communal Grazing',
          code: '02',
          uuid: 'Camel Feed SourceCommunal Grazing',
          questions: [],
          parallel_uuid: [
            'Camel Feed Source Own farm',
            'Camel Feed SourcePurchased from agrodealers',
            'Camel Feed Source Purchased from other farmers',
            'Camel Feed Source Government Subsidy',
            'Camel Feed Source Donation from other agencies',
            'Other(camel Feed Source)',
          ],
        },
        {
          name: 'main_source_of_camel_feed_purchased_from_agrodealers',
          value: 'Purchased from agrodealers',
          code: '03',
          uuid: 'Camel Feed SourcePurchased from agrodealers',
          parallel_uuid: [
            'Camel Feed Source Own farm',
            'Camel Feed SourceCommunal Grazing',
            'Camel Feed Source Purchased from other farmers',
            'Camel Feed Source Government Subsidy',
            'Camel Feed Source Donation from other agencies',
            'Other(camel Feed Source)',
          ],
        },
        {
          name: 'main_source_of_camel_feed_purchased_from_other_farmers',
          value: 'Purchased from other farmers',
          code: '04',
          uuid: 'Camel Feed Source Purchased from other farmers',
          parallel_uuid: [
            'Camel Feed Source Own farm',
            'Camel Feed SourceCommunal Grazing',
            'Camel Feed SourcePurchased from agrodealers',
            'Camel Feed Source Government Subsidy',
            'Camel Feed Source Donation from other agencies',
            'Other(camel Feed Source)',
          ],
        },
        {
          name: 'main_source_of_camel_feed_government_subsidy',
          value: 'Government Subsidy',
          code: '05',
          uuid: 'Camel Feed Source Government Subsidy',
          parallel_uuid: [
            'Camel Feed Source Own farm',
            'Camel Feed SourceCommunal Grazing',
            'Camel Feed SourcePurchased from agrodealers',
            'Camel Feed Source Purchased from other farmers',
            'Camel Feed Source Donation from other agencies',
            'Other(camel Feed Source)',
          ],
        },
        {
          name: 'main_source_of_camel_feed_donation_from_other_agencies',
          value: 'Donation from other agencies',
          code: '06',
          uuid: 'Camel Feed Source Donation from other agencies',
          parallel_uuid: [
            'Camel Feed Source Own farm',
            'Camel Feed SourceCommunal Grazing',
            'Camel Feed SourcePurchased from agrodealers',
            'Camel Feed Source Purchased from other farmers',
            'Camel Feed Source Government Subsidy',
            'Other(camel Feed Source)',
          ],
        },
        {
          name: 'main_source_of_camel_feed_other_specify',
          value: 'Other(Specify)',
          code: '07',
          uuid: 'Other(camel Feed Source)',
          questions: [
            {
              type: 'text',
              name: 'other_camel_feed_source',
              label: 'What other camel feed source do you have?',
              value: '',
            },
          ],
          parallel_uuid: [
            'Camel Feed Source Own farm',
            'Camel Feed SourceCommunal Grazing',
            'Camel Feed SourcePurchased from agrodealers',
            'Camel Feed Source Purchased from other farmers',
            'Camel Feed Source Government Subsidy',
            'Camel Feed Source Donation from other agencies',
          ],
        },
      ],
    },
    {
      type: 'radio',
      name: 'use_camel_production_breeding_services',
      required: true,
      label:
        'Does the household use any breeding services in camel production?',
      value: [],
      options: [
        {
          name: 'use_camel_production_breeding_services_yes',
          value: 'Yes',
          code: '01',
          uuid: 'Use of Camel Production Breeding Services Yes',
          parallel_uuid: ['Use of camel Production Breeding Services No'],
          questions: [
            {
              type: 'multi_select',
              name: 'breeding_methods_in_camel_production',
              label:
                'What breeding methods does the household use in camel production?',
              value: [],
              options: [
                {
                  name: 'breeding_methods_in_camel_production_natural',
                  value: 'Natural',
                  code: '01',
                  category: 'Natural',
                  uuid: 'camel Breeding Method Natural',
                },
                {
                  name: 'breeding_methods_in_camel_production_ai',
                  value: 'Artificial Insemination (AI)',
                  code: '02',
                  category: 'Assisted Reproductive Technologies',
                  uuid: 'camel Breeding Method AI',
                },
                {
                  name: 'breeding_methods_in_camel_production_other',
                  value: 'Other (Specify)',
                  code: '03s',
                  category: 'Assisted Reproductive Technologies',
                  uuid: 'camel Breeding Method Other',
                  questions: [
                    {
                      type: 'text',
                      name: 'camel_breeding_method_other',
                      label: 'What is the other camel breeding method used?',
                      value: '',
                      keyboardType: 'default',
                    },
                  ],
                },
              ],
            },
            {
              type: 'radio',
              name: 'camel_production_breeding_services_source',
              label:
                'What is the MAIN source of the breeding service(s) used in camel production?',
              value: [],
              options: [
                {
                  name: 'camel_production_breeding_services_source_govt',
                  value: 'Government',
                  code: '01',
                  uuid: 'camel Production Breeding Service Source Government',
                  parallel_uuid: [
                    'camel Production Breeding Service Source Private Providers',
                    'camel Production Breeding Service Source Community Driven Services',
                    'camel Production Breeding Service Source Other Farmers',
                    'camel Production Breeding Service Source Other',
                  ],
                  //   questions: [
                  //     {
                  //       type: 'text',
                  //       value: 0,
                  //       name: 'govt_camel_production_breeding_services',
                  //       keyboardType: 'numeric',
                  //       label: 'How many Government breeding services have you used?',
                  //       placeholder: 'Enter number',
                  //     },
                  //   ],
                },
                {
                  name: 'camel_production_breeding_services_source_private_providers',
                  value: 'Private Providers',
                  code: '02',
                  uuid: 'camel Production Breeding Service Source Private Providers',
                  parallel_uuid: [
                    'camel Production Breeding Service Source Government',
                    'camel Production Breeding Service Source Community Driven Services',
                    'camel Production Breeding Service Source Other Farmers',
                    'camel Production Breeding Service Source Other',
                  ],
                  //   questions: [
                  //     {
                  //       type: 'text',
                  //       value: 0,
                  //       name: 'private_camel_production_breeding_services',
                  //       keyboardType: 'numeric',
                  //       label: 'How many Private breeding services have you used?',
                  //       placeholder: 'Enter number',
                  //     },
                  //   ],
                },
                {
                  name: 'camel_production_breeding_services_source_community_driven_services',
                  value: 'Community Driven Services',
                  code: '03',
                  uuid: 'camel Production Breeding Service Source Community Driven Services',
                  parallel_uuid: [
                    'camel Production Breeding Service Source Government',
                    'camel Production Breeding Service Source Private Providers',
                    'camel Production Breeding Service Source Other Farmers',
                    'camel Production Breeding Service Source Other',
                  ],
                  //   questions: [
                  //     {
                  //       type: 'text',
                  //       value: 0,
                  //       name: 'community_camel_production_breeding_services',
                  //       keyboardType: 'numeric',
                  //       label: 'How many Community-driven breeding services have you used?',
                  //       placeholder: 'Enter number',
                  //     },
                  //   ],
                },
                {
                  name: 'camel_production_breeding_services_source_other_farmers',
                  value: 'Other Farmers',
                  code: '04',
                  uuid: 'camel Production Breeding Service Source Other Farmers',
                  parallel_uuid: [
                    'camel Production Breeding Service Source Government',
                    'camel Production Breeding Service Source Private Providers',
                    'camel Production Breeding Service Source Community Driven Services',
                    'camel Production Breeding Service Source Other',
                  ],
                  //   questions: [
                  //     {
                  //       type: 'text',
                  //       value: 0,
                  //       name: 'farmers_camel_production_breeding_services',
                  //       keyboardType: 'numeric',
                  //       label: 'How many breeding services from Other farmers have you used?',
                  //       placeholder: 'Enter number',
                  //     },
                  //   ],
                },
                {
                  name: 'camel_production_breeding_services_source_other_specify',
                  value: 'Other(Specify)',
                  code: '05',
                  uuid: 'camel Production Breeding Service Source Other',
                  parallel_uuid: [
                    'camel Production Breeding Service Source Government',
                    'camel Production Breeding Service Source Private Providers',
                    'camel Production Breeding Service Source Community Driven Services',
                    'camel Production Breeding Service Source Other Farmers',
                  ],
                  questions: [
                    // {
                    //   type: 'text',
                    //   value: 0,
                    //   name: 'other_specify_camel_production_breeding_services',
                    //   keyboardType: 'numeric',
                    //   label: 'How many Other (Specify) breeding services have you used?',
                    //   placeholder: 'Enter number',
                    // },
                    {
                      type: 'text',
                      name: 'camel_production_breeding_service_source_other',
                      label: 'Other Camel Production Breeding Service Provider',
                      value: '',
                      placeholder: 'Specify service provider',
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          name: 'use_camel_production_breeding_services_no',
          value: 'No',
          code: '02',
          uuid: 'Use of camel Production Breeding Services No',
          parallel_uuid: ['Use of camel Production Breeding Services Yes'],
        },
      ],
    },
    {
      type: 'radio',
      name: 'camel_production_main_purpose',
      required: true,
      label: 'What is the main purpose of keeping camel?',
      value: [],
      options: [
        {
          value: 'Local Market Sale',
          code: '01',
          uuid: 'camel Production Main Purpose Local Market Sale',
        },
        {
          value: 'Export Market',
          code: '02',
          uuid: 'camel Production Main Purpose Export Market',
        },
        {
          value: 'Tourism',
          code: '03',
          uuid: 'camel Production Main Purpose Tourism',
        },
        {
          value: 'Social-Cultural',
          code: '04',
          uuid: 'camel Production Main Purpose Social-Cultural',
        },
        {
          value: 'Drought',
          code: '05',
          uuid: 'camel Production Main Drought',
        },
        {
          value: 'Milk Consumption',
          code: '06',
          uuid: 'camel Production Main Milk Consumption',
        },
        {
          value: 'Meat Consumption',
          code: '07',
          uuid: 'camel Production Main Meat Consumption',
        },
      ],
    },
  ],
};

export {NEW_CAMEL_FORM};
