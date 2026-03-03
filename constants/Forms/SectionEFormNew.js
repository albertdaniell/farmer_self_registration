import uuid from 'react-native-uuid';

export const NEW_COFFEE_FORM = [
  {
    is_validated: false,
    is_editing: false,
    uuid: uuid.v4(),
    content: [
      // {
      //     type: 'point',
      //     parcel_name: '',
      //     // required: true,
      //     name: 'gps_coffee',
      //     label: 'Pick the GPS of the coffee farm by tapping if it is in the same zone',
      //     value: '',

      //   },
      {
        type: 'polygon',
        parcel_name: '',
        // required: true,
        name: 'polygon_coffee',
        label: 'Record the polygon of the coffee farm if it is in the same zone',
        value: [],

      },
      {
        label: 'What is the production system for coffee in the parcel?',
        type: 'radio',
        options: [
          {
            value: 'Compact plantation',
            code: 1,
          },
          {
            value: 'Scattered trees',
            code: 2,
          },
          {
            value: 'Alley cropping',
            code: 3,
          },
          {
            value: 'Hedge cropping',
            code: 4,
          },
        ],
        required: true,
        name: 'production_system_coffee',
        value: [],
      },
      {
        type: 'text',
        required: true,
        name: 'number_coffee_crop',
        keyboardType: 'numeric',
        label: 'What is the number of coffee trees?',
        keyboardType: 'numeric',
        value: '',
      },
      {
        type: 'text',
        required: true,
        name: 'average_kgs_coffee_per_year',
        keyboardType: 'numeric',
        label: 'What is the average kilograms harvested per year (in KGs)?',
        keyboardType: 'decimal-pad',
        value: '',
      },
      {
        required: true,
        label: 'Which variety of coffee do you have in your parcel?',
        type: 'multi_select',
        name: 'coffee_variety',
        value: [],
        options: [
          {
            value: 'Batian',
            code: 'A',
          },
          {
            value: 'Ruiru 11',
            code: 'B',
          },
          {
            value: 'SL-34',
            code: 'C',
          },
          {
            value: 'SL-28',
            code: 'D',
          },
          {
            value: 'K-7',
            code: 'E',
          },
          {
            value: 'Blue Mountain',
            code: 'F',
          },
          {
            value: 'Robusta Coffee',
            code: 'G',
          },
          {
            value: 'Any other',
            code: 'H',
            uuid: 'other_variety',
            questions: [
              {
                label: 'What is the other coffee variety?',
                value: null,
                name: 'other_variety',
                type: 'text',
              },
            ],
          },
        ],
      },
      {
        type: 'radio',
        name: 'cofee_status',
        label: 'What is the current status of your coffee farm?',
        value: null,
        required: true,

        options: [
          {
            value: 'Active and being harvested',
            code: 'A',
          },
          {
            value: 'Young and yet to be harvested',

            code: 'B',
          },
          {
            value: 'Recently pruned and waiting to be harvested later',

            code: 'C',
          },
          {
            value:
              'Neglected for now but will be revived when things get better',

            code: 'D',
          },
          {
            value: 'Neglected and there are no plans for revival',

            code: 'E',
          },
        ],
      },
      {
        type: 'radio',
        name: 'do_harvest_sell_coffee',
        label: 'Do you currently harvest and sell your coffee?',
        value: null,
        required: true,

        options: [
          {
            name: 'Yes',
            value: 'Yes',
            code: 1,
            uuid: 'yes_do_harvest_sell_coffee',
            parallel_uuid: ['no_do_harvest_sell_coffee'],
            questions: [
              {
                type: 'radio',
                name: 'when_coffee_harvesting',
                label:
                  'When was the current coffee you are harvesting planted?',
                value: null,
                required: true,

                options: [
                  {
                    value: 'Before 2020',
                    code: 1,
                    uuid: 'before_2020_yes_do_harvest_sell_coffee',
                    parallel_uuid: ['after_2020_yes_do_harvest_sell_coffee'],
                  },
                  {
                    value: 'After 2020',
                    code: 2,
                    uuid: 'after_2020_yes_do_harvest_sell_coffee',
                    parallel_uuid: ['before_2020_yes_do_harvest_sell_coffee'],
                    questions: [
                      {
                        type: 'radio',
                        label:
                          'If the current coffee you are harvesting was planted after 2020, what was the source of land?',
                        value: null,
                        required: true,
                        options: [
                          {
                            value: 'Previous idle land',

                            code: 1,
                          },
                          {
                            value: 'Acquired forested land',

                            code: 2,
                          },
                          {
                            value: 'Acquired non-forested land',

                            code: 3,
                          },
                        ],
                      },
                    ],
                  },
                  {value: 'Dont know', code: 3},
                ],
              },
              {
                type: 'multi_select',
                name: 'months_harvest_coffee',
                label: 'Which  months do you usually harvest your coffee?',
                value: [],
                options: [
                  {value: 'January-March', code: 'A'},
                  {value: 'April-June', code: 'B'},
                  {value: 'March', code: 'C'},
                  {value: 'July-September', code: 'D'},
                  {
                    value: 'October-December',
                    code: 'E',
                  },
                ],
              },
              {
                type: 'text',
                name: 'average_yield_coffee',
                label:
                  'What is the average yield of coffee (Cherry) per tree (in Kgs) during the time of harvesting?',
                value: null,
                required: true,
                keyboardType: 'numeric',
              },
            ],
          },
          {
            name: 'No',
            value: 'No',
            code: 2,
            uuid: 'no_do_harvest_sell_coffee',
            parallel_uuid: ['yes_do_harvest_sell_coffee'],
          },
        ],
      },
      {
        type: 'radio',
        name: 'cofee_processing',
        label: 'How do you usually process your coffee cherry?',
        value: null,
        options: [
          {
            value: 'Take to nearest factory',
            code: 1,
            uuid: 'cofee_processing_factory',
            parallel_uuid: [
              'cofee_processing_own',
              'cofee_processing_factory_buni',
            ],
            questions: [
              {
                label:
                  'If you process coffee in the nearest factory, what is the factory name?',
                type: 'text',
                value: null,
                name: 'factory_name_details',
              },

              {
                label:
                  'If you process coffee in the nearest factory, do you have a farmer member number (entry number)?',
                type: 'radio',
                value: [],
                name: 'entry_number_details_yes_no',
                options: [
                  {
                    value: 'Yes',
                    uuid: 'entry_number_details_yes',
                    parallel_uuid: ['entry_number_details_no'],
                    questions: [
                      {
                        label:
                          'What is your  farmer member number (entry number)?',
                        type: 'text',
                        value: null,
                        name: 'entry_number_details',
                      },
                    ],
                  },
                  {
                    value: 'No',
                    uuid: 'entry_number_details_no',
                    parallel_uuid: ['entry_number_details_yes'],
                  },
                ],
              },
            ],
          },
          {
            value: 'Own pulping',

            code: 2,
            uuid: 'cofee_processing_own',
            parallel_uuid: [
              'cofee_processing_factory',
              'cofee_processing_factory_buni',
            ],
          },
          {
            value: 'Dry processing (Buni)',

            code: 3,
            uuid: 'cofee_processing_factory_buni',
            parallel_uuid: ['cofee_processing_own', 'cofee_processing_factory'],
          },
        ],
      },
    ],
  },
];
