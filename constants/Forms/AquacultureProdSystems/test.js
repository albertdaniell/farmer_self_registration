Dams: {
    single_name: 'Dan',
    content: [
      {
        label: 'What is the Status of the Dam?',
        name: 'status_of_Dam',
        type: 'radio',
        options: [
          {
            value: 'Active',
            uuid: 'Active',
            parallel_uuid: ['Inactive'],
            questions: [
              {
                option_code: 1,
                type: 'radio',
                name: 'surface_area_of_active_units_Dam',
                value: [],
                label: 'What is the surface area of your active system of Dam',
                options: [
                  {
                    uuid: 'surface_area_of_active_units_Dam_regular',
                    parallel_uuid: [
                      'surface_area_of_active_units_Dam_circular',
                    ],
                    code: 1,
                    name: 'Regular Area',
                    value: 'Regular Area',
                    questions: [
                      {
                        option_code: 1,
                        type: 'text',
                        name: 'regular_surface_area_of_active_units_length_Dam',
                        value: '',
                        label: 'What is the Length of the active Dam?',
                        options: [],
                        keyboardType: 'numeric',
                      },
                      {
                        option_code: 1,
                        type: 'text',
                        name: 'regular_surface_area_of_active_units_width_Dam',
                        value: '',
                        keyboardType: 'numeric',
                        label: 'What is the Width of the active Dam?',
                        options: [],
                        keyboardType: 'numeric',
                      },
                    ],
                  },
                  {
                    uuid: 'surface_area_of_active_units_Dam_circular',
                    parallel_uuid: [
                      'surface_area_of_active_units_Dam_regular',
                    ],
                    code: 2,
                    name: 'Circular Area',
                    value: 'Circular Area',
                    questions: [
                      {
                        type: 'text',
                        name: 'circular_surface_area_of_active_units_diameter',
                        value: '',
                        label: 'What is the Diameter of the active Dam?',
                        options: [],
                        keyboardType: 'numeric',
                      },
                    ],
                  },
                ],
              },
            ],
          },
          {
            value: 'Inactive',
            uuid: 'Inactive',
            parallel_uuid: ['Active'],
            questions: [
              {
                option_code: 1,
                type: 'radio',
                name: 'surface_area_of_inactive_units_Dam',
                value: [],
                label:
                  'What is the surface area of your inactive system of Dam?',
                options: [
                  {
                    uuid: 'surface_area_of_inactive_units_Dam_regular',
                    parallel_uuid: [
                      'surface_area_of_inactive_units_Dam_circular',
                    ],
                    code: 1,
                    name: 'Regular Area',
                    value: 'Regular Area',
                    questions: [
                      {
                        option_code: 1,
                        type: 'text',
                        name: 'regular_surface_area_of_inactive_units_length_Dam',
                        value: '',
                        label: 'What is the Length of the inactive Dam?',
                        options: [],
                        keyboardType: 'numeric',
                      },
                      {
                        option_code: 1,
                        type: 'text',
                        name: 'regular_surface_area_of_inactive_units_width_Dam',
                        value: '',
                        label: 'What is the Width of the inactive Dam?',
                        options: [],
                        keyboardType: 'numeric',
                      },
                    ],
                  },
                  {
                    uuid: 'surface_area_of_inactive_units_Dam_circular',
                    parallel_uuid: [
                      'surface_area_of_inactive_units_Dam_regular',
                    ],
                    code: 2,
                    name: 'Circular Area',
                    value: 'Circular Area',
                    questions: [
                      {
                        type: 'text',
                        name: 'circular_surface_area_of_inactive_units_diameter',
                        value: '',
                        label: 'What is the Diameter  of the inactive Dam?',
                        options: [],
                        keyboardType: 'numeric',
                      },
                    ],
                  },
                ],
              },
            ],
          },
        ],
      },
    ],
  },