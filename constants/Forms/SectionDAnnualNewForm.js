export const SECTION_D_ANNUAL_CROPS_FORM = [
  
  // {
  //   type: 'polygon',
  //   parcel_name: '',
  //   name: 'polygon_annual_crop',
  //   replace_bracket_value_in: 'crop_name',
  //   label: 'Record the polygon of the [replace_value] farm if it is in the same farming zone',
  //   value: [],
  // },
  {
    type: 'radio',
    required: true,
    replace_bracket_value_in: 'crop_name',

    name: 'main_purpose_annual_crop',
    label:
      'What is the main purpose of [replace_value] grown in the last 12 months?',
    value: [],

    options: [
      {
        uuid: 'Use by household',
        value: 'Use by household',
      },
      {
        uuid: 'Sale in local markets',
        value: 'Sale in local markets',
      },
      {
        uuid: 'Sales in export market',
        value: 'Sales in export market',
      },
      {
        name: 'Seed production',
        value: 'Seed production',
      },
      {
        uuid: 'Feeding livestock',
        value: 'Feeding livestock',
      },
      {
        uuid: 'Both sale and use by household',
        value: 'Both sale and use by household',
      },
    ],
  },
  {
    type: 'radio',
    name: 'cropping_system_annual_crop',
    label: 'What is the main cropping system for [replace_value]?',
    value: [],
    required: true,
    replace_bracket_value_in: 'crop_name',

    options: [
      {
        uuid: 'Monocropping/purestand',
        value: 'Monocropping/purestand',
      },
      {
        uuid: 'Intercropping',
        value: 'Intercropping',
      },
      {
        uuid: 'Plantations',
        value: 'Plantations',
      },
      {
        uuid: 'Green house',
        value: 'Green house',
      },
      {
        uuid: 'Organic farming',
        value: 'Organic farming',
      },
      {
        uuid: 'Hydroponics',
        value: 'Hydroponics',
      },
      {
        uuid: 'Potable Bags/ Containers',
        value: 'Potable Bags/ Containers',
      },
      {
        uuid: 'Multi storey Gardens',
        value: 'Multi storey Gardens',
      },
      {
        uuid: 'Agroforestry',
        value: 'Agroforestry',
      },
    ],
  },
  {
    type: 'radio',
    name: 'production_system_annual_crop',
    required: true,
    replace_bracket_value_in: 'crop_name',
    label:
      'What is the main type of production system(farming method) used for [replace_value]?',
    value: [],

    options: [
      {
        uuid: 'Rainfed',
        value: 'Rainfed',
        uuid: 'Rainfed',
        parallel_uuid: ['River Flood recession', 'Irrigated'],
      },
      {
        uuid: 'Irrigated',
        value: 'Irrigated',
        uuid: 'Irrigated',
        parallel_uuid: ['River Flood recession', 'Rainfed'],
        questions: [

          
          {
            type: "radio",
            name: "main_water_source_annual_crop",
            label: "If irrigated, what is the main source of water?",
            value: null,
            options: [
              {
                value: "River",
                uuid: "River",
                parallel_uuid: [
                  "Water pan",
                  "Pond",
                  "Borehole",
                  "Spring",
                  "Water Resevoir",
                  "Shallow well",
                  "Lake",
                  "Other source of water",
                ],
              },
              {
                value: "Water pan",
                uuid: "Water pan",
                parallel_uuid: [
                  "River",
                  "Pond",
                  "Borehole",
                  "Spring",
                  "Water Resevoir",
                  "Shallow well",
                  "Lake",
                  "Other source of water",
                ],
              },
              {
                value: "Pond",
                uuid: "Pond",
                parallel_uuid: [
                  "River",
                  "Water pan",
                  "Borehole",
                  "Spring",
                  "Water Resevoir",
                  "Shallow well",
                  "Lake",
                  "Other source of water",
                ],
              },
              {
                value: "Borehole",
                uuid: "Borehole",
                parallel_uuid: [
                  "River",
                  "Water pan",
                  "Pond",
                  "Spring",
                  "Water Resevoir",
                  "Shallow well",
                  "Lake",
                  "Other source of water",
                ],
              },
              {
                value: "Spring",
                uuid: "Spring",
                parallel_uuid: [
                  "River",
                  "Water pan",
                  "Pond",
                  "Borehole",
                  "Water Resevoir",
                  "Shallow well",
                  "Lake",
                  "Other source of water",
                ],
              },
              {
                value: "Water Resevoir",
                uuid: "Water Resevoir",
                parallel_uuid: [
                  "River",
                  "Water pan",
                  "Pond",
                  "Borehole",
                  "Spring",
                  "Shallow well",
                  "Lake",
                  "Other source of water",
                ],
              },
              {
                value: "Shallow well",
                uuid: "Shallow well",
                parallel_uuid: [
                  "River",
                  "Water pan",
                  "Pond",
                  "Borehole",
                  "Spring",
                  "Water Resevoir",
                  "Lake",
                  "Other source of water",
                ],
              },
              {
                value: "Lake",
                uuid: "Lake",
                parallel_uuid: [
                  "River",
                  "Water pan",
                  "Pond",
                  "Borehole",
                  "Spring",
                  "Water Resevoir",
                  "Shallow well",
                  "Other source of water",
                ],
              },
              {
                value: "Other Specify",
                uuid: "Other source of water",
                parallel_uuid: [
                  "River",
                  "Water pan",
                  "Pond",
                  "Borehole",
                  "Spring",
                  "Water Resevoir",
                  "Shallow well",
                  "Lake",
                ],
                questions: [
                  {
                    label:
                      "What is the other source of water for irrigation for the annual crop?",
                    value: null,
                    type: "text",
                    name: "other_source_water_annual",
                  },
                ],
              },
            ],
          }
        ],
      },
      {
        uuid: 'River Flood recession',
        value: 'River Flood recession',
        uuid: 'River Flood recession',
        parallel_uuid: ['Irrigated', 'Rainfed'],
      },
    ],
  },
  {
    label: 'Do you use chemical interventions for [replace_value]?',
    replace_bracket_value_in: 'crop_name',
    type: 'radio',
    value: [],
    required: true,
    name: 'use_chemical_interventions_annual_crop',
    options: [
      {
        value: 'Yes',
        code: 1,
        uuid: 'yes_use_chemical_interventions_annual_crop',
        parallel_uuid: ['no_use_chemical_interventions_annual_crop'],
        questions: [
          {
            required: true,
            replace_bracket_value_in: 'crop_name',

            type: 'multi_select',
            name: 'chemical_interventions_annual_crop',

            label:
              'If you use chemical interventions, which ones below have you used for the [replace_value] the last 12 months?',
            value: [],
            options: [
              {
                uuid: 'Fungicides',
                value: 'Fungicides',
              },
              {
                uuid: 'Rodenticdes',
                value: 'Rodenticdes',
              },
              {
                uuid: 'Insecticides',
                value: 'Insecticides',
              },
              {
                uuid: 'Molluscicides',
                value: 'Molluscicides',
              },
              {
                uuid: 'Herbicides',
                value: 'Herbicides',
              },
            ],
          },
        ],
      },
      {
        value: 'No',
        code: 2,
        uuid: 'no_use_chemical_interventions_annual_crop',
        parallel_uuid: ['yes_use_chemical_interventions_annual_crop'],
      },
    ],
  },

  {
    label: 'Do you use fertilizer for [replace_value]?',
    replace_bracket_value_in: 'crop_name',
    type: 'radio',
    value: [],
    required: true,
    name: 'use_fertilizer_annual_crop',
    options: [
      {
        value: 'Yes',
        code: 1,
        uuid: 'yes_use_fertilizer',
        parallel_uuid: ['no_use_fertilizer'],
        questions: [
          {
            required: true,
            replace_bracket_value_in: 'crop_name',
            type: 'multi_select',
            name: 'fertilizer_used_annual_crop',
            label:
              'Which fertilizers are used for [replace_value]? (Seclect from code list upto 3 fertilizers per crop)',
            value: [],
            maximum_selection: 3,
            options: [
                {value: 'Ammonia Anhydrous', code: 'A'},
                {value: 'Ammonium Hydroxide', code: 'B'},
                {value: 'Calcium Nitrate', code: 'C'},
                {value: 'CAN', code: 'D'},
                {value: 'DAP', code: 'E'},
                {value: 'Double Super Phosphate', code: 'F'},
                {value: 'Magnesium Nitrate', code: 'G'},
                {value: 'MAP', code: 'H'},
                {value: 'MOP', code: 'I'},
                {value: 'NPK', code: 'J'},
                {value: 'Phosphate Rock', code: 'K'},
                {value: 'Potassium Nitrate', code: 'L'},
                {value: 'Potassium Sulphate', code: 'M'},
                {value: 'Sulphate of Ammonia', code: 'N'},
                {value: 'Superphosphate', code: 'O'},
                {value: 'TSP', code: 'P'},
                {value: 'Urea', code: 'Q'},
                {value: 'Organic Manure', code: 'R'},
                {value: 'Organic liquid fertilizer', code: 'S'},
                {value: 'Sewage Sludge', code: 'T'},
                {value: 'Organic Garbage Waste', code: 'U'},
                {value: 'Slaughterhouse Waste', code: 'V'},
                {value: 'Fresh Dung/Piggery Slurry', code: 'W'},
                {
                    value: 'Any Other', 
                    code: 'X', 
                    replace_bracket_value_in: 'crop_name', 
                    uuid: 'any_other_fertilizer_annual_crop',
                    questions: [
                        {
                            label: 'Which other fertilizer do you use for the annual crop?', 
                            type: 'text', 
                            value: '', 
                            name: 'any_other_fertilizer_annual_crop'
                        }
                    ]
                }
            ]
            
          },
          {
            required: true,
            replace_bracket_value_in: 'crop_name',

            type: 'multi_select',
            name: 'fertilizer_source_annual_crop',
            label: 'Source of fertilizer for [replace_value]?',
            value: [],
            maximum_selection: 3,
            options: [
              {
                name: 'Local Agro-dealer',
                value: 'Local Agro-dealer',
                code: '1',
              },
              {
                name: 'County Government',
                value: 'County Government',
                code: '2',
              },
              {
                name: 'National Government',
                value: 'National Government',
                code: '3',
              },
              {
                name: 'Other- Specify',
                value: 'Other- Specify',
                code: '4',
                uuid: 'other_source_fertilizer_annual_crop',
                replace_bracket_value_in: 'crop_name',
                questions: [
                  {
                    replace_bracket_value_in: 'crop_name',
                    label: 'What is the other source of fertilizer for [replace_value]?',
                    type: 'text',
                    value: '',
                    name: 'other_source_fertilizer_annual_crop',
                  },
                ],
              },
            ],
          },
        ],
      },
      {
        value: 'No',
        code: 2,
        uuid: 'no_use_fertilizer',
        parallel_uuid: ['yes_use_fertilizer'],
      },
    ],
  },

  {
    required: true,
    replace_bracket_value_in: 'crop_name',

    type: 'radio',
    name: 'seed_type_annual_crop',

    label:
      'What type of seeds/Cuttings did the household use for the [replace_value] over the last 12 months?',
    value: [],
    options: [
      {value: 'Certified seed', code: 1},
      {value: 'Improved seed', code: 2},
      {value: 'Local variety (uncertified seed)', code: 3},
    ],
  },
];
