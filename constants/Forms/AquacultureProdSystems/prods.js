[
    {
      uuid: uuid.v4(),
      code: 1,
      name: 'Ponds',
      value: 'Ponds',
      questions: [
        {
          required: true,
          option_code: 1,
          type: 'text',
          name: 'number_of_active_units_pond',
          value: 0,
          keyboardType: 'numeric',
          label: 'What is the No. of Active units for ponds?',
          options: [],
          related_questions: [],
        },
        
        {
          required: true,
          option_code: 1,
          type: 'text',
          name: 'number_of_inactive_units_pond',
          value: 0,
          keyboardType: 'numeric',

          label: 'What is the No. of Inactive units for ponds?',
          options: [],
          related_questions: [],
        },
        {
          option_code: 1,
          type: 'radio',
          name: 'surface_area_of_inactive_units_pond',
          value: [],
          label: 'What is the surface area of your inactive system of pond',
          options: [
            {
              uuid: 'surface_area_of_inactive_units_pond_regular',
              parallel_uuid: ['surface_area_of_inactive_units_pond_circular'],
              code: 1,
              name: 'Regular Area',
              value: 'Regular Area',
              questions: [
                {
                  option_code: 1,
                  type: 'text',
                  name: 'regular_surface_area_of_inactive_units_length_pond',
                  value: {
                    Length: 0,
                    Width: 0,
                  },
                  label:
                    'What is the Length of the inactive unit for the pond?',
                  options: [],
                  related_questions: [],
                },
                {
                  option_code: 1,
                  type: 'text',
                  name: 'regular_surface_area_of_inactive_units_width_pond',
                  value: {
                    Length: 0,
                    Width: 0,
                  },
                  label:
                    'What is the Width of the inactive unit for the pond?',
                  options: [],
                  related_questions: [],
                },
              ],
            },
            {
              uuid: 'surface_area_of_inactive_units_pond_circular',
              parallel_uuid: ['surface_area_of_inactive_units_pond_regular'],
              code: 2,
              name: 'Circular Area',
              value: 'Circular Area',
              questions: [
                {
                  type: 'text',
                  name: 'circular_surface_area_of_inactive_units_diameter',
                  value: '',
                  label:
                    'What is the Diameter of the inactive unit for the pond?',
                  options: [],
                  related_questions: [],
                },
              ],
            },
          ],
          related_questions: [],
        },
        {
          required: true,
          option_code: 1,
          type: 'multi_select',
          name: 'main_inputs',
          value: [],
          label: 'What are your main inputs in pond production system?',
          options: [
            {
              uuid: uuid.v4(),

              code: 1,
              name: 'Fingerlings',
              value: 'Fingerlings',
              questions: [],
            },
            {
              uuid: uuid.v4(),

              code: 2,
              name: 'Local feeds',
              value: 'Local feeds',
              questions: [],
            },
            {
              uuid: uuid.v4(),

              code: 3,
              name: 'Manufactured feeds',
              value: 'Manufactured feeds',
              questions: [],
            },
            {
              uuid: uuid.v4(),

              code: 4,
              name: 'Fertilizers',
              value: 'Fertilizers',
              questions: [],
            },
            {
              uuid: uuid.v4(),

              code: 5,
              name: 'Manure',
              value: 'Manure',
              questions: [],
            },
            {
              uuid: uuid.v4(),

              code: 6,
              name: 'Nets',
              value: 'Nets',
              questions: [],
            },
            {
              uuid: uuid.v4(),

              code: 7,
              name: 'Medicine/ Vaccine',
              value: 'Medicine/ Vaccine',
              questions: [],
            },
            {
              uuid: uuid.v4(),

              code: 8,
              name: 'Hormones',
              value: 'Hormones',
              questions: [],
            },
            {
              uuid: uuid.v4(),

              code: 9,
              name: 'Packaging',
              value: 'Packaging',
              questions: [],
            },
          ],
        },
        {
          required: true,
          option_code: 1,
          type: 'radio',
          name: 'production_level',
          value: [],
          label: 'Which is your production level in pond production system?',
          options: [
            {
              uuid: uuid.v4(),
              code: 1,
              name: 'Extensive',
              value: 'Extensive',
              questions: [],
            },
            {
              uuid: uuid.v4(),
              code: 2,
              name: 'Semi Intesnive',
              value: 'Semi Intensive',
              questions: [],
            },
            {
              uuid: uuid.v4(),
              code: 3,
              name: 'Intensive',
              value: 'Intensive',
              questions: [],
            },
          ],
          related_questions: [],
        },
        {
          required: true,
          option_code: 111,
          type: 'multi_select',
          name: 'aquaculture_system_management',
          value: [],
          required: true,
          label:
            'What Aquaculture system management does your household undertake in pond production system?',
          options: [
            {
              uuid: uuid.v4(),

              code: 1,
              name: 'Liming',
              value: 'Liming',
              questions: [],
            },
            {
              uuid: uuid.v4(),

              code: 2,
              name: 'Drying',
              value: 'Drying',
              questions: [],
            },
            {
              uuid: uuid.v4(),

              code: 3,
              name: 'Water Quality Testing',
              value: 'Water Quality Testing',
              questions: [],
            },
            {
              uuid: uuid.v4(),

              code: 4,
              name: 'Aeration',
              value: 'Aeration',
              questions: [],
            },
            {
              uuid: uuid.v4(),

              code: 5,
              name: 'Fertilization',
              value: 'Fertilization',
              questions: [],
            },
          ],
          related_questions: [],
        },
      ],
    },
    {
      uuid: uuid.v4(),
      code: 2,
      name: 'Cages',
      value: 'Cages',
      questions: [
        {
          required: true,
          option_code: 2,
          type: 'select',
          name: 'county',
          value: [],
          label: 'If undertaking Cage culture, in which county?',
          options: [
            {county_id: 30, name: 'BARINGO', value: 'BARINGO'},
            {county_id: 36, name: 'BOMET', value: 'BOMET'},
            {county_id: 39, name: 'BUNGOMA', value: 'BUNGOMA'},
            {county_id: 40, name: 'BUSIA', value: 'BUSIA'},
            {
              county_id: 28,
              name: 'ELGEYO MARAKWET',
              value: 'ELGEYO MARAKWET',
            },
            {county_id: 14, name: 'EMBU', value: 'EMBU'},
            {county_id: 7, name: 'GARISSA', value: 'GARISSA'},
            {county_id: 43, name: 'HOMABAY', value: 'HOMABAY'},
            {county_id: 11, name: 'ISIOLO', value: 'ISIOLO'},
            {county_id: 34, name: 'KAJIADO', value: 'KAJIADO'},
            {county_id: 37, name: 'KAKAMEGA', value: 'KAKAMEGA'},
            {county_id: 35, name: 'KERICHO', value: 'KERICHO'},
            {county_id: 22, name: 'KIAMBU', value: 'KIAMBU'},
            {county_id: 3, name: 'KILIFI', value: 'KILIFI'},
            {county_id: 20, name: 'KIRINYAGA', value: 'KIRINYAGA'},
            {county_id: 45, name: 'KISII', value: 'KISII'},
            {county_id: 42, name: 'KISUMU', value: 'KISUMU'},
            {county_id: 15, name: 'KITUI', value: 'KITUI'},
            {county_id: 2, name: 'KWALE', value: 'KWALE'},
            {county_id: 31, name: 'LAIKIPIA', value: 'LAIKIPIA'},
            {county_id: 5, name: 'LAMU', value: 'LAMU'},
            {county_id: 16, name: 'MACHAKOS', value: 'MACHAKOS'},
            {county_id: 17, name: 'MAKUENI', value: 'MAKUENI'},
            {county_id: 9, name: 'MANDERA', value: 'MANDERA'},
            {county_id: 10, name: 'MARSABIT', value: 'MARSABIT'},
            {county_id: 12, name: 'MERU', value: 'MERU'},
            {county_id: 44, name: 'MIGORI', value: 'MIGORI'},
            {county_id: 1, name: 'MOMBASA', value: 'MOMBASA'},
            {county_id: 21, name: 'MURANGA', value: 'MURANGA'},
            {county_id: 47, name: 'NAIROBI', value: 'NAIROBI'},
            {county_id: 32, name: 'NAKURU', value: 'NAKURU'},
            {county_id: 29, name: 'NANDI', value: 'NANDI'},
            {county_id: 33, name: 'NAROK', value: 'NAROK'},
            {county_id: 46, name: 'NYAMIRA', value: 'NYAMIRA'},
            {county_id: 18, name: 'NYANDARUA', value: 'NYANDARUA'},
            {county_id: 19, name: 'NYERI', value: 'NYERI'},
            {county_id: 25, name: 'SAMBURU', value: 'SAMBURU'},
            {county_id: 41, name: 'SIAYA', value: 'SIAYA'},
            {county_id: 6, name: 'TAITA TAVETA', value: 'TAITA TAVETA'},
            {county_id: 4, name: 'TANA RIVER', value: 'TANA RIVER'},
            {county_id: 13, name: 'THARAKA-NITHI', value: 'THARAKA-NITHI'},
            {county_id: 26, name: 'TRANSZOIA', value: 'TRANSZOIA'},
            {county_id: 23, name: 'TURKANA', value: 'TURKANA'},
            {county_id: 27, name: 'UASIN GISHU', value: 'UASIN GISHU'},
            {county_id: 38, name: 'VIHIGA', value: 'VIHIGA'},
            {county_id: 8, name: 'WAJIR', value: 'WAJIR'},
            {county_id: 24, name: 'WEST POKOT', value: 'WEST POKOT'},
          ],
          related_questions: [],
        },
        {
          uuid: uuid.v4(),
          option_code: 2,
          type: 'text',
          name: 'number_of_active_units',
          value: 0,
          keyboardType: 'numeric',
          label: 'What is the Volume M3  of Active units for the cages?',
          options: [],
          questions: [
            {
              required: true,
              type: 'radio',
              name: 'surface_area_of_active_units',
              value: [],
              label:
                'What is the surface area of your active system of production?(Length *width, or  Circular area) ',
              options: [
                {
                  code: 1,
                  name: 'Regular Area',
                  value: 'Regular Area',
                  questions: [
                    {
                      required: true,
                      type: 'text',
                      name: 'regular_surface_area_of_active_units_length',
                      value: '',
                      label: 'What is the Length?',
                      options: [],
                      related_questions: [],
                    },
                    {
                      required: true,

                      type: 'text',
                      name: 'regular_surface_area_of_active_units_length',
                      value: '',
                      label: 'What is the Width?',
                      options: [],
                      related_questions: [],
                    },
                  ],
                },
                {
                  code: 2,
                  name: 'Circular Area',
                  value: 'Circular Area',
                  questions: [
                    {
                      required: true,

                      type: 'text',
                      name: 'circular_surface_area_of_active_units_diameter',
                      value: '',
                      label: 'What is the Diameter?',
                      options: [],
                      related_questions: [],
                    },
                  ],
                },
              ],
              related_questions: [],
            },
            {
              type: 'multi_select',
              name: 'volume_of_active_units',
              value: [],
              label:
                ' What is the Volume M3 of your active system of Production? (Cages, Tanks and Aquaponics)',
              options: [
                {
                  uuid: uuid.v4(),

                  code: 1,
                  name: 'Cubical',
                  value: 'Cubical',
                  questions: [
                    {
                      required: true,
                      type: 'text',
                      name: 'cubical_volume_of_active_units_length',
                      value: '',
                      label: ' What is the Length of the Cage?',
                      options: [],
                      related_questions: [],
                    },
                    {
                      required: true,

                      type: 'text',
                      name: 'cubical_volume_of_active_units_width',
                      value: 0,
                      keyboardType: 'numeric',
                      label: ' What is the Width  of the Cage?',
                      options: [],
                      related_questions: [],
                    },
                    {
                      type: 'text',
                      required: true,
                      name: 'cubical_volume_of_active_units_height',
                      value: 0,
                      keyboardType: 'numeric',
                      label: ' What is the Height of the Cage?',
                      options: [],
                      related_questions: [],
                    },
                  ],
                },
                {
                  code: 2,
                  name: 'Circular',
                  value: 'Circular',
                  questions: [
                    {
                      required: true,

                      type: 'circular_volume',
                      name: 'circular_volume_of_active_units',
                      value: {
                        Diameter: 0,
                        Height: 0,
                      },
                      label:
                        ' What is the Diameter, Width and Height of the Cage?',
                      options: [],
                      related_questions: [],
                    },
                  ],
                },
              ],
              related_questions: [],
            },
          ],
        },
        {
          option_code: 2,
          type: 'radio',
          name: 'surface_area_of_active_units_cage',
          value: [],
          label: 'What is the surface area of your active system of cage',
          options: [
            {
              uuid: 'surface_area_of_active_units_cage_cubical',
              parallel_uuid: ['surface_area_of_active_units_cage_circular'],
              code: 1,
              name: 'Cubical',
              value: 'Cubical',
              questions: [
                {
                  option_code: 1,
                  type: 'text',
                  name: 'regular_surface_area_of_active_units_length_cage',
                  value: 0,
                  keyboardType: 'numeric',
                  required: true,
                  label: 'What is the Length of the cage?',
                  options: [],
                  related_questions: [],
                },
                {
                  option_code: 1,
                  type: 'text',
                  name: 'regular_surface_area_of_active_units_width_cage',
                  value: 0,
                  keyboardType: 'numeric',
                  required: true,

                  label: 'What is the Width of the cage?',
                  options: [],
                  related_questions: [],
                },
                {
                  option_code: 1,
                  type: 'text',
                  name: 'regular_surface_area_of_active_units_height_cage',
                  value: 0,
                  keyboardType: 'numeric',
                  required: true,
                  label: 'What is the Height of the cage?',
                  options: [],
                  related_questions: [],
                },
              ],
            },
            {
              uuid: 'surface_area_of_active_units_cage_circular',
              parallel_uuid: ['surface_area_of_active_units_cage_cubical'],
              code: 2,
              name: 'Circular Area',
              value: 'Circular Area',
              questions: [
                {
                  required: true,
                  type: 'text',
                  name: 'circular_surface_area_of_active_units_diameter_cage',
                  value: 0,
                  keyboardType: 'numeric',
                  label: 'What is the Diameter of the cage?',
                  options: [],
                  related_questions: [],
                },
              ],
            },
          ],
          related_questions: [],
        },
        {
          required: true,
          option_code: 1,
          type: 'text',
          name: 'number_of_inactive_units_cage',
          value: 0,
          keyboardType: 'numeric',
          required: true,

          label: 'What is the Volume M3 of Inactive units for your cage',
        },
        {
          option_code: 2,
          type: 'radio',
          name: 'surface_area_of_inactive_units_cage',
          value: [],
          label: 'What is the surface area of your inactive system of cage',
          options: [
            {
              uuid: 'surface_area_of_inactive_units_cage_cubical',
              parallel_uuid: ['surface_area_of_inactive_units_cage_circular'],
              code: 1,
              name: 'Cubical',
              value: 'Cubical',
              questions: [
                {
                  option_code: 1,
                  type: 'text',
                  name: 'regular_surface_area_of_inactive_units_length_cage',
                  value: 0,
                  keyboardType: 'numeric',
                  required: true,
                  label:
                    'What is the Length of the inacitve unit for the cage?',
                  options: [],
                  related_questions: [],
                },
                {
                  option_code: 1,
                  type: 'text',
                  name: 'regular_surface_area_of_inactive_units_width_cage',
                  value: 0,
                  keyboardType: 'numeric',
                  required: true,

                  label:
                    'What is the Width of the inacitve unit for the cage?',
                  options: [],
                  related_questions: [],
                },
                {
                  option_code: 1,
                  type: 'text',
                  name: 'regular_surface_area_of_inactive_units_height_cage',
                  value: 0,
                  keyboardType: 'numeric',
                  required: true,
                  label:
                    'What is the Height of the inacitve unit for the cage?',
                  options: [],
                  related_questions: [],
                },
              ],
            },
            {
              uuid: 'surface_area_of_inactive_units_cage_circular',
              parallel_uuid: ['surface_area_of_inactive_units_cage_cubical'],
              code: 2,
              name: 'Circular Area',
              value: 'Circular Area',
              questions: [
                {
                  required: true,
                  type: 'text',
                  name: 'circular_surface_area_of_inactive_units_diameter_cage',
                  value: 0,
                  keyboardType: 'numeric',
                  label:
                    'What is the Diameter of the inacitve unit for the cage?',
                  options: [],
                  related_questions: [],
                },
              ],
            },
          ],
          related_questions: [],
        },
        {
          uuid: uuid.v4(),
          option_code: 2,
          type: 'multi_select',
          name: 'main_inputs',
          value: [],
          label: 'What are your main inputs in cage production system?',
          options: [
            {
              uuid: uuid.v4(),

              code: 1,
              name: 'Fingerlings',
              value: 'Fingerlings',
              questions: [],
            },
            {
              uuid: uuid.v4(),

              code: 2,
              name: 'Local feeds',
              value: 'Local feeds',
              questions: [],
            },
            {
              uuid: uuid.v4(),

              code: 3,
              name: 'Manufactured feeds',
              value: 'Manufactured feeds',
              questions: [],
            },
            {
              uuid: uuid.v4(),

              code: 6,
              name: 'Nets',
              value: 'Nets',
              questions: [],
            },
            {
              uuid: uuid.v4(),

              code: 7,
              name: 'Medicine/ Vaccine',
              value: 'Medicine/ Vaccine',
              questions: [],
            },
            {
              uuid: uuid.v4(),

              code: 8,
              name: 'Hormones',
              value: 'Hormones',
              questions: [],
            },
            {
              uuid: uuid.v4(),

              code: 9,
              name: 'Packaging',
              value: 'Packaging',
              questions: [],
            },
          ],
        },
        {
          uuid: uuid.v4(),

          option_code: 2,
          type: 'select',
          name: 'production_level',
          value: '',
          label: 'Which is your production level in cage production system?',
          options: [
            {
              uuid: uuid.v4(),

              code: 1,
              name: 'Extensive',
              value: 'Extensive',
              questions: [],
            },
            {
              uuid: uuid.v4(),

              code: 2,
              name: 'Semi Intesnive',
              value: 'Semi Intensive',
              questions: [],
            },
            {
              uuid: uuid.v4(),

              code: 3,
              name: 'Intensive',
              value: 'Intensive',
              questions: [],
            },
          ],
          related_questions: [],
        },
        {
          uuid: uuid.v4(),

          option_code: 2,
          type: 'select',
          name: 'aquaculture_system_management',
          value: '',
          label:
            'What Aquaculture system management does your household undertake in cage production system?',
          options: [
            {
              uuid: uuid.v4(),

              code: 3,
              name: 'Water Quality Testing',
              value: 'Water Quality Testing',
              questions: [],
            },
            {
              uuid: uuid.v4(),

              code: 4,
              name: 'Aeration',
              value: 'Aeration',
              questions: [],
            },
          ],
          related_questions: [],
        },
      ],
      related_questions: [],
    },
    {
      uuid: uuid.v4(),

      code: 3,
      name: 'Tanks',
      value: 'Tanks',
      questions: [
        {
          required: true,
          option_code: 3,
          type: 'text',
          name: 'number_of_active_units_tank',
          value: 0,
          keyboardType: 'numeric',

          label: 'What is the Volume M3 of Active units for the tanks?',
          options: [],
          questions: [
            {
              type: 'select',
              name: 'surface_area_of_active_units',
              value: '',
              label:
                'What is the surface area of your active system of production?(Length *width, or  Circular area) ',
              options: [
                {
                  uuid: uuid.v4(),

                  code: 1,
                  name: 'Regular Area',
                  value: 'Regular Area',
                  questions: [
                    {
                      type: 'text',
                      name: 'regular_surface_area_of_active_units_length',
                      value: {
                        Length: 0,
                        Width: 0,
                      },
                      label: 'What is the Length and Width?',
                      options: [],
                      related_questions: [],
                    },
                  ],
                },
                {
                  code: 2,
                  name: 'Circular Area',
                  value: 'Circular Area',
                  questions: [
                    {
                      type: 'text',
                      name: 'circular_surface_area_of_active_units_diameter',
                      value: '',
                      label: 'What is the Diameter?',
                      options: [],
                      related_questions: [],
                    },
                  ],
                },
              ],
              related_questions: [],
            },
            {
              type: 'multi_select',
              name: 'volume_of_active_units',
              value: [],
              label:
                ' What is the Volume M3 of your active system of Production? (Cages, Tanks and Aquaponics)',
              options: [
                {
                  uuid: uuid.v4(),

                  code: 1,
                  name: 'Cubical',
                  value: 'Cubical',
                  questions: [
                    {
                      type: 'cubical_volume',
                      name: 'cubical_volume_of_active_units',
                      value: {
                        Length: 0,
                        Width: 0,
                        Height: 0,
                      },
                      label:
                        ' What is the Length, Width and Height of the Cage?',
                      options: [],
                      related_questions: [],
                    },
                  ],
                },
                {
                  code: 2,
                  name: 'Circular',
                  value: 'Circular',
                  questions: [
                    {
                      type: 'circular_volume',
                      name: 'circular_volume_of_active_units',
                      value: {
                        Diameter: 0,
                        Height: 0,
                      },
                      label:
                        ' What is the Diameter, Width and Height of the Cage?',
                      options: [],
                      related_questions: [],
                    },
                  ],
                },
              ],
              related_questions: [],
            },
          ],
        },
        {
          required: true,
          option_code: 2,
          type: 'radio',
          name: 'surface_area_of_active_units_tank',
          value: [],
          label: 'What is the surface area of your active system of tank',
          options: [
            {
              uuid: 'surface_area_of_active_units_tank_cubical',
              parallel_uuid: ['surface_area_of_active_units_tank_circular'],
              code: 1,
              name: 'Cubical',
              value: 'Cubical',
              questions: [
                {
                  option_code: 1,
                  type: 'text',
                  name: 'regular_surface_area_of_active_units_length_tank',
                  value: 0,
                  keyboardType: 'numeric',
                  required: true,
                  label:
                    'What is the Length of the inacitve unit for the tank?',
                  options: [],
                  related_questions: [],
                },
                {
                  option_code: 1,
                  type: 'text',
                  name: 'regular_surface_area_of_active_units_width_tank',
                  value: 0,
                  keyboardType: 'numeric',
                  required: true,
                  label:
                    'What is the Width of the inacitve unit for the tank?',
                  options: [],
                  related_questions: [],
                },
                {
                  option_code: 1,
                  type: 'text',
                  name: 'regular_surface_area_of_active_units_height_tank',
                  value: 0,
                  keyboardType: 'numeric',
                  required: true,
                  label:
                    'What is the Height of the inacitve unit for the tank?',
                  options: [],
                  related_questions: [],
                },
              ],
            },
            {
              uuid: 'surface_area_of_active_units_tank_circular',
              parallel_uuid: ['surface_area_of_active_units_tank_cubical'],
              code: 2,
              name: 'Circular Area',
              value: 'Circular Area',
              questions: [
                {
                  required: true,
                  type: 'text',
                  name: 'circular_surface_area_of_active_units_diameter_tank',
                  value: 0,
                  keyboardType: 'numeric',
                  label:
                    'What is the Diameter of the inacitve unit for the tank?',
                  options: [],
                  related_questions: [],
                },
              ],
            },
          ],
          related_questions: [],
        },

        {
          required: true,
          option_code: 3,
          type: 'text',
          name: 'number_of_inactive_units_tank',
          value: 0,
          keyboardType: 'numeric',

          label: 'What is the Volume M3  of Inactive units for the tanks?',
          options: [],
        },
        {
          option_code: 2,
          type: 'radio',
          name: 'surface_area_of_inactive_units_tank',
          value: [],
          label: 'What is the Volume M3 of your inactive system of tank',
          options: [
            {
              uuid: 'surface_area_of_inactive_units_tank_cubical',
              parallel_uuid: ['surface_area_of_inactive_units_tank_circular'],
              code: 1,
              name: 'Cubical',
              value: 'Cubical',
              questions: [
                {
                  option_code: 1,
                  type: 'text',
                  name: 'regular_surface_area_of_inactive_units_length_tank',
                  value: 0,
                  keyboardType: 'numeric',
                  required: true,
                  label:
                    'What is the Length of the inacitve unit for the tank?',
                  options: [],
                  related_questions: [],
                },
                {
                  option_code: 1,
                  type: 'text',
                  name: 'regular_surface_area_of_inactive_units_width_tank',
                  value: 0,
                  keyboardType: 'numeric',
                  required: true,

                  label:
                    'What is the Width of the inacitve unit for the tank?',
                  options: [],
                  related_questions: [],
                },
                {
                  option_code: 1,
                  type: 'text',
                  name: 'regular_surface_area_of_inactive_units_height_tank',
                  value: 0,
                  keyboardType: 'numeric',
                  required: true,
                  label:
                    'What is the Height of the inacitve unit for the tank?',
                  options: [],
                  related_questions: [],
                },
              ],
            },
            {
              uuid: 'surface_area_of_inactive_units_tank_circular',
              parallel_uuid: ['surface_area_of_inactive_units_tank_cubical'],
              code: 2,
              name: 'Circular Area',
              value: 'Circular Area',
              questions: [
                {
                  required: true,
                  type: 'text',
                  name: 'circular_surface_area_of_inactive_units_diameter_tank',
                  value: 0,
                  keyboardType: 'numeric',
                  label:
                    'What is the Diameter of the inacitve unit for the tank?',
                  options: [],
                  related_questions: [],
                },
              ],
            },
          ],
          related_questions: [],
        },

        {
          option_code: 3,
          type: 'text2',
          name: 'number_of_inactive_units',
          value: 0,
          keyboardType: 'numeric',

          label:
            'What is the No. of inactive units for each selected system of production?',
          options: [],
          questions: [
            {
              type: 'select',
              name: 'surface_area_of_inactive_units',
              value: '',
              label:
                'What is the surface area of your inactive system of production?(Length *width, or  Circular area) ',
              options: [
                {
                  uuid: uuid.v4(),

                  code: 1,
                  name: 'Regular Area',
                  value: 'Regular Area',
                  questions: [
                    {
                      type: 'text',
                      name: 'regular_surface_area_of_inactive_units_length',
                      value: {
                        Length: 0,
                        Width: 0,
                      },
                      label: 'What is the Length and Width?',
                      options: [],
                      related_questions: [],
                    },
                  ],
                },
                {
                  code: 2,
                  name: 'Circular Area',
                  value: 'Circular Area',
                  questions: [
                    {
                      type: 'text',
                      name: 'circular_surface_area_of_inactive_units_diameter',
                      value: '',
                      label: 'What is the Diameter?',
                      options: [],
                      related_questions: [],
                    },
                  ],
                },
              ],
              related_questions: [],
            },
            {
              type: 'multi_select',
              name: 'volume_of_inactive_units',
              value: [],
              label:
                ' What is the Volume M3 of your active system of Production? (Cages, Tanks and Aquaponics)',
              options: [
                {
                  uuid: uuid.v4(),

                  code: 1,
                  name: 'Cubical',
                  value: 'Cubical',
                  questions: [
                    {
                      type: 'cubical_volume',
                      name: 'cubical_volume_of_active_units',
                      value: {
                        Length: 0,
                        Width: 0,
                        Height: 0,
                      },
                      label:
                        ' What is the Length, Width and Height of the Cage?',
                      options: [],
                      related_questions: [],
                    },
                  ],
                },
                {
                  code: 2,
                  name: 'Circular',
                  value: 'Circular',
                  questions: [
                    {
                      type: 'circular_volume',
                      name: 'circular_volume_of_active_units',
                      value: {
                        Diameter: 0,
                        Height: 0,
                      },
                      label:
                        ' What is the Diameter, Width and Height of the Cage?',
                      options: [],
                      related_questions: [],
                    },
                  ],
                },
              ],
              related_questions: [],
            },
          ],
          related_questions: [],
        },
        {
          required: true,

          option_code: 3,
          type: 'multi_select',
          name: 'main_inputs_tank',
          value: [],
          label: 'What are your main inputs for tank?',
          options: [
            {
              uuid: uuid.v4(),

              code: 1,
              name: 'Fingerlings',
              value: 'Fingerlings',
              questions: [],
            },
            {
              uuid: uuid.v4(),

              code: 2,
              name: 'Local feeds',
              value: 'Local feeds',
              questions: [],
            },
            {
              uuid: uuid.v4(),

              code: 3,
              name: 'Manufactured feeds',
              value: 'Manufactured feeds',
              questions: [],
            },
            {
              uuid: uuid.v4(),

              code: 6,
              name: 'Nets',
              value: 'Nets',
              questions: [],
            },
            {
              uuid: uuid.v4(),

              code: 7,
              name: 'Medicine/ Vaccine',
              value: 'Medicine/ Vaccine',
              questions: [],
            },
            {
              uuid: uuid.v4(),

              code: 8,
              name: 'Hormones',
              value: 'Hormones',
              questions: [],
            },
            {
              uuid: uuid.v4(),

              code: 9,
              name: 'Packaging',
              value: 'Packaging',
              questions: [],
            },
          ],
        },
        {
          required: true,
          option_code: 3,
          type: 'select',
          name: 'production_level_tank',
          value: '',
          label: 'Which is your production level for tank?',
          options: [
            {
              uuid: uuid.v4(),

              code: 1,
              name: 'Extensive',
              value: 'Extensive',
              questions: [],
            },
            {
              uuid: uuid.v4(),

              code: 2,
              name: 'Semi Intesnive',
              value: 'Semi Intensive',
              questions: [],
            },
            {
              uuid: uuid.v4(),

              code: 3,
              name: 'Intensive',
              value: 'Intensive',
              questions: [],
            },
          ],
          related_questions: [],
        },
        {
          option_code: 3,
          type: 'select',
          name: 'aquaculture_system_management_tank',
          required: true,
          value: '',
          label:
            'What Aquaculture system management does your household undertake for tank?',
          options: [
            {
              uuid: uuid.v4(),

              code: 3,
              name: 'Water Quality Testing',
              value: 'Water Quality Testing',
              questions: [],
            },
            {
              uuid: uuid.v4(),

              code: 4,
              name: 'Aeration',
              value: 'Aeration',
              questions: [],
            },
          ],
          related_questions: [],
        },
      ],
    },
    {
      uuid: uuid.v4(),

      code: 4,
      name: 'RAS',
      value: 'RAS',
      questions: [
        {
          option_code: 2,
          type: 'radio',
          name: 'surface_area_of_active_units_RAS',
          value: [],
          label: 'What is the Volume M3 of your active system of RAS',
          options: [
            {
              uuid: 'surface_area_of_active_units_RAS_cubical',
              parallel_uuid: ['surface_area_of_active_units_RAS_circular'],
              code: 1,
              name: 'Cubical',
              value: 'Cubical',
              questions: [
                {
                  option_code: 1,
                  type: 'text',
                  name: 'regular_surface_area_of_active_units_length_RAS',
                  value: 0,
                  keyboardType: 'numeric',
                  required: true,
                  label:
                    'What is the Length of the inacitve unit for the RAS?',
                  options: [],
                  related_questions: [],
                },
                {
                  option_code: 1,
                  type: 'text',
                  name: 'regular_surface_area_of_active_units_width_RAS',
                  value: 0,
                  keyboardType: 'numeric',
                  required: true,

                  label:
                    'What is the Width of the inacitve unit for the RAS?',
                  options: [],
                  related_questions: [],
                },
                {
                  option_code: 1,
                  type: 'text',
                  name: 'regular_surface_area_of_active_units_height_RAS',
                  value: 0,
                  keyboardType: 'numeric',
                  required: true,
                  label:
                    'What is the Height of the inacitve unit for the RAS?',
                  options: [],
                  related_questions: [],
                },
              ],
            },
            {
              uuid: 'surface_area_of_active_units_RAS_circular',
              parallel_uuid: ['surface_area_of_active_units_RAS_cubical'],
              code: 2,
              name: 'Circular Area',
              value: 'Circular Area',
              questions: [
                {
                  required: true,
                  type: 'text',
                  name: 'circular_surface_area_of_active_units_diameter_RAS',
                  value: 0,
                  keyboardType: 'numeric',
                  label:
                    'What is the Diameter of the inacitve unit for the RAS?',
                  options: [],
                  related_questions: [],
                },
              ],
            },
          ],
          related_questions: [],
        },

        {
          option_code: 2,
          type: 'radio',
          name: 'surface_area_of_inactive_units_RAS',
          value: [],
          label: 'What is the Volume M3 of your inactive system of RAS',
          options: [
            {
              uuid: 'surface_area_of_inactive_units_RAS_cubical',
              parallel_uuid: ['surface_area_of_inactive_units_RAS_circular'],
              code: 1,
              name: 'Cubical',
              value: 'Cubical',
              questions: [
                {
                  option_code: 1,
                  type: 'text',
                  name: 'regular_surface_area_of_inactive_units_length_RAS',
                  value: 0,
                  keyboardType: 'numeric',
                  required: true,
                  label:
                    'What is the Length of the inacitve unit for the RAS?',
                  options: [],
                  related_questions: [],
                },
                {
                  option_code: 1,
                  type: 'text',
                  name: 'regular_surface_area_of_inactive_units_width_RAS',
                  value: 0,
                  keyboardType: 'numeric',
                  required: true,

                  label:
                    'What is the Width of the inacitve unit for the RAS?',
                  options: [],
                  related_questions: [],
                },
                {
                  option_code: 1,
                  type: 'text',
                  name: 'regular_surface_area_of_inactive_units_height_RAS',
                  value: 0,
                  keyboardType: 'numeric',
                  required: true,
                  label:
                    'What is the Height of the inacitve unit for the RAS?',
                  options: [],
                  related_questions: [],
                },
              ],
            },
            {
              uuid: 'surface_area_of_inactive_units_RAS_circular',
              parallel_uuid: ['surface_area_of_inactive_units_RAS_cubical'],
              code: 2,
              name: 'Circular Area',
              value: 'Circular Area',
              questions: [
                {
                  required: true,
                  type: 'text',
                  name: 'circular_surface_area_of_inactive_units_diameter_RAS',
                  value: 0,
                  keyboardType: 'numeric',
                  label:
                    'What is the Diameter of the inacitve unit for the RAS?',
                  options: [],
                  related_questions: [],
                },
              ],
            },
          ],
          related_questions: [],
        },
        {
          required: true,
          option_code: 4,
          type: 'text2',
          name: 'number_of_active_units_RAS',
          value: 0,
          keyboardType: 'numeric',

          label:
            'What is the No. of Active units for each selected system of production?',
          options: [],
          questions: [
            {
              type: 'select',
              name: 'surface_area_of_active_units',
              value: '',
              label:
                'What is the surface area of your active system of production?(Length *width, or  Circular area) ',
              options: [
                {
                  uuid: uuid.v4(),

                  code: 1,
                  name: 'Regular Area',
                  value: 'Regular Area',
                  questions: [
                    {
                      type: 'text',
                      name: 'regular_surface_area_of_active_units_length',
                      value: {
                        Length: 0,
                        Width: 0,
                      },
                      label: 'What is the Length and Width?',
                      options: [],
                      related_questions: [],
                    },
                  ],
                },
                {
                  uuid: uuid.v4(),

                  code: 2,
                  name: 'Circular Area',
                  value: 'Circular Area',
                  questions: [
                    {
                      type: 'text',
                      name: 'circular_surface_area_of_active_units_diameter',
                      value: '',
                      label: 'What is the Diameter?',
                      options: [],
                      related_questions: [],
                    },
                  ],
                },
              ],
              related_questions: [],
            },
            {
              type: 'multi_select',
              name: 'volume_of_active_units',
              value: [],
              label:
                ' What is the Volume M3 of your active system of Production? (Cages, Tanks and Aquaponics)',
              options: [
                {
                  uuid: uuid.v4(),

                  code: 1,
                  name: 'Cubical',
                  value: 'Cubical',
                  questions: [
                    {
                      type: 'cubical_volume',
                      name: 'cubical_volume_of_active_units',
                      value: {
                        Length: 0,
                        Width: 0,
                        Height: 0,
                      },
                      label:
                        ' What is the Length, Width and Height of the Cage?',
                      options: [],
                      related_questions: [],
                    },
                  ],
                },
                {
                  code: 2,
                  name: 'Circular',
                  value: 'Circular',
                  questions: [
                    {
                      type: 'circular_volume',
                      name: 'circular_volume_of_active_units',
                      value: {
                        Diameter: 0,
                        Height: 0,
                      },
                      label:
                        ' What is the Diameter, Width and Height of the Cage?',
                      options: [],
                      related_questions: [],
                    },
                  ],
                },
              ],
              related_questions: [],
            },
          ],
          related_questions: [],
        },
        {
          option_code: 4,

          type: 'text2',
          name: 'number_of_inactive_units',
          value: 0,
          keyboardType: 'numeric',

          label:
            'What is the No. of inactive units for each selected system of production?',
          options: [],
          questions: [
            {
              type: 'select',
              name: 'surface_area_of_inactive_units',
              value: '',
              label:
                'What is the surface area of your inactive system of production?(Length *width, or  Circular area) ',
              options: [
                {
                  uuid: uuid.v4(),

                  code: 1,
                  name: 'Regular Area',
                  value: 'Regular Area',
                  questions: [
                    {
                      type: 'text',
                      name: 'regular_surface_area_of_inactive_units_length',
                      value: {
                        Length: 0,
                        Width: 0,
                      },
                      label: 'What is the Length and Width?',
                      options: [],
                      related_questions: [],
                    },
                  ],
                },
                {
                  code: 2,
                  name: 'Circular Area',
                  value: 'Circular Area',
                  questions: [
                    {
                      type: 'text',
                      name: 'circular_surface_area_of_inactive_units_diameter',
                      value: '',
                      label: 'What is the Diameter?',
                      options: [],
                      related_questions: [],
                    },
                  ],
                },
              ],
              related_questions: [],
            },
            {
              type: 'multi_select',
              name: 'volume_of_inactive_units',
              value: [],
              label:
                ' What is the Volume M3 of your active system of Production? (Cages, Tanks and Aquaponics)',
              options: [
                {
                  uuid: uuid.v4(),

                  code: 1,
                  name: 'Cubical',
                  value: 'Cubical',
                  questions: [
                    {
                      type: 'cubical_volume',
                      name: 'cubical_volume_of_active_units',
                      value: {
                        Length: 0,
                        Width: 0,
                        Height: 0,
                      },
                      label:
                        ' What is the Length, Width and Height of the Cage?',
                      options: [],
                      related_questions: [],
                    },
                  ],
                },
                {
                  code: 2,
                  name: 'Circular',
                  value: 'Circular',
                  questions: [
                    {
                      type: 'circular_volume',
                      name: 'circular_volume_of_active_units',
                      value: {
                        Diameter: 0,
                        Height: 0,
                      },
                      label:
                        ' What is the Diameter, Width and Height of the Cage?',
                      options: [],
                      related_questions: [],
                    },
                  ],
                },
              ],
              related_questions: [],
            },
          ],
          related_questions: [],
        },
        {
          option_code: 4,

          type: 'multi_select',
          name: 'main_inputs',
          value: [],
          label: 'What are your main inputs for RAS?',
          options: [
            {
              uuid: uuid.v4(),

              code: 1,
              name: 'Fingerlings',
              value: 'Fingerlings',
              questions: [],
            },
            {
              uuid: uuid.v4(),

              code: 2,
              name: 'Local feeds',
              value: 'Local feeds',
              questions: [],
            },
            {
              uuid: uuid.v4(),

              code: 3,
              name: 'Manufactured feeds',
              value: 'Manufactured feeds',
              questions: [],
            },
            {
              uuid: uuid.v4(),

              code: 6,
              name: 'Nets',
              value: 'Nets',
              questions: [],
            },
            {
              uuid: uuid.v4(),

              code: 7,
              name: 'Medicine/ Vaccine',
              value: 'Medicine/ Vaccine',
              questions: [],
            },
            {
              uuid: uuid.v4(),

              code: 8,
              name: 'Hormones',
              value: 'Hormones',
              questions: [],
            },
            {
              uuid: uuid.v4(),

              code: 9,
              name: 'Packaging',
              value: 'Packaging',
              questions: [],
            },
          ],
        },
        {
          option_code: 4,

          type: 'select',
          name: 'production_level',
          value: '',
          label: 'Which is your production level for RAS?',
          options: [
            {
              uuid: uuid.v4(),

              code: 1,
              name: 'Extensive',
              value: 'Extensive',
              questions: [],
            },
            {
              uuid: uuid.v4(),

              code: 2,
              name: 'Semi Intesnive',
              value: 'Semi Intensive',
              questions: [],
            },
            {
              uuid: uuid.v4(),

              code: 3,
              name: 'Intensive',
              value: 'Intensive',
              questions: [],
            },
          ],
          related_questions: [],
        },
        {
          option_code: 4,

          type: 'select',
          name: 'aquaculture_system_management',
          value: '',
          label:
            'What Aquaculture system management does your household undertake for RAS?',
          options: [
            {
              uuid: uuid.v4(),

              code: 3,
              name: 'Water Quality Testing',
              value: 'Water Quality Testing',
              questions: [],
            },
            {
              uuid: uuid.v4(),

              code: 4,
              name: 'Aeration',
              value: 'Aeration',
              questions: [],
            },
          ],
          related_questions: [],
        },
      ],
    },
    {
      uuid: uuid.v4(),

      code: 5,
      name: 'Race ways',
      value: 'Race ways',
      questions: [
        {
          option_code: 5,

          type: 'text',
          name: 'number_of_active_units',
          value: 0,
          keyboardType: 'numeric',

          label: 'What is the No. of Active units for race ways production?',
          options: [],
          related_questions: [],
        },

        {
          option_code: 1,
          type: 'radio',
          name: 'surface_area_of_active_units_raceways',
          value: [],
          label: 'What is the surface area of your active system of raceways',
          options: [
            {
              uuid: 'surface_area_of_active_units_raceways_regular',
              parallel_uuid: [
                'surface_area_of_active_units_raceways_circular',
              ],
              code: 1,
              name: 'Regular Area',
              value: 'Regular Area',
              questions: [
                {
                  option_code: 1,
                  type: 'text',
                  name: 'regular_surface_area_of_active_units_length_raceways',
                  value: {
                    Length: 0,
                    Width: 0,
                  },
                  label: 'What is the Length of the raceways?',
                  options: [],
                  related_questions: [],
                },
                {
                  option_code: 1,
                  type: 'text',
                  name: 'regular_surface_area_of_active_units_width_raceways',
                  value: {
                    Length: 0,
                    Width: 0,
                  },
                  label: 'What is the Width of the raceways?',
                  options: [],
                  related_questions: [],
                },
              ],
            },
            {
              uuid: 'surface_area_of_active_units_raceways_circular',
              parallel_uuid: [
                'surface_area_of_active_units_raceways_regular',
              ],
              code: 2,
              name: 'Circular Area',
              value: 'Circular Area',
              questions: [
                {
                  type: 'text',
                  name: 'circular_surface_area_of_active_units_diameter',
                  value: '',
                  label: 'What is the Diameter of the raceways?',
                  options: [],
                  related_questions: [],
                },
              ],
            },
          ],
          related_questions: [],
        },

        {
          option_code: 5,

          type: 'text',
          name: 'number_of_inactive_units_raceways',
          value: 0,
          keyboardType: 'numeric',

          label:
            'What is the No. of Inactive units for race ways production?',
          options: [],
          related_questions: [],
        },

        {
          option_code: 1,
          type: 'radio',
          name: 'surface_area_of_inactive_units_raceways',
          value: [],
          label:
            'What is the surface area of your inactive system of raceways',
          options: [
            {
              uuid: 'surface_area_of_inactive_units_raceways_regular',
              parallel_uuid: [
                'surface_area_of_inactive_units_raceways_circular',
              ],
              code: 1,
              name: 'Regular Area',
              value: 'Regular Area',
              questions: [
                {
                  option_code: 1,
                  type: 'text',
                  name: 'regular_surface_area_of_inactive_units_length_raceways',
                  value: {
                    Length: 0,
                    Width: 0,
                  },
                  label:
                    'What is the Length of the inactive unit for the raceways?',
                  options: [],
                  related_questions: [],
                },
                {
                  option_code: 1,
                  type: 'text',
                  name: 'regular_surface_area_of_inactive_units_width_raceways',
                  value: {
                    Length: 0,
                    Width: 0,
                  },
                  label:
                    'What is the Width of the inactive unit for the raceways?',
                  options: [],
                  related_questions: [],
                },
              ],
            },
            {
              uuid: 'surface_area_of_inactive_units_raceways_circular',
              parallel_uuid: [
                'surface_area_of_inactive_units_raceways_regular',
              ],
              code: 2,
              name: 'Circular Area',
              value: 'Circular Area',
              questions: [
                {
                  type: 'text',
                  name: 'circular_surface_area_of_inactive_units_diameter',
                  value: '',
                  label:
                    'What is the Diameter of the inactive unit for the raceways?',
                  options: [],
                  related_questions: [],
                },
              ],
            },
          ],
          related_questions: [],
        },

        {
          option_code: 5,

          type: 'multi_select',
          name: 'main_inputs',
          value: [],
          label: 'What are your main inputs for race ways?',
          options: [
            {
              uuid: uuid.v4(),

              code: 1,
              name: 'Fingerlings',
              value: 'Fingerlings',
              questions: [],
            },
            {
              uuid: uuid.v4(),

              code: 2,
              name: 'Local feeds',
              value: 'Local feeds',
              questions: [],
            },
            {
              uuid: uuid.v4(),

              code: 3,
              name: 'Manufactured feeds',
              value: 'Manufactured feeds',
              questions: [],
            },
            {
              uuid: uuid.v4(),

              code: 6,
              name: 'Nets',
              value: 'Nets',
              questions: [],
            },
            {
              uuid: uuid.v4(),

              code: 7,
              name: 'Medicine/ Vaccine',
              value: 'Medicine/ Vaccine',
              questions: [],
            },
            {
              uuid: uuid.v4(),

              code: 8,
              name: 'Hormones',
              value: 'Hormones',
              questions: [],
            },
            {
              uuid: uuid.v4(),

              code: 9,
              name: 'Packaging',
              value: 'Packaging',
              questions: [],
            },
          ],
        },
        {
          option_code: 5,

          type: 'select',
          name: 'production_level',
          value: '',
          label: 'Which is your production level for race ways?',
          options: [
            {
              uuid: uuid.v4(),

              code: 1,
              name: 'Extensive',
              value: 'Extensive',
              questions: [],
            },
            {
              uuid: uuid.v4(),

              code: 2,
              name: 'Semi Intesnive',
              value: 'Semi Intensive',
              questions: [],
            },
            {
              uuid: uuid.v4(),

              code: 3,
              name: 'Intensive',
              value: 'Intensive',
              questions: [],
            },
          ],
          related_questions: [],
        },
        {
          option_code: 5,

          type: 'select',
          name: 'aquaculture_system_management',
          value: '',
          label:
            'What Aquaculture system management does your household undertake for raceways?',
          options: [
            {
              uuid: uuid.v4(),

              code: 3,
              name: 'Water Quality Testing',
              value: 'Water Quality Testing',
              questions: [],
            },
            {
              uuid: uuid.v4(),

              code: 4,
              name: 'Aeration',
              value: 'Aeration',
              questions: [],
            },
          ],
          related_questions: [],
        },
      ],
    },
    {
      uuid: uuid.v4(),

      code: 6,
      name: 'Aquaponic',
      value: 'Aquaponic',
      questions: [
        {
          option_code: 6,
          type: 'text',
          name: 'number_of_active_units_aquaponic',
          value: 0,
          keyboardType: 'numeric',
          require: true,

          label: 'What is the No. of Active units for aquaponic?',
          options: [],
        },

        {
          option_code: 2,
          type: 'radio',
          name: 'surface_area_of_active_units_aquaponic',
          value: [],
          label: 'What is the Volume M3 of your active system of aquaponic',
          options: [
            {
              uuid: 'surface_area_of_active_units_aquaponic_cubical',
              parallel_uuid: [
                'surface_area_of_active_units_aquaponic_circular',
              ],
              code: 1,
              name: 'Cubical',
              value: 'Cubical',
              questions: [
                {
                  option_code: 1,
                  type: 'text',
                  name: 'regular_surface_area_of_active_units_length_aquaponic',
                  value: 0,
                  keyboardType: 'numeric',
                  keyboardType: 'numeric',
                  required: true,
                  label:
                    'What is the Length of the acitve unit for the aquaponic?',
                  options: [],
                  related_questions: [],
                },
                {
                  option_code: 1,
                  type: 'text',
                  name: 'regular_surface_area_of_active_units_width_aquaponic',
                  value: 0,
                  keyboardType: 'numeric',
                  required: true,
                  keyboardType: 'numeric',

                  label:
                    'What is the Width of the acitve unit for the aquaponic?',
                  options: [],
                  related_questions: [],
                },
                {
                  option_code: 1,
                  type: 'text',
                  name: 'regular_surface_area_of_active_units_height_aquaponic',
                  value: 0,
                  keyboardType: 'numeric',
                  required: true,
                  label:
                    'What is the Height of the acitve unit for the aquaponic?',
                  options: [],
                  related_questions: [],
                },
              ],
            },
            {
              uuid: 'surface_area_of_active_units_aquaponic_circular',
              parallel_uuid: [
                'surface_area_of_active_units_aquaponic_cubical',
              ],
              code: 2,
              name: 'Circular Area',
              value: 'Circular Area',
              questions: [
                {
                  required: true,
                  type: 'text',
                  name: 'circular_surface_area_of_active_units_diameter_aquaponic',
                  value: 0,
                  keyboardType: 'numeric',
                  label:
                    'What is the Diameter of the acitve unit for the aquaponic?',
                  options: [],
                  related_questions: [],
                },
              ],
            },
          ],
          related_questions: [],
        },
        {
          option_code: 6,
          type: 'text',
          name: 'number_of_inactive_units_aquaponic',
          value: 0,
          keyboardType: 'numeric',
          require: true,

          label: 'What is the No. of Inactive units for aquaponic?',
          options: [],
        },

        {
          option_code: 6,
          type: 'radio',
          name: 'surface_area_of_inactive_units_aquaponic',
          value: [],
          label: 'What is the Volume M3 of your inactive system of aquaponic',
          options: [
            {
              uuid: 'surface_area_of_inactive_units_aquaponic_cubical',
              parallel_uuid: [
                'surface_area_of_inactive_units_aquaponic_circular',
              ],
              code: 1,
              name: 'Cubical',
              value: 'Cubical',
              questions: [
                {
                  option_code: 1,
                  type: 'text',
                  name: 'regular_surface_area_of_inactive_units_length_aquaponic',
                  value: 0,
                  keyboardType: 'numeric',
                  required: true,
                  label:
                    'What is the Length of the inacitve unit for the aquaponic?',
                  options: [],
                  related_questions: [],
                },
                {
                  option_code: 1,
                  type: 'text',
                  name: 'regular_surface_area_of_inactive_units_width_aquaponic',
                  value: 0,
                  keyboardType: 'numeric',
                  required: true,

                  label:
                    'What is the Width of the inacitve unit for the aquaponic?',
                  options: [],
                  related_questions: [],
                },
                {
                  option_code: 1,
                  type: 'text',
                  name: 'regular_surface_area_of_inactive_units_height_aquaponic',
                  value: 0,
                  keyboardType: 'numeric',
                  required: true,
                  label:
                    'What is the Height of the inacitve unit for the aquaponic?',
                  options: [],
                  related_questions: [],
                },
              ],
            },
            {
              uuid: 'surface_area_of_inactive_units_aquaponic_circular',
              parallel_uuid: [
                'surface_area_of_inactive_units_aquaponic_cubical',
              ],
              code: 2,
              name: 'Circular Area',
              value: 'Circular Area',
              questions: [
                {
                  required: true,
                  type: 'text',
                  name: 'circular_surface_area_of_inactive_units_diameter_aquaponic',
                  value: 0,
                  keyboardType: 'numeric',
                  label:
                    'What is the Diameter of the inacitve unit for the aquaponic?',
                  options: [],
                  related_questions: [],
                },
              ],
            },
          ],
          related_questions: [],
        },
        {
          option_code: 6,
          type: 'text2',
          name: 'number_of_active_units',
          value: 0,
          keyboardType: 'numeric',
          require: true,

          label:
            'What is the No. of Active units for each selected system of production?',
          options: [],
          questions: [
            {
              type: 'select',
              name: 'surface_area_of_active_units',
              value: '',
              label:
                'What is the surface area of your active system of production?(Length *width, or  Circular area) ',
              options: [
                {
                  uuid: uuid.v4(),

                  code: 1,
                  name: 'Regular Area',
                  value: 'Regular Area',
                  questions: [
                    {
                      type: 'text',
                      name: 'regular_surface_area_of_active_units_length',
                      value: {
                        Length: 0,
                        Width: 0,
                      },
                      label: 'What is the Length and Width?',
                      options: [],
                      related_questions: [],
                    },
                  ],
                },
                {
                  uuid: uuid.v4(),

                  code: 2,
                  name: 'Circular Area',
                  value: 'Circular Area',
                  questions: [
                    {
                      type: 'text',
                      name: 'circular_surface_area_of_active_units_diameter',
                      value: '',
                      label: 'What is the Diameter?',
                      options: [],
                      related_questions: [],
                    },
                  ],
                },
              ],
              related_questions: [],
            },
            {
              type: 'multi_select',
              name: 'volume_of_active_units',
              value: [],
              label:
                ' What is the Volume M3 of your active system of Production? (Cages, Tanks and Aquaponics)',
              options: [
                {
                  uuid: uuid.v4(),

                  code: 1,
                  name: 'Cubical',
                  value: 'Cubical',
                  questions: [
                    {
                      type: 'cubical_volume',
                      name: 'cubical_volume_of_active_units',
                      value: {
                        Length: 0,
                        Width: 0,
                        Height: 0,
                      },
                      label:
                        ' What is the Length, Width and Height of the Cage?',
                      options: [],
                      related_questions: [],
                    },
                  ],
                },
                {
                  code: 2,
                  name: 'Circular',
                  value: 'Circular',
                  questions: [
                    {
                      type: 'circular_volume',
                      name: 'circular_volume_of_active_units',
                      value: {
                        Diameter: 0,
                        Height: 0,
                      },
                      label:
                        ' What is the Diameter, Width and Height of the Cage?',
                      options: [],
                      related_questions: [],
                    },
                  ],
                },
              ],
              related_questions: [],
            },
          ],
          related_questions: [],
        },
        {
          option_code: 6,

          type: 'text2',
          name: 'number_of_inactive_units',
          value: 0,
          keyboardType: 'numeric',
          require: true,

          label:
            'What is the No. of inactive units for each selected system of production?',
          options: [],
          questions: [
            {
              type: 'select',
              name: 'surface_area_of_inactive_units',
              value: '',
              label:
                'What is the surface area of your inactive system of production?(Length *width, or  Circular area) ',
              options: [
                {
                  uuid: uuid.v4(),

                  code: 1,
                  name: 'Regular Area',
                  value: 'Regular Area',
                  questions: [
                    {
                      type: 'text',
                      name: 'regular_surface_area_of_inactive_units_length',
                      value: {
                        Length: 0,
                        Width: 0,
                      },
                      label: 'What is the Length and Width?',
                      options: [],
                      related_questions: [],
                    },
                  ],
                },
                {
                  uuid: uuid.v4(),

                  code: 2,
                  name: 'Circular Area',
                  value: 'Circular Area',
                  questions: [
                    {
                      type: 'text',
                      name: 'circular_surface_area_of_inactive_units_diameter',
                      value: '',
                      label: 'What is the Diameter?',
                      options: [],
                      related_questions: [],
                    },
                  ],
                },
              ],
              related_questions: [],
            },
            {
              type: 'multi_select',
              name: 'volume_of_inactive_units',
              value: [],
              label:
                ' What is the Volume M3 of your active system of Production? (Cages, Tanks and Aquaponics)',
              options: [
                {
                  uuid: uuid.v4(),

                  code: 1,
                  name: 'Cubical',
                  value: 'Cubical',
                  questions: [
                    {
                      type: 'cubical_volume',
                      name: 'cubical_volume_of_active_units',
                      value: {
                        Length: 0,
                        Width: 0,
                        Height: 0,
                      },
                      label:
                        ' What is the Length, Width and Height of the Cage?',
                      options: [],
                      related_questions: [],
                    },
                  ],
                },
                {
                  uuid: uuid.v4(),

                  code: 2,
                  name: 'Circular',
                  value: 'Circular',
                  questions: [
                    {
                      type: 'circular_volume',
                      name: 'circular_volume_of_active_units',
                      value: {
                        Diameter: 0,
                        Height: 0,
                      },
                      label:
                        ' What is the Diameter, Width and Height of the Cage?',
                      options: [],
                      related_questions: [],
                    },
                  ],
                },
              ],
              related_questions: [],
            },
          ],
          related_questions: [],
        },
        {
          option_code: 6,

          type: 'multi_select',
          name: 'main_inputs',
          value: [],
          label: 'What are your main inputs for aquaponic?',
          options: [
            {
              uuid: uuid.v4(),

              code: 1,
              name: 'Fingerlings',
              value: 'Fingerlings',
              questions: [],
            },
            {
              uuid: uuid.v4(),

              code: 2,
              name: 'Local feeds',
              value: 'Local feeds',
              questions: [],
            },
            {
              uuid: uuid.v4(),

              code: 3,
              name: 'Manufactured feeds',
              value: 'Manufactured feeds',
              questions: [],
            },
            {
              uuid: uuid.v4(),

              code: 4,
              name: 'Fertilizers',
              value: 'Fertilizers',
              questions: [],
            },
            {
              uuid: uuid.v4(),

              code: 5,
              name: 'Manure',
              value: 'Manure',
              questions: [],
            },
            {
              uuid: uuid.v4(),

              code: 6,
              name: 'Nets',
              value: 'Nets',
              questions: [],
            },
            {
              uuid: uuid.v4(),

              code: 7,
              name: 'Medicine/ Vaccine',
              value: 'Medicine/ Vaccine',
              questions: [],
            },
            {
              uuid: uuid.v4(),

              code: 8,
              name: 'Hormones',
              value: 'Hormones',
              questions: [],
            },
            {
              uuid: uuid.v4(),

              code: 9,
              name: 'Packaging',
              value: 'Packaging',
              questions: [],
            },
          ],
        },
        {
          option_code: 6,

          type: 'select',
          name: 'production_level',
          value: '',
          label: 'Which is your production level for aquaponic?',
          options: [
            {
              uuid: uuid.v4(),

              code: 1,
              name: 'Extensive',
              value: 'Extensive',
              questions: [],
            },
            {
              uuid: uuid.v4(),

              code: 2,
              name: 'Semi Intesnive',
              value: 'Semi Intensive',
              questions: [],
            },
            {
              uuid: uuid.v4(),

              code: 3,
              name: 'Intensive',
              value: 'Intensive',
              questions: [],
            },
          ],
          related_questions: [],
        },
        {
          option_code: 6,

          type: 'select',
          name: 'aquaculture_system_management',
          value: '',
          label:
            'What Aquaculture system management does your household undertake for aquaponic?',
          options: [
            {
              uuid: uuid.v4(),

              code: 3,
              name: 'Water Quality Testing',
              value: 'Water Quality Testing',
              questions: [],
            },
            {
              uuid: uuid.v4(),

              code: 4,
              name: 'Aeration',
              value: 'Aeration',
              questions: [],
            },
            {
              uuid: uuid.v4(),

              code: 5,
              name: 'Fertilization',
              value: 'Fertilization',
              questions: [],
            },
          ],
          related_questions: [],
        },
      ],
    },
    {
      uuid: uuid.v4(),

      code: 7,
      name: 'Dams',
      value: 'Dams',
      questions: [
        {
          uuid: uuid.v4(),

          option_code: 7,

          type: 'text',
          name: 'number_of_active_units_dam',
          value: 0,
          keyboardType: 'numeric',

          label: 'What is the No. of Active units for the dam?',
          options: [],
          related_questions: [],
        },
        {
          option_code: 1,
          type: 'radio',
          name: 'surface_area_of_active_units_dam',
          value: [],
          label: 'What is the surface area of your active system of dam',
          options: [
            {
              uuid: 'surface_area_of_active_units_dam_regular',
              parallel_uuid: ['surface_area_of_active_units_dam_circular'],
              code: 1,
              name: 'Regular Area',
              value: 'Regular Area',
              questions: [
                {
                  option_code: 1,
                  type: 'text',
                  name: 'regular_surface_area_of_active_units_length_dam',
                  value: {
                    Length: 0,
                    Width: 0,
                  },
                  label: 'What is the Length of the active unit for the dam?',
                  options: [],
                  related_questions: [],
                },
                {
                  option_code: 1,
                  type: 'text',
                  name: 'regular_surface_area_of_active_units_width_dam',
                  value: {
                    Length: 0,
                    Width: 0,
                  },
                  label: 'What is the Width of the active unit for the dam?',
                  options: [],
                  related_questions: [],
                },
              ],
            },
            {
              uuid: 'surface_area_of_active_units_dam_circular',
              parallel_uuid: ['surface_area_of_active_units_dam_regular'],
              code: 2,
              name: 'Circular Area',
              value: 'Circular Area',
              questions: [
                {
                  type: 'text',
                  name: 'circular_surface_area_of_active_units_diameter',
                  value: '',
                  label:
                    'What is the Diameter of the active unit for the dam?',
                  options: [],
                  related_questions: [],
                },
              ],
            },
          ],
          related_questions: [],
        },

        {
          uuid: uuid.v4(),

          option_code: 7,

          type: 'text',
          name: 'number_of_inactive_units_dam',
          value: 0,
          keyboardType: 'numeric',

          label: 'What is the No. of inactive units for the dam?',
          options: [],
          related_questions: [],
        },

        {
          option_code: 1,
          type: 'radio',
          name: 'surface_area_of_inactive_units_dam',
          value: [],
          label: 'What is the surface area of your inactive system of dam',
          options: [
            {
              uuid: 'surface_area_of_inactive_units_dam_regular',
              parallel_uuid: ['surface_area_of_inactive_units_dam_circular'],
              code: 1,
              name: 'Regular Area',
              value: 'Regular Area',
              questions: [
                {
                  option_code: 1,
                  type: 'text',
                  name: 'regular_surface_area_of_inactive_units_length_dam',
                  value: {
                    Length: 0,
                    Width: 0,
                  },
                  label:
                    'What is the Length of the inactive unit for the dam?',
                  options: [],
                  related_questions: [],
                },
                {
                  option_code: 1,
                  type: 'text',
                  name: 'regular_surface_area_of_inactive_units_width_dam',
                  value: {
                    Length: 0,
                    Width: 0,
                  },
                  label:
                    'What is the Width of the inactive unit for the dam?',
                  options: [],
                  related_questions: [],
                },
              ],
            },
            {
              uuid: 'surface_area_of_inactive_units_dam_circular',
              parallel_uuid: ['surface_area_of_inactive_units_dam_regular'],
              code: 2,
              name: 'Circular Area',
              value: 'Circular Area',
              questions: [
                {
                  type: 'text',
                  name: 'circular_surface_area_of_inactive_units_diameter',
                  value: '',
                  label:
                    'What is the Diameter of the inactive unit for the dam?',
                  options: [],
                  related_questions: [],
                },
              ],
            },
          ],
          related_questions: [],
        },
        {
          uuid: uuid.v4(),

          option_code: 7,

          type: 'select2',
          name: 'surface_area_of_active_units',
          value: '',
          label:
            'What is the surface area of your active system of production?(Length *width, or  Circular area) ',
          options: [
            {
              uuid: uuid.v4(),

              code: 1,
              name: 'Regular Area',
              value: 'Regular Area',
              questions: [
                {
                  type: 'text',
                  name: 'regular_surface_area_of_active_units_length',
                  value: {
                    Length: 0,
                    Width: 0,
                  },
                  label: 'What is the Length and Width?',
                  options: [],
                  related_questions: [],
                },
              ],
            },
            {
              uuid: uuid.v4(),

              code: 2,
              name: 'Circular Area',
              value: 'Circular Area',
              questions: [
                {
                  type: 'text',
                  name: 'circular_surface_area_of_active_units_diameter',
                  value: '',
                  label: 'What is the Diameter?',
                  options: [],
                  related_questions: [],
                },
              ],
            },
          ],
          related_questions: [],
        },
        {
          option_code: 7,

          type: 'multi_select',
          name: 'main_inputs',
          value: [],
          label: 'What are your main inputs?',
          options: [
            {
              uuid: uuid.v4(),

              code: 1,
              name: 'Fingerlings',
              value: 'Fingerlings',
              questions: [],
            },
            {
              uuid: uuid.v4(),

              code: 2,
              name: 'Local feeds',
              value: 'Local feeds',
              questions: [],
            },
            {
              uuid: uuid.v4(),

              code: 3,
              name: 'Manufactured feeds',
              value: 'Manufactured feeds',
              questions: [],
            },
            {
              uuid: uuid.v4(),

              code: 4,
              name: 'Fertilizers',
              value: 'Fertilizers',
              questions: [],
            },
            {
              uuid: uuid.v4(),

              code: 5,
              name: 'Manure',
              value: 'Manure',
              questions: [],
            },
            {
              uuid: uuid.v4(),

              code: 6,
              name: 'Nets',
              value: 'Nets',
              questions: [],
            },
            {
              uuid: uuid.v4(),

              code: 7,
              name: 'Medicine/ Vaccine',
              value: 'Medicine/ Vaccine',
              questions: [],
            },
            {
              uuid: uuid.v4(),

              code: 8,
              name: 'Hormones',
              value: 'Hormones',
              questions: [],
            },
            {
              uuid: uuid.v4(),

              code: 9,
              name: 'Packaging',
              value: 'Packaging',
              questions: [],
            },
          ],
        },
        {
          option_code: 7,

          type: 'select',
          name: 'production_level',
          value: '',
          label: 'Which is your production level?',
          options: [
            {
              uuid: uuid.v4(),

              code: 1,
              name: 'Extensive',
              value: 'Extensive',
              questions: [],
            },
            {
              uuid: uuid.v4(),

              code: 2,
              name: 'Semi Intesnive',
              value: 'Semi Intensive',
              questions: [],
            },
            {
              uuid: uuid.v4(),

              code: 3,
              name: 'Intensive',
              value: 'Intensive',
              questions: [],
            },
          ],
          related_questions: [],
        },
        {
          option_code: 7,

          type: 'select',
          name: 'aquaculture_system_management',
          value: '',
          label:
            'What Aquaculture system management does your household undertake?',
          options: [
            {
              uuid: uuid.v4(),

              code: 3,
              name: 'Water Quality Testing',
              value: 'Water Quality Testing',
              questions: [],
            },
            {
              uuid: uuid.v4(),

              code: 4,
              name: 'Aeration',
              value: 'Aeration',
              questions: [],
            },
            {
              uuid: uuid.v4(),

              code: 5,
              name: 'Fertilization',
              value: 'Fertilization',
              questions: [],
            },
          ],
          related_questions: [],
        },
      ],
    },
  ],