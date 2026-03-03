import uuid from 'react-native-uuid';

{
    name: 'Section H',
    heading: 'SECTION H: FARM TECHNOLOGY AND ASSETS',
    
    content: [
      {
        type: 'multi_select',
        label: 'What is the main source of power for farm activities?',
        value: [],
        required: true,
        name: 'source_of_power',
        options: [
          {name: 'Manual labor', value: 'Manual labor', code: 1},
          {name: 'Animal draught', value: 'Animal draught', code: 2},
          {
            name: 'Motorized (fossil fuels)',
            value: 'Motorized (fossil fuels)',
            code: 3,
          },
          {name: 'Wind', value: 'Wind', code: 4},
          {name: 'Solar', value: 'Solar', code: 5},
          {name: 'Grid electricity', value: 'Grid electricity', code: 6},
          {name: 'Other', value: 'Other', code: 7,
            uuid: uuid.v4(),
            questions:[
                {
                    label:"What is the other main source of power for farm activities?",
                    value:"",
                    name:"other_main_source_power",
                    type:"text"
                }
            ]
          },
        ],
        related_questions: [],
      },
      {
        type: 'multi_select',
        label: 'What is the main source of labour used in the farm?',
        value: [],
        required: true,
        name: 'source_of_power',
        options: [
          {name: 'Family members', value: 'Family members', code: 1},
          {
            name: 'Temporary hired help',
            value: 'Temporary hired help',
            code: 2,
          },
          {
            name: 'Both family members and temporary hired help',
            value: 'Both family members and temporary hired help',
            code: 4,
          },
          {
            name: 'Permanent Hired Help',
            value: 'Permanent Hired Help',
            code: 3,
          },
        ],
        related_questions: [],
      },

      {
        related_questions: [],
        type: 'multi_select',
        label:
          'What are the main types of General tools,equipment and machinery in use in the household?',
        value: [],
        required: true,
        name: 'main_types_of_general_tools',
        options: [
          {
            name: 'Basic Hand tools (hoe, panga)',
            value: 'Basic Hand tools (hoe, panga)',
            code: 'A',
            uuid: uuid.v4(),
            questions: [
              {
                option_code: 'A',
                label:
                  'How many of (Basic Hand tools (hoe, panga)) do you have?',
                name: 'basic_hand_tools_number',
                value: 0,keyboardType:"numeric",
                required: true,
                type: 'text',
              },
              {
                option_code: 'A',
                value: [],
                label:
                  'Is the (Basic Hand tools (hoe, panga)) in working condition?',
                name: 'basic_hand_tools_working_working_condition',
                required: true,
                type: 'select',
                options: [
                  {name: 'Yes', value: 'Yes'},
                  {name: 'No', value: 'No'},
                ],
              },
              {
                option_code: 'A',
                value: [],
                label:
                  'Who owns most of the frequently used equipment? (Basic Hand tools (hoe, panga))',
                name: 'basic_hand_tools_ownership',
                required: true,
                type: 'select',
                options: [
                  {name: 'Self/family', value: 'Self/family', code: '1'},
                  {name: 'Community', value: 'Community', code: '2'},
                  {name: 'Hirer', value: 'Hirer', code: '3'},
                  {name: 'Government', value: 'Government', code: '4'},
                ],
              },
            ],
          },
          {
            name: 'Rakes',
            value: 'Rakes',
            code: 'B',
            uuid: uuid.v4(),
            questions: [
              {
                option_code: 'B',
                label: 'How many of Rakes do you have?',
                name: 'rakes_number',
                value: 0,keyboardType:"numeric",
                required: true,
                type: 'text',
                keyboardType: 'numeric',
              },
              {
                option_code: 'B',
                value: [],
                label: 'Is the Rakes in working condition?',
                name: 'rakes_working_working_condition',
                required: true,
                type: 'select',
                options: [
                  {name: 'Yes', value: 'Yes'},
                  {name: 'No', value: 'No'},
                ],
              },
              {
                option_code: 'B',
                value: [],
                label:
                  'Who owns most of the frequently used equipment? (Rakes)',
                name: 'rakes_ownership',
                required: true,
                type: 'select',
                options: [
                  {name: 'Self/family', value: 'Self/family', code: '1'},
                  {name: 'Community', value: 'Community', code: '2'},
                  {name: 'Hirer', value: 'Hirer', code: '3'},
                  {name: 'Government', value: 'Government', code: '4'},
                ],
              },
            ],
          },
          {
            name: 'Secateurs',
            value: 'Secateurs',
            code: 'C',
            uuid: uuid.v4(),
            questions: [
              {
                option_code: 'C',
                label: 'How many of Secateurs do you have?',
                name: 'secateurs_number',
                value: 0,keyboardType:"numeric",
                required: true,
                type: 'text',
                keyboardType: 'numeric',
              },
              {
                value: [],
                option_code: 'C',
                label: 'Is the Secateurs in working condition?',
                name: 'secateurs_working_working_condition',
                required: true,
                type: 'select',
                options: [
                  {name: 'Yes', value: 'Yes'},
                  {name: 'No', value: 'No'},
                ],
              },
              {
                option_code: 'C',
                value: [],
                label:
                  'Who owns most of the frequently used equipment? (Secateurs)',
                name: 'secateurs_ownership',
                required: true,
                type: 'select',
                options: [
                  {name: 'Self/family', value: 'Self/family', code: '1'},
                  {name: 'Community', value: 'Community', code: '2'},
                  {name: 'Hirer', value: 'Hirer', code: '3'},
                  {name: 'Government', value: 'Government', code: '4'},
                ],
              },
            ],
          },
          {
            name: 'Knapsack spray pumps',
            value: 'Knapsack spray pumps',
            code: 'D',
            uuid: uuid.v4(),
            questions: [
              {
                option_code: 'D',
                label: 'How many of Knapsack spray pumps do you have?',
                name: 'knapsack_spray_pumps_number',
                value: 0,keyboardType:"numeric",
                required: true,
                type: 'text',
                keyboardType: 'numeric',
              },
              {
                option_code: 'D',
                value: [],
                label: 'Is the Knapsack spray pumps in working condition?',
                name: 'knapsack_spray_pumps_working_condtion',
                required: true,
                type: 'select',
                options: [
                  {name: 'Yes', value: 'Yes'},
                  {name: 'No', value: 'No'},
                ],
              },
              {
                option_code: 'D',
                value: [],
                label:
                  'Who owns most of the frequently used equipment? (Knapsack spray pumps)',
                name: 'knapsack_spray_pumps_ownership',
                required: true,
                type: 'select',
                options: [
                  {name: 'Self/family', value: 'Self/family', code: '1'},
                  {name: 'Community', value: 'Community', code: '2'},
                  {name: 'Hirer', value: 'Hirer', code: '3'},
                  {name: 'Government', value: 'Government', code: '4'},
                ],
              },
            ],
          },
          {
            name: 'Water pumps',
            value: 'Water pumps',
            code: 'E',
            uuid: uuid.v4(),
            questions: [
              {
                option_code: 'E',
                label: 'How many of Water pumps do you have?',
                name: 'water_pumps_number',
                value: 0,keyboardType:"numeric",
                required: true,
                type: 'text',
                keyboardType: 'numeric',
              },
              {
                option_code: 'E',
                value: [],
                label: 'Is the Water pumps in working condition?',
                name: 'water_pumps_working_condtion',
                required: true,
                type: 'select',
                options: [
                  {name: 'Yes', value: 'Yes'},
                  {name: 'No', value: 'No'},
                ],
              },
              {
                option_code: 'E',
                value: [],
                label:
                  'Who owns most of the frequently used equipment? (Water pumps)',
                name: 'water_pumps_working_ownership',
                required: true,
                type: 'select',
                options: [
                  {name: 'Self/family', value: 'Self/family', code: '1'},
                  {name: 'Community', value: 'Community', code: '2'},
                  {name: 'Hirer', value: 'Hirer', code: '3'},
                  {name: 'Government', value: 'Government', code: '4'},
                ],
              },
            ],
          },
          {
            name: 'Grain Millers',
            value: 'Grain Millers',
            code: 'F',
            uuid: uuid.v4(),
            questions: [
              {
                option_code: 'F',
               
                label: 'How many of Grain Millers do you have?',
                name: 'grain_millers_number',
                value: 0,keyboardType:"numeric",
                required: true,
                type: 'text',
                keyboardType: 'numeric',
              },
              {
                option_code: 'F',
                value: [],
                label: 'Is the Grain Millers in working condition?',
                name: 'grain_millers_working_condtion',
                required: true,
                type: 'select',
                options: [
                  {name: 'Yes', value: 'Yes'},
                  {name: 'No', value: 'No'},
                ],
              },
              {
                option_code: 'F',
                value: [],
                label:
                  'Who owns most of the frequently used equipment? (Grain Millers)',
                name: 'grain_millers_ownership',
                required: true,
                type: 'select',
                options: [
                  {name: 'Self/family', value: 'Self/family', code: '1'},
                  {name: 'Community', value: 'Community', code: '2'},
                  {name: 'Hirer', value: 'Hirer', code: '3'},
                  {name: 'Government', value: 'Government', code: '4'},
                ],
              },
            ],
          },
          // {name: 'None', value: 'None', code: 7},
        ],
        related_questions: [],
      },
      {
        type: 'multi_select',
        label:
          'What are the main types of crop farming,tools, equipment and machinery in use?',
        value: [],
        required: true,
        name: 'crop_farming_tools',
        options: [
          {
            name: 'Farm waste Pulverizers',
            value: 'Farm waste Pulverizers',
            code: 'A',
            uuid: uuid.v4(),

            questions: [
              {
                option_code: 'A',
                label: 'How many of Farm waste Pulverizers do you have?',
                name: 'farm_waste_pulverizers_number',
                value: 0,keyboardType:"numeric",
                required: true,
                type: 'text',
                keyboardType: 'numeric',
              },
              {
                option_code: 'A',
                value: [],
                label: 'Is the Farm waste Pulverizers in working condition?',
                name: 'farm_water_pulverizers_condtion',
                required: true,
                type: 'select',
                options: [
                  {name: 'Yes', value: 'Yes'},
                  {name: 'No', value: 'No'},
                ],
              },
              {
                option_code: 'A',
                value: [],
                label:
                  'Who owns most of the frequently used equipment? (Farm waste Pulverizers)',
                name: 'farm_water_pulverizers_ownership',
                required: true,
                type: 'select',
                options: [
                  {name: 'Self/family', value: 'Self/family', code: '1'},
                  {name: 'Community', value: 'Community', code: '2'},
                  {name: 'Hirer', value: 'Hirer', code: '3'},
                  {name: 'Government', value: 'Government', code: '4'},
                ],
              },
            ],
          },
          {
            name: 'Combine harvesters',
            value: 'Combine harvesters',
            code: 'B',
            uuid: uuid.v4(),
            questions: [
              {
                option_code: 'B',

                label: 'How many of Combine harvesters do you have?',
                name: 'combine_harvesters_number',
                value: 0,keyboardType:"numeric",
                required: true,
                type: 'text',
                keyboardType: 'numeric',
              },
              {
                option_code: 'B',
                value: [],
                label: 'Is the Combine harvesters in working condition?',
                name: 'combine_harvesters_condtion',
                required: true,
                type: 'select',
                options: [
                  {name: 'Yes', value: 'Yes'},
                  {name: 'No', value: 'No'},
                ],
              },
              {
                option_code: 'B',
                value: [],
                label:
                  'Who owns most of the frequently used equipment? (Combine harvesters)',
                name: 'combine_harvesters_ownership',
                required: true,
                type: 'select',
                options: [
                  {name: 'Self/family', value: 'Self/family', code: '1'},
                  {name: 'Community', value: 'Community', code: '2'},
                  {name: 'Hirer', value: 'Hirer', code: '3'},
                  {name: 'Government', value: 'Government', code: '4'},
                ],
              },
            ],
          },
          {
            name: 'Harrows',
            value: 'Harrows',
            code: 'C',
            uuid: uuid.v4(),
            questions: [
              {
                option_code: 'C',

                label: 'How many of Harrows do you have?',
                name: 'harrows_number',
                value: 0,keyboardType:"numeric",
                required: true,
                type: 'text',
                keyboardType: 'numeric',
              },
              {
                option_code: 'C',
                value: [],
                label: 'Is the Harrows in working condition?',
                name: 'harrows_condtion',
                required: true,
                type: 'select',
                options: [
                  {name: 'Yes', value: 'Yes'},
                  {name: 'No', value: 'No'},
                ],
              },
              {
                option_code: 'C',
                value: [],
                label:
                  'Who owns most of the frequently used equipment? (Harrows)',
                name: 'harrows_ownership',
                required: true,
                type: 'select',
                options: [
                  {name: 'Self/family', value: 'Self/family', code: '1'},
                  {name: 'Community', value: 'Community', code: '2'},
                  {name: 'Hirer', value: 'Hirer', code: '3'},
                  {name: 'Government', value: 'Government', code: '4'},
                ],
              },
            ],
          },
          {
            name: 'Ox-Ploughs',
            value: 'Ox-Ploughs',
            code: 'D',
            uuid: uuid.v4(),
            questions: [
              {
                option_code: 'D',

                label: 'How many of Ox-Ploughs do you have?',
                name: 'ox_ploughs_number',
                value: 0,keyboardType:"numeric",
                required: true,
                type: 'text',
                keyboardType: 'numeric',
              },
              {
                option_code: 'D',
                value: [],
                label: 'Is the Ox-Ploughs in working condition?',
                name: 'ox_ploughs_condtion',
                required: true,
                type: 'select',
                options: [
                  {name: 'Yes', value: 'Yes'},
                  {name: 'No', value: 'No'},
                ],
              },
              {
                option_code: 'D',
                value: [],
                label:
                  'Who owns most of the frequently used equipment? (Ox-Ploughs)',
                name: 'ox_ploughs_ownership',
                required: true,
                type: 'select',
                options: [
                  {name: 'Self/family', value: 'Self/family', code: '1'},
                  {name: 'Community', value: 'Community', code: '2'},
                  {name: 'Hirer', value: 'Hirer', code: '3'},
                  {name: 'Government', value: 'Government', code: '4'},
                ],
              },
            ],
          },
          {
            name: 'Tractor drawn Planters',
            value: 'Tractor drawn Planters',
            code: 'E',
            uuid: uuid.v4(),
            questions: [
              {
                option_code: 'E',

                label: 'How many of Tractor drawn Planters do you have?',
                name: 'tractor_drawn_planters_number',
                value: 0,keyboardType:"numeric",
                required: true,
                type: 'text',
                keyboardType: 'numeric',
              },
              {
                option_code: 'E',
                value: [],
                label: 'Is the Tractor drawn Planters in working condition?',
                name: 'tractor_drawn_planters_condtion',
                required: true,
                type: 'select',
                options: [
                  {name: 'Yes', value: 'Yes'},
                  {name: 'No', value: 'No'},
                ],
              },
              {
                option_code: 'E',
                value: [],
                label:
                  'Who owns most of the frequently used equipment? (Tractor drawn Planters)',
                name: 'tractor_drawn_planters_ownership',
                required: true,
                type: 'select',
                options: [
                  {name: 'Self/family', value: 'Self/family', code: '1'},
                  {name: 'Community', value: 'Community', code: '2'},
                  {name: 'Hirer', value: 'Hirer', code: '3'},
                  {name: 'Government', value: 'Government', code: '4'},
                ],
              },
            ],
          },
          {
            name: 'Tractors',
            value: 'Tractors',
            code: 'F',
            uuid: uuid.v4(),
            questions: [
              {
                option_code: 'F',

                label: 'How many of Tractor do you have?',
                name: 'tractor_number',
                value: 0,keyboardType:"numeric",
                required: true,
                type: 'text',
                keyboardType: 'numeric',
              },
              {
                option_code: 'F',
                value: [],
                label: 'Is the Tractor in working condition?',
                name: 'tractor_condtion',
                required: true,
                type: 'select',
                options: [
                  {name: 'Yes', value: 'Yes'},
                  {name: 'No', value: 'No'},
                ],
              },
              {
                option_code: 'F',
                value: [],
                label:
                  'Who owns most of the frequently used equipment? (Tractor)',
                name: 'tractor_ownership',
                required: true,
                type: 'select',
                options: [
                  {name: 'Self/family', value: 'Self/family', code: '1'},
                  {name: 'Community', value: 'Community', code: '2'},
                  {name: 'Hirer', value: 'Hirer', code: '3'},
                  {name: 'Government', value: 'Government', code: '4'},
                ],
              },
            ],
          },
        ],
        related_questions: [],
      },
      {
        related_questions: [],
        type: 'multi_select',
        label:
          'What are the main types of Livestock farming ,tools,equipment and machinery in use?',
        value: [],
        required: true,
        name: 'livestcok_farming_tools',
        options: [
          {
            name: 'Burdizzo',
            value: 'Burdizzo',
            code: 'A',
            uuid: uuid.v4(),
            questions: [
              {
                option_code: 'A',

                label: 'How many of Burdizzo do you have?',
                name: 'burdizzo_number',
                value: 0,keyboardType:"numeric",
                required: true,
                type: 'text',
                keyboardType: 'numeric',
              },
              {
                option_code: 'A',
                value: [],
                label: 'Is the Burdizzo in working condition?',
                name: 'burdizzo_working_condition',
                required: true,
                type: 'select',
                options: [
                  {name: 'Yes', value: 'Yes'},
                  {name: 'No', value: 'No'},
                ],
              },
              {
                option_code: 'A',
                value: [],
                label:
                  'Who owns most of the frequently used equipment? (Burdizzo)',
                name: 'burdizzo_ownership',
                required: true,
                type: 'select',
                options: [
                  {name: 'Self/family', value: 'Self/family', code: '1'},
                  {name: 'Community', value: 'Community', code: '2'},
                  {name: 'Hirer', value: 'Hirer', code: '3'},
                  {name: 'Government', value: 'Government', code: '4'},
                ],
              },
            ],
          },
          {
            name: 'Chaff cutters',
            value: 'Chaff cutters',
            code: 'B',
            uuid: uuid.v4(),
            questions: [
              {
                option_code: 'B',
                label: 'How many of Chaff cutters do you have?',
                name: 'chaff_number',
                value: 0,keyboardType:"numeric",
                required: true,
                type: 'text',
                keyboardType: 'numeric',
              },
              {
                option_code: 'B',
                value: [],
                label: 'Is the Chaff cutters in working condition?',
                name: 'chaff_working_condition',
                required: true,
                type: 'select',
                options: [
                  {name: 'Yes', value: 'Yes'},
                  {name: 'No', value: 'No'},
                ],
              },
              {
                option_code: 'B',
                value: [],
                label:
                  'Who owns most of the frequently used equipment? (Chaff cutters)',
                name: 'chaff_ownership',
                required: true,
                type: 'select',
                options: [
                  {name: 'Self/family', value: 'Self/family', code: '1'},
                  {name: 'Community', value: 'Community', code: '2'},
                  {name: 'Hirer', value: 'Hirer', code: '3'},
                  {name: 'Government', value: 'Government', code: '4'},
                ],
              },
            ],
          },
          {
            name: 'Feeders',
            value: 'Feeders',
            code: 'C',
            uuid: uuid.v4(),
            questions: [
              {
                option_code: 'C',

                label: 'How many of Feeders do you have?',
                name: 'feeder_number',
                value: 0,keyboardType:"numeric",
                required: true,
                type: 'text',
                keyboardType: 'numeric',
              },
              {
                option_code: 'C',
                value: [],
                label: 'Is the Feeders in working condition?',
                name: 'feeder_condition',
                required: true,
                type: 'select',
                options: [
                  {name: 'Yes', value: 'Yes'},
                  {name: 'No', value: 'No'},
                ],
              },
              {
                option_code: 'C',
                value: [],
                label:
                  'Who owns most of the frequently used equipment? (Feeders)',
                name: 'feeder_ownership',
                required: true,
                type: 'select',
                options: [
                  {name: 'Self/family', value: 'Self/family', code: '1'},
                  {name: 'Community', value: 'Community', code: '2'},
                  {name: 'Hirer', value: 'Hirer', code: '3'},
                  {name: 'Government', value: 'Government', code: '4'},
                ],
              },
            ],
          },
          {
            name: 'Grass cutter',
            value: 'Grass cutter',
            code: 'D',
            uuid: uuid.v4(),
            questions: [
              {
                option_code: 'D',

                label: 'How many of Grass cutter do you have?',
                name: 'grass_cutter_number',
                value: 0,keyboardType:"numeric",
                required: true,
                type: 'text',
                keyboardType: 'numeric',
              },
              {
                option_code: 'D',
                value: [],
                label: 'Is the Grass cutter in working condition?',
                name: 'grass_cutter_condition',
                required: true,
                type: 'select',
                options: [
                  {name: 'Yes', value: 'Yes'},
                  {name: 'No', value: 'No'},
                ],
              },
              {
                option_code: 'D',
                value: [],
                label:
                  'Who owns most of the frequently used equipment? (Grass cutter)',
                name: 'grass_cutter_ownership',
                required: true,
                type: 'select',
                options: [
                  {name: 'Self/family', value: 'Self/family', code: '1'},
                  {name: 'Community', value: 'Community', code: '2'},
                  {name: 'Hirer', value: 'Hirer', code: '3'},
                  {name: 'Government', value: 'Government', code: '4'},
                ],
              },
            ],
          },
          {
            name: 'Hatchers / Brooders',
            value: 'Hatchers / Brooders',
            code: 'E',
            uuid: uuid.v4(),
            questions: [
              {
                option_code: 'E',
                label: 'How many of Hatchers / Brooders do you have?',
                name: 'hatchers_number',
                value: 0,keyboardType:"numeric",
                required: true,
                type: 'text',
                keyboardType: 'numeric',
              },
              {
                option_code: 'E',
                value: [],
                label: 'Is the Hatchers / Brooders in working condition?',
                name: 'hatchers_condition',
                required: true,
                type: 'select',
                options: [
                  {name: 'Yes', value: 'Yes'},
                  {name: 'No', value: 'No'},
                ],
              },
              {
                option_code: 'E',
                value: [],
                label:
                  'Who owns most of the frequently used equipment? (Hatchers / Brooders)',
                name: 'hatchers_ownership',
                required: true,
                type: 'select',
                options: [
                  {name: 'Self/family', value: 'Self/family', code: '1'},
                  {name: 'Community', value: 'Community', code: '2'},
                  {name: 'Hirer', value: 'Hirer', code: '3'},
                  {name: 'Government', value: 'Government', code: '4'},
                ],
              },
            ],
          },
          {
            name: 'Hay Bailers',
            value: 'Hay Bailers',
            code: 'F',
            uuid: uuid.v4(),
            questions: [
              {
                option_code: 'F',

                label: 'How many of Hay Bailers do you have?',
                name: 'hay_bailers_number',
                value: 0,keyboardType:"numeric",
                required: true,
                type: 'text',
                keyboardType: 'numeric',
              },
              {
                option_code: 'F',
                value: [],
                label: 'Is the Hay Bailers in working condition?',
                name: 'hay_bailers_condition',
                required: true,
                type: 'select',
                options: [
                  {name: 'Yes', value: 'Yes'},
                  {name: 'No', value: 'No'},
                ],
              },
              {
                option_code: 'F',
                value: [],
                label:
                  'Who owns most of the frequently used equipment? (Hay Bailers)',
                name: 'hay_bailers_ownership',
                required: true,
                type: 'select',
                options: [
                  {name: 'Self/family', value: 'Self/family', code: '1'},
                  {name: 'Community', value: 'Community', code: '2'},
                  {name: 'Hirer', value: 'Hirer', code: '3'},
                  {name: 'Government', value: 'Government', code: '4'},
                ],
              },
            ],
          },
          {
            name: 'Hoof trimmer',
            value: 'Hoof trimmer',
            code: 'G',
            uuid: uuid.v4(),
            questions: [
              {
                option_code: 'G',
                label: 'How many of Hoof trimmer do you have?',
                name: 'hoof_trimmer_number',
                value: 0,keyboardType:"numeric",
                required: true,
                type: 'text',
                keyboardType: 'numeric',
              },
              {
                option_code: 'G',
                value: [],
                label: 'Is the Hoof trimmer in working condition?',
                name: 'hoof_trimmer_condition',
                required: true,
                type: 'select',
                options: [
                  {name: 'Yes', value: 'Yes'},
                  {name: 'No', value: 'No'},
                ],
              },
              {
                option_code: 'G',
                value: [],
                label:
                  'Who owns most of the frequently used equipment? (Hoof trimmer)',
                name: 'hoof_trimmer_ownership',
                required: true,
                type: 'select',
                options: [
                  {name: 'Self/family', value: 'Self/family', code: '1'},
                  {name: 'Community', value: 'Community', code: '2'},
                  {name: 'Hirer', value: 'Hirer', code: '3'},
                  {name: 'Government', value: 'Government', code: '4'},
                ],
              },
            ],
          },
          {
            name: 'Incubators',
            value: 'Incubators',
            code: 'H',
            uuid: uuid.v4(),
            questions: [
              {
                option_code: 'H',

                label: 'How many of Incubators do you have?',
                name: 'incubators_number',
                value: 0,keyboardType:"numeric",
                required: true,
                type: 'text',
                keyboardType: 'numeric',
              },
              {
                option_code: 'H',
                value: [],
                label: 'Is the Incubators in working condition?',
                name: 'incubators_condition',
                required: true,
                type: 'select',
                options: [
                  {name: 'Yes', value: 'Yes'},
                  {name: 'No', value: 'No'},
                ],
              },
              {
                option_code: 'H',
                value: [],
                label:
                  'Who owns most of the frequently used equipment? (Incubators)',
                name: 'incubators_ownership',
                required: true,
                type: 'select',
                options: [
                  {name: 'Self/family', value: 'Self/family', code: '1'},
                  {name: 'Community', value: 'Community', code: '2'},
                  {name: 'Hirer', value: 'Hirer', code: '3'},
                  {name: 'Government', value: 'Government', code: '4'},
                ],
              },
            ],
          },
          {
            name: 'Milking Machines',
            value: 'Milking Machines',
            code: 'J',
            uuid: uuid.v4(),
            questions: [
              {
                option_code: 'J',

                label: 'How many of Milking Machines do you have?',
                name: 'milking_machines_number',
                value: 0,keyboardType:"numeric",
                required: true,
                type: 'text',
                keyboardType: 'numeric',
              },
              {
                option_code: 'J',
                value: [],
                label: 'Is the Milking Machines in working condition?',
                name: 'milking_machines_condition',
                required: true,
                type: 'select',
                options: [
                  {name: 'Yes', value: 'Yes'},
                  {name: 'No', value: 'No'},
                ],
              },
              {
                option_code: 'J',
                value: [],
                label:
                  'Who owns most of the frequently used equipment? (Milking Machines)',
                name: 'milking_machines_ownership',
                required: true,
                type: 'select',
                options: [
                  {name: 'Self/family', value: 'Self/family', code: '1'},
                  {name: 'Community', value: 'Community', code: '2'},
                  {name: 'Hirer', value: 'Hirer', code: '3'},
                  {name: 'Government', value: 'Government', code: '4'},
                ],
              },
            ],
          },
          {
            name: 'Animal Sprayers',
            value: 'Animal Sprayers',
            code: 'K',
            uuid: uuid.v4(),
            questions: [
              {
                option_code: 'K',

                label: 'How many of Animal Sprayers do you have?',
                name: 'animal_sprayers_number',
                value: 0,keyboardType:"numeric",
                required: true,
                type: 'text',
                keyboardType: 'numeric',
              },
              {
                option_code: 'K',
                value: [],
                label: 'Is the Animal Sprayers in working condition?',
                name: 'animal_sprayers_condition',
                required: true,
                type: 'select',
                options: [
                  {name: 'Yes', value: 'Yes'},
                  {name: 'No', value: 'No'},
                ],
              },
              {
                option_code: 'K',
                value: [],
                label:
                  'Who owns most of the frequently used equipment? (Animal Sprayers)',
                name: 'animal_sprayers_ownership',
                required: true,
                type: 'select',
                options: [
                  {name: 'Self/family', value: 'Self/family', code: '1'},
                  {name: 'Community', value: 'Community', code: '2'},
                  {name: 'Hirer', value: 'Hirer', code: '3'},
                  {name: 'Government', value: 'Government', code: '4'},
                ],
              },
            ],
          },
          {
            name: 'Waterers',
            value: 'Waterers',
            code: 'L',
            uuid: uuid.v4(),
            questions: [
              {
                option_code: 'L',

                label: 'How many of Waterers do you have?',
                name: 'waterers_number',
                value: 0,keyboardType:"numeric",
                required: true,
                type: 'text',
                keyboardType: 'numeric',
              },
              {
                option_code: 'L',
                value: [],
                label: 'Is the Waterers in working condition?',
                name: 'waterers_condition',
                required: true,
                type: 'select',
                options: [
                  {name: 'Yes', value: 'Yes'},
                  {name: 'No', value: 'No'},
                ],
              },
              {
                option_code: 'L',
                value: [],
                label:
                  'Who owns most of the frequently used equipment? (Waterers)',
                name: 'waterers_ownership',
                required: true,
                type: 'select',
                options: [
                  {name: 'Self/family', value: 'Self/family', code: '1'},
                  {name: 'Community', value: 'Community', code: '2'},
                  {name: 'Hirer', value: 'Hirer', code: '3'},
                  {name: 'Government', value: 'Government', code: '4'},
                ],
              },
            ],
          },
        ],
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
            name: 'Bee hives',
            value: 'Bee hives',
            code: 'A',
            uuid: uuid.v4(),
            questions: [
              {
                option_code: 'A',

                label: 'How many Bee hives do you have?',
                name: 'beehive_number',
                value: 0,keyboardType:"numeric",
                required: true,
                type: 'text',
                keyboardType: 'numeric',
              },
              {
                option_code: 'A',
                value: [],
                label: 'Are the Bee hives in working condition?',
                name: 'beehive_condition',
                required: true,
                type: 'select',
                options: [
                  {name: 'Yes', value: 'Yes'},
                  {name: 'No', value: 'No'},
                ],
              },
              {
                option_code: 'A',
                value: [],
                label:
                  'Who owns most of the frequently used equipment? (Bee hives)',
                name: 'beehive_ownership',
                required: true,
                type: 'select',
                options: [
                  {name: 'Self/family', value: 'Self/family', code: '1'},
                  {name: 'Community', value: 'Community', code: '2'},
                  {name: 'Hirer', value: 'Hirer', code: '3'},
                  {name: 'Government', value: 'Government', code: '4'},
                ],
              },
            ],
          },
          {
            name: 'Bee harvesting suit',
            value: 'Bee harvesting suit',
            code: 'B',
            uuid: uuid.v4(),
            questions: [
              {
                option_code: 'B',

                label: 'How many Bee harvesting suits do you have?',
                name: 'bee_harvesting_suit_number',
                value: 0,keyboardType:"numeric",
                required: true,
                type: 'text',
                keyboardType: 'numeric',
              },
              {
                option_code: 'B',
                value: [],
                label: 'Are the Bee harvesting suits in working condition?',
                name: 'bee_harvesting_suit_condition',
                required: true,
                type: 'select',
                options: [
                  {name: 'Yes', value: 'Yes'},
                  {name: 'No', value: 'No'},
                ],
              },
              {
                option_code: 'B',
                value: [],
                label:
                  'Who owns most of the frequently used equipment? (Bee harvesting suit)',
                name: 'bee_harvesting_suit_ownership',
                required: true,
                type: 'select',
                options: [
                  {name: 'Self/family', value: 'Self/family', code: '1'},
                  {name: 'Community', value: 'Community', code: '2'},
                  {name: 'Hirer', value: 'Hirer', code: '3'},
                  {name: 'Government', value: 'Government', code: '4'},
                ],
              },
            ],
          },
          {
            name: 'Catcher box',
            value: 'Catcher box',
            code: 'C',
            uuid: uuid.v4(),
            questions: [
              {
                option_code: 'C',

                label: 'How many Catcher boxes do you have?',
                name: 'catcher_box_number',
                value: 0,keyboardType:"numeric",
                required: true,
                type: 'text',
                keyboardType: 'numeric',
              },
              {
                option_code: 'C',
                value: [],
                label: 'Are the Catcher boxes in working condition?',
                name: 'catcher_box_condition',
                required: true,
                type: 'select',
                options: [
                  {name: 'Yes', value: 'Yes'},
                  {name: 'No', value: 'No'},
                ],
              },
              {
                option_code: 'C',
                value: [],
                label:
                  'Who owns most of the frequently used equipment? (Catcher box)',
                name: 'catcher_box_ownership',
                required: true,
                type: 'select',
                options: [
                  {name: 'Self/family', value: 'Self/family', code: '1'},
                  {name: 'Community', value: 'Community', code: '2'},
                  {name: 'Hirer', value: 'Hirer', code: '3'},
                  {name: 'Government', value: 'Government', code: '4'},
                ],
              },
            ],
          },
          {
            name: 'Feeders',
            value: 'Feeders',
            code: 'D',
            uuid: uuid.v4(),
            questions: [
              {
                option_code: 'D',

                label: 'How many Feeders do you have?',
                name: 'feeders_number',
                value: 0,keyboardType:"numeric",
                required: true,
                type: 'text',
                keyboardType: 'numeric',
              },
              {
                option_code: 'D',
                value: [],
                label: 'Are the Feeders in working condition?',
                name: 'feeders_condition',
                required: true,
                type: 'select',
                options: [
                  {name: 'Yes', value: 'Yes'},
                  {name: 'No', value: 'No'},
                ],
              },
              {
                option_code: 'D',
                value: [],
                label:
                  'Who owns most of the frequently used equipment? (Feeders)',
                name: 'feeders_ownership',
                required: true,
                type: 'select',
                options: [
                  {name: 'Self/family', value: 'Self/family', code: '1'},
                  {name: 'Community', value: 'Community', code: '2'},
                  {name: 'Hirer', value: 'Hirer', code: '3'},
                  {name: 'Government', value: 'Government', code: '4'},
                ],
              },
            ],
          },
          {
            name: 'Honey extractor',
            value: 'Honey extractor',
            code: 'E',
            uuid: uuid.v4(),
            questions: [
              {
                option_code: 'E',

                label: 'How many Honey extractors do you have?',
                name: 'honey_extractor_number',
                value: 0,keyboardType:"numeric",
                required: true,
                type: 'text',
                keyboardType: 'numeric',
              },
              {
                option_code: 'E',
                value: [],
                label: 'Are the Honey extractors in working condition?',
                name: 'honey_extractor_condition',
                required: true,
                type: 'select',
                options: [
                  {name: 'Yes', value: 'Yes'},
                  {name: 'No', value: 'No'},
                ],
              },
              {
                option_code: 'E',
                value: [],
                label:
                  'Who owns most of the frequently used equipment? (Honey extractor)',
                name: 'honey_extractor_ownership',
                required: true,
                type: 'select',
                options: [
                  {name: 'Self/family', value: 'Self/family', code: '1'},
                  {name: 'Community', value: 'Community', code: '2'},
                  {name: 'Hirer', value: 'Hirer', code: '3'},
                  {name: 'Government', value: 'Government', code: '4'},
                ],
              },
            ],
          },
          {
            name: 'Kenya Top Beehive',
            value: 'Kenya Top Beehive',
            code: 'F',
            uuid: uuid.v4(),
            questions: [
              {
                option_code: 'F',

                label: 'How many Kenya Top Beehives do you have?',
                name: 'kenya_top_beehive_number',
                value: 0,keyboardType:"numeric",
                required: true,
                type: 'text',
                keyboardType: 'numeric',
              },
              {
                option_code: 'F',
                value: [],
                label: 'Are the Kenya Top Beehives in working condition?',
                name: 'kenya_top_beehive_condition',
                required: true,
                type: 'select',
                options: [
                  {name: 'Yes', value: 'Yes'},
                  {name: 'No', value: 'No'},
                ],
              },
              {
                option_code: 'F',
                value: [],
                label:
                  'Who owns most of the frequently used equipment? (Kenya Top Beehive)',
                name: 'kenya_top_beehive_ownership',
                required: true,
                type: 'select',
                options: [
                  {name: 'Self/family', value: 'Self/family', code: '1'},
                  {name: 'Community', value: 'Community', code: '2'},
                  {name: 'Hirer', value: 'Hirer', code: '3'},
                  {name: 'Government', value: 'Government', code: '4'},
                ],
              },
            ],
          },
          {
            name: 'Langstroth hive',
            value: 'Langstroth hive',
            code: 'G',
            uuid: uuid.v4(),
            questions: [
              {
                option_code: 'G',

                label: 'How many Langstroth hives do you have?',
                name: 'langstroth_hive_number',
                value: 0,keyboardType:"numeric",
                required: true,
                type: 'text',
                keyboardType: 'numeric',
              },
              {
                option_code: 'G',
                value: [],
                label: 'Are the Langstroth hives in working condition?',
                name: 'langstroth_hive_condition',
                required: true,
                type: 'select',
                options: [
                  {name: 'Yes', value: 'Yes'},
                  {name: 'No', value: 'No'},
                ],
              },
              {
                option_code: 'G',
                value: [],
                label:
                  'Who owns most of the frequently used equipment? (Langstroth hive)',
                name: 'langstroth_hive_ownership',
                required: true,
                type: 'select',
                options: [
                  {name: 'Self/family', value: 'Self/family', code: '1'},
                  {name: 'Community', value: 'Community', code: '2'},
                  {name: 'Hirer', value: 'Hirer', code: '3'},
                  {name: 'Government', value: 'Government', code: '4'},
                ],
              },
            ],
          },
          {
            name: 'Smoker',
            value: 'Smoker',
            code: 'H',
            uuid: uuid.v4(),
            questions: [
              {
                option_code: 'H',

                label: 'How many Smokers do you have?',
                name: 'smoker_number',
                value: 0,keyboardType:"numeric",
                required: true,
                type: 'text',
                keyboardType: 'numeric',
              },
              {
                option_code: 'H',
                value: [],
                label: 'Are the Smokers in working condition?',
                name: 'smoker_condition',
                required: true,
                type: 'select',
                options: [
                  {name: 'Yes', value: 'Yes'},
                  {name: 'No', value: 'No'},
                ],
              },
              {
                option_code: 'H',
                value: [],
                label:
                  'Who owns most of the frequently used equipment? (Smoker)',
                name: 'smoker_ownership',
                required: true,
                type: 'select',
                options: [
                  {name: 'Self/family', value: 'Self/family', code: '1'},
                  {name: 'Community', value: 'Community', code: '2'},
                  {name: 'Hirer', value: 'Hirer', code: '3'},
                  {name: 'Government', value: 'Government', code: '4'},
                ],
              },
            ],
          },
          {
            name: 'Traditional hive',
            value: 'Traditional hive',
            code: 'I',
            uuid: uuid.v4(),
            questions: [
              {
                option_code: 'I',

                label: 'How many Traditional hives do you have?',
                name: 'traditional_hive_number',
                value: 0,keyboardType:"numeric",
                required: true,
                type: 'text',
                keyboardType: 'numeric',
              },
              {
                option_code: 'I',
                value: [],
                label: 'Are the Traditional hives in working condition?',
                name: 'traditional_hive_condition',
                required: true,
                type: 'select',
                options: [
                  {name: 'Yes', value: 'Yes'},
                  {name: 'No', value: 'No'},
                ],
              },
              {
                option_code: 'I',
                value: [],
                label:
                  'Who owns most of the frequently used equipment? (Traditional hive)',
                name: 'traditional_hive_ownership',
                required: true,
                type: 'select',
                options: [
                  {name: 'Self/family', value: 'Self/family', code: '1'},
                  {name: 'Community', value: 'Community', code: '2'},
                  {name: 'Hirer', value: 'Hirer', code: '3'},
                  {name: 'Government', value: 'Government', code: '4'},
                ],
              },
            ],
          },
          {
            name: 'Wax extractor',
            value: 'Wax extractor',
            code: 'J',
            uuid: uuid.v4(),
            questions: [
              {
                option_code: 'J',

                label: 'How many Wax extractors do you have?',
                name: 'wax_extractor_number',
                value: 0,keyboardType:"numeric",
                required: true,
                type: 'text',
                keyboardType: 'numeric',
              },
              {
                option_code: 'J',
                value: [],
                label: 'Are the Wax extractors in working condition?',
                name: 'wax_extractor_condition',
                required: true,
                type: 'select',
                options: [
                  {name: 'Yes', value: 'Yes'},
                  {name: 'No', value: 'No'},
                ],
              },
              {
                option_code: 'J',
                value: [],
                label:
                  'Who owns most of the frequently used equipment? (Wax extractor)',
                name: 'wax_extractor_ownership',
                required: true,
                type: 'select',
                options: [
                  {name: 'Self/family', value: 'Self/family', code: '1'},
                  {name: 'Community', value: 'Community', code: '2'},
                  {name: 'Hirer', value: 'Hirer', code: '3'},
                  {name: 'Government', value: 'Government', code: '4'},
                ],
              },
            ],
          },
        ],
      },
      {
        related_questions: [],
        type: 'multi_select',
        label:
          'What are the main types of Aquaculture farming tools, equipment, and machinery in use?',
        value: [],
        required: true,
        name: 'aqua_farming_tools',
        options: [
          {
            name: 'Boats',
            value: 'Boats',
            code: 'A',
            uuid: uuid.v4(),
            questions: [
              {
                option_code: 'A',

                label: 'How many Boats do you have?',
                name: 'boats_number',
                value: 0,keyboardType:"numeric",
                required: true,
                type: 'text',
                keyboardType: 'numeric',
              },
              {
                option_code: 'A',
                value: [],
                label: 'Are the Boats in working condition?',
                name: 'boats_condition',
                required: true,
                type: 'select',
                options: [
                  {name: 'Yes', value: 'Yes'},
                  {name: 'No', value: 'No'},
                ],
              },
              {
                option_code: 'A',
                value: [],
                label:
                  'Who owns most of the frequently used equipment? (Boats)',
                name: 'boats_ownership',
                required: true,
                type: 'select',
                options: [
                  {name: 'Self/family', value: 'Self/family', code: '1'},
                  {name: 'Community', value: 'Community', code: '2'},
                  {name: 'Hirer', value: 'Hirer', code: '3'},
                  {name: 'Government', value: 'Government', code: '4'},
                ],
              },
            ],
          },
          {
            name: 'Fishing nets / hooks',
            value: 'Fishing nets / hooks',
            code: 'B',
            uuid: uuid.v4(),
            questions: [
              {
                option_code: 'B',

                label: 'How many Fishing nets / hooks do you have?',
                name: 'fishing_nets_hooks_number',
                value: 0,keyboardType:"numeric",
                required: true,
                type: 'text',
                keyboardType: 'numeric',
              },
              {
                option_code: 'B',
                value: [],
                label: 'Are the Fishing nets / hooks in working condition?',
                name: 'fishing_nets_hooks_condition',
                required: true,
                type: 'select',
                options: [
                  {name: 'Yes', value: 'Yes'},
                  {name: 'No', value: 'No'},
                ],
              },
              {
                option_code: 'B',
                value: [],
                label:
                  'Who owns most of the frequently used equipment? (Fishing nets / hooks)',
                name: 'fishing_nets_hooks_ownership',
                required: true,
                type: 'select',
                options: [
                  {name: 'Self/family', value: 'Self/family', code: '1'},
                  {name: 'Community', value: 'Community', code: '2'},
                  {name: 'Hirer', value: 'Hirer', code: '3'},
                  {name: 'Government', value: 'Government', code: '4'},
                ],
              },
            ],
          },
          {
            name: 'Water aerators',
            value: 'Water aerators',
            code: 'C',
            uuid: uuid.v4(),
            questions: [
              {
                option_code: 'C',

                label: 'How many Water aerators do you have?',
                name: 'water_aerators_number',
                value: 0,keyboardType:"numeric",
                required: true,
                type: 'text',
                keyboardType: 'numeric',
              },
              {
                option_code: 'C',
                value: [],
                label: 'Are the Water aerators in working condition?',
                name: 'water_aerators_condition',
                required: true,
                type: 'select',
                options: [
                  {name: 'Yes', value: 'Yes'},
                  {name: 'No', value: 'No'},
                ],
              },
              {
                option_code: 'C',
                value: [],
                label:
                  'Who owns most of the frequently used equipment? (Water aerators)',
                name: 'water_aerators_ownership',
                required: true,
                type: 'select',
                options: [
                  {name: 'Self/family', value: 'Self/family', code: '1'},
                  {name: 'Community', value: 'Community', code: '2'},
                  {name: 'Hirer', value: 'Hirer', code: '3'},
                  {name: 'Government', value: 'Government', code: '4'},
                ],
              },
            ],
          },
          {
            name: 'Feed Pelletizers',
            value: 'Feed Pelletizers',
            code: 'D',
            uuid: uuid.v4(),
            questions: [
              {
                option_code: 'D',

                label: 'How many Feed Pelletizers do you have?',
                name: 'feed_pelletizers_number',
                value: 0,keyboardType:"numeric",
                required: true,
                type: 'text',
                keyboardType: 'numeric',
              },
              {
                option_code: 'D',
                value: [],
                label: 'Are the Feed Pelletizers in working condition?',
                name: 'feed_pelletizers_condition',
                required: true,
                type: 'select',
                options: [
                  {name: 'Yes', value: 'Yes'},
                  {name: 'No', value: 'No'},
                ],
              },
              {
                option_code: 'D',
                value: [],
                label:
                  'Who owns most of the frequently used equipment? (Feed Pelletizers)',
                name: 'feed_pelletizers_ownership',
                required: true,
                type: 'select',
                options: [
                  {name: 'Self/family', value: 'Self/family', code: '1'},
                  {name: 'Community', value: 'Community', code: '2'},
                  {name: 'Hirer', value: 'Hirer', code: '3'},
                  {name: 'Government', value: 'Government', code: '4'},
                ],
              },
            ],
          },
        ],
      },
      {
        related_questions: [],
        type: 'multi_select',
        label: 'Do you have any of the following farm structures?',
        value: [],
        required: true,
        name: 'aqua_farming_tools',
        options: [
          {
            name: 'Spray race',
            value: 'Spray race',
            code: 'A',
          },
          {
            name: 'Animal Dip',
            value: 'Animal Dip',
            code: 'B',
          },
          {
            name: 'Loading Ramp',
            value: 'Loading Ramp',
            code: 'C',
          },
          {
            name: 'Zero Grazing Unit',
            value: 'Zero Grazing Unit',
            code: 'D',
          },
          {
            name: 'Hay Store',
            value: 'Hay Store',
            code: 'E',
          },
          {
            name: 'Feed Store',
            value: 'Feed Store',
            code: 'F',
          },
          {
            name: 'Sick Bay',
            value: 'Sick Bay',
            code: 'G',
          },
          {
            name: 'Cattle Boma',
            value: 'Cattle Boma',
            code: 'H',
          },
          {
            name: 'Milking parlor',
            value: 'Milking parlor',
            code: 'I',
          },
          {
            name: 'Animal crush',
            value: 'Animal crush',
            code: 'J',
          },
          {
            name: 'Traditional Granary',
            value: 'Traditional Granary',
            code: 'K',
          },
          {
            name: 'Modern Granary',
            value: 'Modern Granary',
            code: 'L',
          },
          {
            name: 'General Store',
            value: 'General Store',
            code: 'M',
          },
          {
            name: 'Hay Bailers',
            value: 'Hay Bailers',
            code: 'N',
          },
          {
            name: 'Green house',
            value: 'Green house',
            code: 'O',
          },
          {
            name: 'Bee House',
            value: 'Bee House',
            code: 'P',
          },
          {
            name: 'Hatchery',
            value: 'Hatchery',
            code: 'Q',
          },
          {
            name: 'Apriary',
            value: 'Apriary',
            code: 'R',
          },
        ],
      },
    ],
  }