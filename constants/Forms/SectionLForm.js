import uuid from 'react-native-uuid';

const SECTION_L_FORMS = [
  {
    content: [
      {
        type: 'select',
        name: 'services',
        label: 'Which of the following services do you require on your farm?',
        options: [
          {
            name: 'Crop spraying',
            value: 'Crop spraying',
            uuid: uuid.v4(),
          },
          {
            name: 'Transportation services',
            value: 'Transportation services',
            uuid: uuid.v4(),
          },
          {
            name: 'Tractor services',
            value: 'Tractor services',
            uuid: uuid.v4(),
          },
          {
            name: 'Insurance services',
            value: 'Insurance services',
            uuid: uuid.v4(),
          },
          {
            name: 'Farm planning and survey services',
            value: 'Farm planning and survey services',
            uuid: uuid.v4(),
          },
          {
            name: 'Consultant /advisory services',
            value: 'Consultant /advisory services',
            uuid: uuid.v4(),
          },
          {
            name: 'Repairs and maintenance on farm property',
            value: 'Repairs and maintenance on farm property',
            uuid: uuid.v4(),
          },
          {
            name: 'Security services (if applicable) to safeguard the farm and',
            value:
              'Security services (if applicable) to safeguard the farm and',
              uuid: uuid.v4(),
          },
          {
            name: 'Clearing of land',
            value: 'Clearing of land',
            uuid: uuid.v4(),
          },
          {
            name: 'Ploughing',
            value: 'Ploughing',
            uuid: uuid.v4(),
          },
          {
            name: 'Harrowing',
            value: 'Harrowing',
            uuid: uuid.v4(),
          },
          {
            name: 'Nursery establishment',
            value: 'Nursery establishment',
            uuid: uuid.v4(),
          },
          {
            name: 'Seeding/planting',
            value: 'Seeding/planting',
            uuid: uuid.v4(),
          },
          {
            name: 'Transplanting',
            value: 'Transplanting',
            uuid: uuid.v4(),
          },
          {
            name: 'Gapping',
            value: 'Gapping',
            uuid: uuid.v4(),
          },
          {
            name: 'Thinning',
            value: 'Thinning',
            uuid: uuid.v4(),
          },
          {
            name: 'Field guarding',
            value: 'Field guarding',
            uuid: uuid.v4(),
          },
          {
            name: 'Weeding',
            value: 'Weeding',
            uuid: uuid.v4(),
          },
          {
            name: 'Pruning',
            value: 'Pruning',
            uuid: uuid.v4(),
          },
          {
            name: 'Fertilizer application',
            value: 'Fertilizer application',
            uuid: uuid.v4(),
          },
          {
            name: 'Herbicide application',
            value: 'Herbicide application',
            uuid: uuid.v4(),
          },
          {
            name: 'Harvesting',
            value: 'Harvesting',
            uuid: uuid.v4(),
          },
          {
            name: 'Threshing',
            value: 'Threshing',
            uuid: uuid.v4(),
          },
          {
            name: 'Drying',
            value: 'Drying',
            uuid: uuid.v4(),
          },
          {
            name: 'Sorting/grading',
            value: 'Sorting/grading',
            uuid: uuid.v4(),
          },
          {
            name: 'Packing/bagging',
            value: 'Packing/bagging',
            uuid: uuid.v4(),
          },
          {
            name: 'Burning',
            value: 'Burning',
            uuid: uuid.v4(),
          },
          {
            name: 'Harrowing',
            value: 'Harrowing',
            uuid: uuid.v4(),
          },
          {
            name: 'Gapping',
            value: 'Gapping',
            uuid: uuid.v4(),
          },
          {
            name: 'Loading/ Offloading',
            value: 'Loading/ Offloading',
            uuid: uuid.v4(),
          },
          {
            name: 'Bird scaring',
            value: 'Bird scaring',
            uuid: uuid.v4(),
          },
          {
            name: 'Breeding & Vaccination',
            value: 'Breeding & Vaccination',
            uuid: uuid.v4(),
          },
          
        ],
      },

      {
        type: 'multi_select',
        required: true,
        name: 'month',
        label:
          'Which month(s) of the year do you require the selected service?',
        options: [
          {
            name: 'January',
            value: 'January',
          },
          {
            name: 'February',
            value: 'February',
          },
          {
            name: 'March',
            value: 'March',
          },
          {
            name: 'April',
            value: 'April',
          },
          {
            name: 'May',
            value: 'May',
          },
          {
            name: 'June',
            value: 'June',
          },
          {
            name: 'July',
            value: 'July',
          },
          {
            name: 'August',
            value: 'August',
          },
          {
            name: 'September',
            value: 'September',
          },
          {
            name: 'October',
            value: 'October',
          },
          {
            name: 'November',
            value: 'November',
          },
          {
            name: 'December',
            value: 'December',
          },
        ],
        selected:[]
      },
    ],
  },
];

export {SECTION_L_FORMS};
