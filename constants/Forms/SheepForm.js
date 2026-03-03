let SHEEP_FORM = {
    'Wool Sheep': {
      type: 'Wool Sheep',
      content: [
        {
          type: 'select',
          label: 'In which County are the Wool Sheep kept?',
          value: null,
          required: true,
          name: 'county',
          options: [
            {
              _id: {
                $oid: '6734b16b5b3e453357f453a0',
              },
              county_id: 30,
              name: 'BARINGO',
            },
            {
              _id: {
                $oid: '6734b16b5b3e453357f453a1',
              },
              county_id: 36,
              name: 'BOMET',
            },
            {
              _id: {
                $oid: '6734b16b5b3e453357f453a2',
              },
              county_id: 39,
              name: 'BUNGOMA',
            },
            {
              _id: {
                $oid: '6734b16b5b3e453357f453a3',
              },
              county_id: 40,
              name: 'BUSIA',
            },
            {
              _id: {
                $oid: '6734b16b5b3e453357f453a4',
              },
              county_id: 28,
              name: 'ELGEYO MARAKWET',
            },
            {
              _id: {
                $oid: '6734b16b5b3e453357f453a5',
              },
              county_id: 14,
              name: 'EMBU',
            },
            {
              _id: {
                $oid: '6734b16b5b3e453357f453a6',
              },
              county_id: 7,
              name: 'GARISSA',
            },
            {
              _id: {
                $oid: '6734b16b5b3e453357f453a7',
              },
              county_id: 43,
              name: 'HOMABAY',
            },
            {
              _id: {
                $oid: '6734b16b5b3e453357f453a8',
              },
              county_id: 11,
              name: 'ISIOLO',
            },
            {
              _id: {
                $oid: '6734b16b5b3e453357f453a9',
              },
              county_id: 34,
              name: 'KAJIADO',
            },
            {
              _id: {
                $oid: '6734b16b5b3e453357f453aa',
              },
              county_id: 37,
              name: 'KAKAMEGA',
            },
            {
              _id: {
                $oid: '6734b16b5b3e453357f453ab',
              },
              county_id: 35,
              name: 'KERICHO',
            },
            {
              _id: {
                $oid: '6734b16b5b3e453357f453ac',
              },
              county_id: 22,
              name: 'KIAMBU',
            },
            {
              _id: {
                $oid: '6734b16b5b3e453357f453ad',
              },
              county_id: 3,
              name: 'KILIFI',
            },
            {
              _id: {
                $oid: '6734b16b5b3e453357f453ae',
              },
              county_id: 20,
              name: 'KIRINYAGA',
            },
            {
              _id: {
                $oid: '6734b16b5b3e453357f453af',
              },
              county_id: 45,
              name: 'KISII',
            },
            {
              _id: {
                $oid: '6734b16b5b3e453357f453b0',
              },
              county_id: 42,
              name: 'KISUMU',
            },
            {
              _id: {
                $oid: '6734b16b5b3e453357f453b1',
              },
              county_id: 15,
              name: 'KITUI',
            },
            {
              _id: {
                $oid: '6734b16b5b3e453357f453b2',
              },
              county_id: 2,
              name: 'KWALE',
            },
            {
              _id: {
                $oid: '6734b16b5b3e453357f453b3',
              },
              county_id: 31,
              name: 'LAIKIPIA',
            },
            {
              _id: {
                $oid: '6734b16b5b3e453357f453b4',
              },
              county_id: 5,
              name: 'LAMU',
            },
            {
              _id: {
                $oid: '6734b16b5b3e453357f453b5',
              },
              county_id: 16,
              name: 'MACHAKOS',
            },
            {
              _id: {
                $oid: '6734b16b5b3e453357f453b6',
              },
              county_id: 17,
              name: 'MAKUENI',
            },
            {
              _id: {
                $oid: '6734b16b5b3e453357f453b7',
              },
              county_id: 9,
              name: 'MANDERA',
            },
            {
              _id: {
                $oid: '6734b16b5b3e453357f453b8',
              },
              county_id: 10,
              name: 'MARSABIT',
            },
            {
              _id: {
                $oid: '6734b16b5b3e453357f453b9',
              },
              county_id: 12,
              name: 'MERU',
            },
            {
              _id: {
                $oid: '6734b16b5b3e453357f453ba',
              },
              county_id: 44,
              name: 'MIGORI',
            },
            {
              _id: {
                $oid: '6734b16b5b3e453357f453bb',
              },
              county_id: 1,
              name: 'MOMBASA',
            },
            {
              _id: {
                $oid: '6734b16b5b3e453357f453bc',
              },
              county_id: 21,
              name: 'MURANGA',
            },
            {
              _id: {
                $oid: '6734b16b5b3e453357f453bd',
              },
              county_id: 47,
              name: 'NAIROBI',
            },
            {
              _id: {
                $oid: '6734b16b5b3e453357f453be',
              },
              county_id: 32,
              name: 'NAKURU',
            },
            {
              _id: {
                $oid: '6734b16b5b3e453357f453bf',
              },
              county_id: 29,
              name: 'NANDI',
            },
            {
              _id: {
                $oid: '6734b16b5b3e453357f453c0',
              },
              county_id: 33,
              name: 'NAROK',
            },
            {
              _id: {
                $oid: '6734b16b5b3e453357f453c1',
              },
              county_id: 46,
              name: 'NYAMIRA',
            },
            {
              _id: {
                $oid: '6734b16b5b3e453357f453c2',
              },
              county_id: 18,
              name: 'NYANDARUA',
            },
            {
              _id: {
                $oid: '6734b16b5b3e453357f453c3',
              },
              county_id: 19,
              name: 'NYERI',
            },
            {
              _id: {
                $oid: '6734b16b5b3e453357f453c4',
              },
              county_id: 25,
              name: 'SAMBURU',
            },
            {
              _id: {
                $oid: '6734b16b5b3e453357f453c5',
              },
              county_id: 41,
              name: 'SIAYA',
            },
            {
              _id: {
                $oid: '6734b16b5b3e453357f453c6',
              },
              county_id: 6,
              name: 'TAITA TAVETA',
            },
            {
              _id: {
                $oid: '6734b16b5b3e453357f453c7',
              },
              county_id: 4,
              name: 'TANA RIVER',
            },
            {
              _id: {
                $oid: '6734b16b5b3e453357f453c8',
              },
              county_id: 13,
              name: 'THARAKA-NITHI',
            },
            {
              _id: {
                $oid: '6734b16b5b3e453357f453c9',
              },
              county_id: 26,
              name: 'TRANSZOIA',
            },
            {
              _id: {
                $oid: '6734b16b5b3e453357f453ca',
              },
              county_id: 23,
              name: 'TURKANA',
            },
            {
              _id: {
                $oid: '6734b16b5b3e453357f453cb',
              },
              county_id: 27,
              name: 'UASIN GISHU',
            },
            {
              _id: {
                $oid: '6734b16b5b3e453357f453cc',
              },
              county_id: 38,
              name: 'VIHIGA',
            },
            {
              _id: {
                $oid: '6734b16b5b3e453357f453cd',
              },
              county_id: 8,
              name: 'WAJIR',
            },
            {
              _id: {
                $oid: '6734b16b5b3e453357f453ce',
              },
              county_id: 24,
              name: 'WEST POKOT',
            },
          ],
        },
        {
          type: 'multi_select',
          selected: [],
          name: 'breed',
          required: true,
          label:
            'Which type of breed of Wool Sheep is the household currently keeping in county {…}?	',
          options: [
            {name: 'Merino', value: 'Merino'},
            {name: 'Corriedale', value: 'Corriedale'},
            {name: 'Hampshire Down', value: 'Hampshire Down'},
            {name: 'Dorset horn', value: 'Dorset horn'},
            {name: 'Southdown', value: 'Southdown'},


          ],
        },
       
      ],
      structures:[]
    },
    'Hair Sheep': {
      type: 'Hair Sheep',
      content: [
        {
          type: 'select',
          label: 'In which County are the hair sheep kept?	',
          value: null,
          required: true,
          name: 'county',
          options: [
            {
              _id: {
                $oid: '6734b16b5b3e453357f453a0',
              },
              county_id: 30,
              name: 'BARINGO',
            },
            {
              _id: {
                $oid: '6734b16b5b3e453357f453a1',
              },
              county_id: 36,
              name: 'BOMET',
            },
            {
              _id: {
                $oid: '6734b16b5b3e453357f453a2',
              },
              county_id: 39,
              name: 'BUNGOMA',
            },
            {
              _id: {
                $oid: '6734b16b5b3e453357f453a3',
              },
              county_id: 40,
              name: 'BUSIA',
            },
            {
              _id: {
                $oid: '6734b16b5b3e453357f453a4',
              },
              county_id: 28,
              name: 'ELGEYO MARAKWET',
            },
            {
              _id: {
                $oid: '6734b16b5b3e453357f453a5',
              },
              county_id: 14,
              name: 'EMBU',
            },
            {
              _id: {
                $oid: '6734b16b5b3e453357f453a6',
              },
              county_id: 7,
              name: 'GARISSA',
            },
            {
              _id: {
                $oid: '6734b16b5b3e453357f453a7',
              },
              county_id: 43,
              name: 'HOMABAY',
            },
            {
              _id: {
                $oid: '6734b16b5b3e453357f453a8',
              },
              county_id: 11,
              name: 'ISIOLO',
            },
            {
              _id: {
                $oid: '6734b16b5b3e453357f453a9',
              },
              county_id: 34,
              name: 'KAJIADO',
            },
            {
              _id: {
                $oid: '6734b16b5b3e453357f453aa',
              },
              county_id: 37,
              name: 'KAKAMEGA',
            },
            {
              _id: {
                $oid: '6734b16b5b3e453357f453ab',
              },
              county_id: 35,
              name: 'KERICHO',
            },
            {
              _id: {
                $oid: '6734b16b5b3e453357f453ac',
              },
              county_id: 22,
              name: 'KIAMBU',
            },
            {
              _id: {
                $oid: '6734b16b5b3e453357f453ad',
              },
              county_id: 3,
              name: 'KILIFI',
            },
            {
              _id: {
                $oid: '6734b16b5b3e453357f453ae',
              },
              county_id: 20,
              name: 'KIRINYAGA',
            },
            {
              _id: {
                $oid: '6734b16b5b3e453357f453af',
              },
              county_id: 45,
              name: 'KISII',
            },
            {
              _id: {
                $oid: '6734b16b5b3e453357f453b0',
              },
              county_id: 42,
              name: 'KISUMU',
            },
            {
              _id: {
                $oid: '6734b16b5b3e453357f453b1',
              },
              county_id: 15,
              name: 'KITUI',
            },
            {
              _id: {
                $oid: '6734b16b5b3e453357f453b2',
              },
              county_id: 2,
              name: 'KWALE',
            },
            {
              _id: {
                $oid: '6734b16b5b3e453357f453b3',
              },
              county_id: 31,
              name: 'LAIKIPIA',
            },
            {
              _id: {
                $oid: '6734b16b5b3e453357f453b4',
              },
              county_id: 5,
              name: 'LAMU',
            },
            {
              _id: {
                $oid: '6734b16b5b3e453357f453b5',
              },
              county_id: 16,
              name: 'MACHAKOS',
            },
            {
              _id: {
                $oid: '6734b16b5b3e453357f453b6',
              },
              county_id: 17,
              name: 'MAKUENI',
            },
            {
              _id: {
                $oid: '6734b16b5b3e453357f453b7',
              },
              county_id: 9,
              name: 'MANDERA',
            },
            {
              _id: {
                $oid: '6734b16b5b3e453357f453b8',
              },
              county_id: 10,
              name: 'MARSABIT',
            },
            {
              _id: {
                $oid: '6734b16b5b3e453357f453b9',
              },
              county_id: 12,
              name: 'MERU',
            },
            {
              _id: {
                $oid: '6734b16b5b3e453357f453ba',
              },
              county_id: 44,
              name: 'MIGORI',
            },
            {
              _id: {
                $oid: '6734b16b5b3e453357f453bb',
              },
              county_id: 1,
              name: 'MOMBASA',
            },
            {
              _id: {
                $oid: '6734b16b5b3e453357f453bc',
              },
              county_id: 21,
              name: 'MURANGA',
            },
            {
              _id: {
                $oid: '6734b16b5b3e453357f453bd',
              },
              county_id: 47,
              name: 'NAIROBI',
            },
            {
              _id: {
                $oid: '6734b16b5b3e453357f453be',
              },
              county_id: 32,
              name: 'NAKURU',
            },
            {
              _id: {
                $oid: '6734b16b5b3e453357f453bf',
              },
              county_id: 29,
              name: 'NANDI',
            },
            {
              _id: {
                $oid: '6734b16b5b3e453357f453c0',
              },
              county_id: 33,
              name: 'NAROK',
            },
            {
              _id: {
                $oid: '6734b16b5b3e453357f453c1',
              },
              county_id: 46,
              name: 'NYAMIRA',
            },
            {
              _id: {
                $oid: '6734b16b5b3e453357f453c2',
              },
              county_id: 18,
              name: 'NYANDARUA',
            },
            {
              _id: {
                $oid: '6734b16b5b3e453357f453c3',
              },
              county_id: 19,
              name: 'NYERI',
            },
            {
              _id: {
                $oid: '6734b16b5b3e453357f453c4',
              },
              county_id: 25,
              name: 'SAMBURU',
            },
            {
              _id: {
                $oid: '6734b16b5b3e453357f453c5',
              },
              county_id: 41,
              name: 'SIAYA',
            },
            {
              _id: {
                $oid: '6734b16b5b3e453357f453c6',
              },
              county_id: 6,
              name: 'TAITA TAVETA',
            },
            {
              _id: {
                $oid: '6734b16b5b3e453357f453c7',
              },
              county_id: 4,
              name: 'TANA RIVER',
            },
            {
              _id: {
                $oid: '6734b16b5b3e453357f453c8',
              },
              county_id: 13,
              name: 'THARAKA-NITHI',
            },
            {
              _id: {
                $oid: '6734b16b5b3e453357f453c9',
              },
              county_id: 26,
              name: 'TRANSZOIA',
            },
            {
              _id: {
                $oid: '6734b16b5b3e453357f453ca',
              },
              county_id: 23,
              name: 'TURKANA',
            },
            {
              _id: {
                $oid: '6734b16b5b3e453357f453cb',
              },
              county_id: 27,
              name: 'UASIN GISHU',
            },
            {
              _id: {
                $oid: '6734b16b5b3e453357f453cc',
              },
              county_id: 38,
              name: 'VIHIGA',
            },
            {
              _id: {
                $oid: '6734b16b5b3e453357f453cd',
              },
              county_id: 8,
              name: 'WAJIR',
            },
            {
              _id: {
                $oid: '6734b16b5b3e453357f453ce',
              },
              county_id: 24,
              name: 'WEST POKOT',
            },
          ],
        },
        {
          type: 'multi_select',
          selected: [],
          name: 'breed',
          required: true,
          value: null,
          label:
            'Which type of breed of Hair Sheep is the household currently keeping in county {…}?',
          options: [
            {name: 'Red Masai', value: 'Red Masai'},
            {name: 'Blackhead Persian/Somali', value: 'Blackhead Persian/Somali'},
            {name: 'Romney Marsh', value: 'Romney Marsh'},
            {name: 'Dorper', value: 'Dorper'},

          ],
        },
       
        
        // {
        //   type: 'select',
        //   name: 'livestock_production',
        //   required: true,
        //   value: null,
        //   label:
        //     'What is the MAIN type of livestock production system practised by the household in keeping sheep?',
        //   options: [
        //     {
        //       name: 'Rotational grazing/paddocking',
        //       value: 'Rotational grazing/paddocking  ',
        //     },
        //     {name: 'Zero grazing ', value: 'Zero grazing'},
        //     {name: 'Semi zero grazing ', value: 'Semi zero grazing'},
        //     {name: 'Open Browsing', value: 'Open Browsing'},
        //     {name: 'Tethering ', value: 'Tethering'},
        //   ],
        // },
      ],
      structures:[]
    },
  
    structures: [
      
      {
        label: 'How many [replace_value] male Lamb (Less than 3 months)	',
        name: 'male_lamb_less_3_months',
        value: "0",
        required: true,
        type:"text",
        keyboardType:"numeric"
      },
      {
          label: 'How many [replace_value] female Lamb (Less than 3 months)	',
          name: 'female_lamb_less_3_months',
        value: "0",
        required: true,
        type:"text",
        keyboardType:"numeric"
      },
      {
        label: 'How many [replace_value] male Young (3 to 7 months)	',
        name: 'male_young_btwn_3_7',
        value: "0",
        required: true,
        type:"text",
        keyboardType:"numeric"
      },
      {
          label: 'How many [replace_value] female Young (3 to 7 months)	',
          name: 'female_young_btwn_3_7',
        value: "0",
        required: true,
        type:"text",
        keyboardType:"numeric"
      },
      {
        label: 'How many [replace_value] male Adult (above 7 months)',
        name: 'male_above_7_months',
        value: "0",
        required: true,
        type:"text",
        keyboardType:"numeric"
      },
      {
        label: 'How many [replace_value] female Adult (above 7 months)',
        name: 'female_above_7_months',
        value: "0",
        required: true,
        type:"text",
        keyboardType:"numeric"
      },
    
  ],
  };
  
  export {SHEEP_FORM}
  