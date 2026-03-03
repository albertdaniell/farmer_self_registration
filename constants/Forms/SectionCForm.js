const SECTION_C_FORMS = [
  {
    parcel_name: null,
    content: [
      {
        type: 'text',
        parcel_name: null,
        required: true,
        name: 'parcel_name',
        label: 'What is the descriptive name of the parcel?',
        value:""

      },
      {
        type: 'text',
        parcel_name: null,
        required: true,
        name: 'total_acreage',
        label: 'What is the area  of the parcel in acres?',
        keyboardType: 'numeric',
        value:""
      },
      {
        type:"county",
        name:"county",
        value:[],
        required:true


      },
      {
        type:"subcounty",
        name:"county",
        required:true,
        value:[],
      },
      {
        type:"ward",
        name:"ward",
        value:[],
        required:true

      },
      {
        type:"admin_selection",
        name:"admin_selection"
      },
      {
        type: 'select1',
        label: 'county',
        value: null,
        // required: true,
        name: 'county',
        disabled: true,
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
        type: 'select2',
        label: 'sub county',
        value: null,
        // required: true,
        name: 'sub_county',
        disabled: true,
        options: [
          {
            _id: {
              $oid: '6734b3255b3e453357f45975',
            },
            subcounty_id: 196,
            name: 'BARINGO CENTRAL',
            county_id: 30,
            county: 'BARINGO',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45976',
            },
            subcounty_id: 197,
            name: 'BARINGO NORTH',
            county_id: 30,
            county: 'BARINGO',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45977',
            },
            subcounty_id: 198,
            name: 'EAST POKOT',
            county_id: 30,
            county: 'BARINGO',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45978',
            },
            subcounty_id: 199,
            name: 'KOIBATEK',
            county_id: 30,
            county: 'BARINGO',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45979',
            },
            subcounty_id: 200,
            name: 'MARIGAT',
            county_id: 30,
            county: 'BARINGO',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f4597a',
            },
            subcounty_id: 201,
            name: 'MOGOTIO',
            county_id: 30,
            county: 'BARINGO',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f4597b',
            },
            subcounty_id: 202,
            name: 'TIATY EAST',
            county_id: 30,
            county: 'BARINGO',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f4597c',
            },
            subcounty_id: 203,
            name: 'LAKE BARINGO',
            county_id: 30,
            county: 'BARINGO',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f4597d',
            },
            subcounty_id: 238,
            name: 'BOMET EAST',
            county_id: 36,
            county: 'BOMET',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f4597e',
            },
            subcounty_id: 239,
            name: 'CHEPALUNGU',
            county_id: 36,
            county: 'BOMET',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f4597f',
            },
            subcounty_id: 240,
            name: 'KONOIN',
            county_id: 36,
            county: 'BOMET',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45980',
            },
            subcounty_id: 241,
            name: 'SOTIK',
            county_id: 36,
            county: 'BOMET',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45981',
            },
            subcounty_id: 242,
            name: 'BOMET CENTRAL',
            county_id: 36,
            county: 'BOMET',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45982',
            },
            subcounty_id: 261,
            name: 'BUMULA',
            county_id: 39,
            county: 'BUNGOMA',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45983',
            },
            subcounty_id: 262,
            name: 'BUNGOMA CENTRAL',
            county_id: 39,
            county: 'BUNGOMA',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45984',
            },
            subcounty_id: 263,
            name: 'BUNGOMA EAST',
            county_id: 39,
            county: 'BUNGOMA',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45985',
            },
            subcounty_id: 264,
            name: 'BUNGOMA NORTH',
            county_id: 39,
            county: 'BUNGOMA',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45986',
            },
            subcounty_id: 265,
            name: 'BUNGOMA SOUTH',
            county_id: 39,
            county: 'BUNGOMA',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45987',
            },
            subcounty_id: 266,
            name: 'CHEPTAIS',
            county_id: 39,
            county: 'BUNGOMA',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45988',
            },
            subcounty_id: 267,
            name: 'KIMILILI',
            county_id: 39,
            county: 'BUNGOMA',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45989',
            },
            subcounty_id: 268,
            name: 'BUNGOMA WEST',
            county_id: 39,
            county: 'BUNGOMA',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f4598a',
            },
            subcounty_id: 269,
            name: 'TONGAREN',
            county_id: 39,
            county: 'BUNGOMA',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f4598b',
            },
            subcounty_id: 270,
            name: 'WEBUYE WEST',
            county_id: 39,
            county: 'BUNGOMA',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f4598c',
            },
            subcounty_id: 271,
            name: 'MT ELGON FOREST',
            county_id: 39,
            county: 'BUNGOMA',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f4598d',
            },
            subcounty_id: 272,
            name: 'BUNYALA',
            county_id: 40,
            county: 'BUSIA',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f4598e',
            },
            subcounty_id: 273,
            name: 'BUSIA',
            county_id: 40,
            county: 'BUSIA',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f4598f',
            },
            subcounty_id: 274,
            name: 'BUTULA',
            county_id: 40,
            county: 'BUSIA',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45990',
            },
            subcounty_id: 275,
            name: 'NAMBALE',
            county_id: 40,
            county: 'BUSIA',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45991',
            },
            subcounty_id: 276,
            name: 'SAMIA',
            county_id: 40,
            county: 'BUSIA',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45992',
            },
            subcounty_id: 277,
            name: 'TESO NORTH',
            county_id: 40,
            county: 'BUSIA',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45993',
            },
            subcounty_id: 278,
            name: 'TESO SOUTH',
            county_id: 40,
            county: 'BUSIA',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45994',
            },
            subcounty_id: 186,
            name: 'KEIYO NORTH',
            county_id: 28,
            county: 'ELGEYO MARAKWET',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45995',
            },
            subcounty_id: 187,
            name: 'KEIYO SOUTH',
            county_id: 28,
            county: 'ELGEYO MARAKWET',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45996',
            },
            subcounty_id: 188,
            name: 'MARAKWET EAST',
            county_id: 28,
            county: 'ELGEYO MARAKWET',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45997',
            },
            subcounty_id: 189,
            name: 'MARAKWET WEST',
            county_id: 28,
            county: 'ELGEYO MARAKWET',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45998',
            },
            subcounty_id: 78,
            name: 'EMBU EAST',
            county_id: 14,
            county: 'EMBU',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45999',
            },
            subcounty_id: 79,
            name: 'EMBU NORTH',
            county_id: 14,
            county: 'EMBU',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f4599a',
            },
            subcounty_id: 80,
            name: 'EMBU WEST',
            county_id: 14,
            county: 'EMBU',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f4599b',
            },
            subcounty_id: 81,
            name: 'MBEERE SOUTH',
            county_id: 14,
            county: 'EMBU',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f4599c',
            },
            subcounty_id: 82,
            name: 'MBEERE NORTH',
            county_id: 14,
            county: 'EMBU',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f4599d',
            },
            subcounty_id: 30,
            name: 'BALAMBALA',
            county_id: 7,
            county: 'GARISSA',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f4599e',
            },
            subcounty_id: 31,
            name: 'DADAAB',
            county_id: 7,
            county: 'GARISSA',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f4599f',
            },
            subcounty_id: 32,
            name: 'FAFI',
            county_id: 7,
            county: 'GARISSA',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f459a0',
            },
            subcounty_id: 33,
            name: 'GARISSA',
            county_id: 7,
            county: 'GARISSA',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f459a1',
            },
            subcounty_id: 34,
            name: 'HULUGHO',
            county_id: 7,
            county: 'GARISSA',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f459a2',
            },
            subcounty_id: 35,
            name: 'IJARA',
            county_id: 7,
            county: 'GARISSA',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f459a3',
            },
            subcounty_id: 36,
            name: 'LAGDERA',
            county_id: 7,
            county: 'GARISSA',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f459a4',
            },
            subcounty_id: 292,
            name: 'HOMA BAY',
            county_id: 43,
            county: 'HOMABAY',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f459a5',
            },
            subcounty_id: 293,
            name: 'NDHIWA',
            county_id: 43,
            county: 'HOMABAY',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f459a6',
            },
            subcounty_id: 294,
            name: 'RACHUONYO NORTH',
            county_id: 43,
            county: 'HOMABAY',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f459a7',
            },
            subcounty_id: 295,
            name: 'RACHUONYO EAST',
            county_id: 43,
            county: 'HOMABAY',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f459a8',
            },
            subcounty_id: 296,
            name: 'RACHUONYO SOUTH',
            county_id: 43,
            county: 'HOMABAY',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f459a9',
            },
            subcounty_id: 297,
            name: 'RANGWE',
            county_id: 43,
            county: 'HOMABAY',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f459aa',
            },
            subcounty_id: 298,
            name: 'SUBA NORTH',
            county_id: 43,
            county: 'HOMABAY',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f459ab',
            },
            subcounty_id: 299,
            name: 'SUBA SOUTH',
            county_id: 43,
            county: 'HOMABAY',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f459ac',
            },
            subcounty_id: 59,
            name: 'GARBATULLA',
            county_id: 11,
            county: 'ISIOLO',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f459ad',
            },
            subcounty_id: 60,
            name: 'ISIOLO',
            county_id: 11,
            county: 'ISIOLO',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f459ae',
            },
            subcounty_id: 61,
            name: 'MERTI',
            county_id: 11,
            county: 'ISIOLO',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f459af',
            },
            subcounty_id: 226,
            name: 'ISINYA',
            county_id: 34,
            county: 'KAJIADO',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f459b0',
            },
            subcounty_id: 227,
            name: 'KAJIADO CENTRAL',
            county_id: 34,
            county: 'KAJIADO',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f459b1',
            },
            subcounty_id: 228,
            name: 'KAJIADO NORTH',
            county_id: 34,
            county: 'KAJIADO',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f459b2',
            },
            subcounty_id: 229,
            name: 'KAJIADO WEST',
            county_id: 34,
            county: 'KAJIADO',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f459b3',
            },
            subcounty_id: 230,
            name: 'LOITOKITOK',
            county_id: 34,
            county: 'KAJIADO',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f459b4',
            },
            subcounty_id: 231,
            name: 'MASHUURU',
            county_id: 34,
            county: 'KAJIADO',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f459b5',
            },
            subcounty_id: 243,
            name: 'BUTERE',
            county_id: 37,
            county: 'KAKAMEGA',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f459b6',
            },
            subcounty_id: 244,
            name: 'KAKAMEGA CENTRAL',
            county_id: 37,
            county: 'KAKAMEGA',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f459b7',
            },
            subcounty_id: 245,
            name: 'KAKAMEGA EAST',
            county_id: 37,
            county: 'KAKAMEGA',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f459b8',
            },
            subcounty_id: 246,
            name: 'KAKAMEGA NORTH',
            county_id: 37,
            county: 'KAKAMEGA',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f459b9',
            },
            subcounty_id: 247,
            name: 'KAKAMEGA SOUTH',
            county_id: 37,
            county: 'KAKAMEGA',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f459ba',
            },
            subcounty_id: 248,
            name: 'KHWISERO',
            county_id: 37,
            county: 'KAKAMEGA',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f459bb',
            },
            subcounty_id: 249,
            name: 'LIKUYANI',
            county_id: 37,
            county: 'KAKAMEGA',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f459bc',
            },
            subcounty_id: 250,
            name: 'LUGARI',
            county_id: 37,
            county: 'KAKAMEGA',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f459bd',
            },
            subcounty_id: 251,
            name: 'MATETE',
            county_id: 37,
            county: 'KAKAMEGA',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f459be',
            },
            subcounty_id: 252,
            name: 'MATUNGU',
            county_id: 37,
            county: 'KAKAMEGA',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f459bf',
            },
            subcounty_id: 253,
            name: 'MUMIAS EAST',
            county_id: 37,
            county: 'KAKAMEGA',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f459c0',
            },
            subcounty_id: 254,
            name: 'MUMIAS WEST',
            county_id: 37,
            county: 'KAKAMEGA',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f459c1',
            },
            subcounty_id: 255,
            name: 'NAVAKHOLO',
            county_id: 37,
            county: 'KAKAMEGA',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f459c2',
            },
            subcounty_id: 232,
            name: 'BELGUT',
            county_id: 35,
            county: 'KERICHO',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f459c3',
            },
            subcounty_id: 233,
            name: 'BURETI',
            county_id: 35,
            county: 'KERICHO',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f459c4',
            },
            subcounty_id: 234,
            name: 'KERICHO EAST',
            county_id: 35,
            county: 'KERICHO',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f459c5',
            },
            subcounty_id: 235,
            name: 'KIPKELION',
            county_id: 35,
            county: 'KERICHO',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f459c6',
            },
            subcounty_id: 236,
            name: 'LONDIANI',
            county_id: 35,
            county: 'KERICHO',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f459c7',
            },
            subcounty_id: 237,
            name: 'SOIN SIGOWET',
            county_id: 35,
            county: 'KERICHO',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f459c8',
            },
            subcounty_id: 3507,
            name: 'Tinderet Forest',
            county_id: 35,
            county: 'KERICHO',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f459c9',
            },
            subcounty_id: 3508,
            name: 'KIPKELION WEST',
            county_id: 35,
            county: 'KERICHO',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f459ca',
            },
            subcounty_id: 3509,
            name: 'AINAMOI',
            county_id: 35,
            county: 'KERICHO',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f459cb',
            },
            subcounty_id: 147,
            name: 'GATUNDU NORTH',
            county_id: 22,
            county: 'KIAMBU',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f459cc',
            },
            subcounty_id: 148,
            name: 'GATUNDU SOUTH',
            county_id: 22,
            county: 'KIAMBU',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f459cd',
            },
            subcounty_id: 149,
            name: 'GITHUNGURI',
            county_id: 22,
            county: 'KIAMBU',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f459ce',
            },
            subcounty_id: 150,
            name: 'JUJA',
            county_id: 22,
            county: 'KIAMBU',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f459cf',
            },
            subcounty_id: 151,
            name: 'KABETE',
            county_id: 22,
            county: 'KIAMBU',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f459d0',
            },
            subcounty_id: 152,
            name: 'KIAMBAA',
            county_id: 22,
            county: 'KIAMBU',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f459d1',
            },
            subcounty_id: 153,
            name: 'KIAMBU',
            county_id: 22,
            county: 'KIAMBU',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f459d2',
            },
            subcounty_id: 154,
            name: 'KIKUYU',
            county_id: 22,
            county: 'KIAMBU',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f459d3',
            },
            subcounty_id: 155,
            name: 'LARI',
            county_id: 22,
            county: 'KIAMBU',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f459d4',
            },
            subcounty_id: 156,
            name: 'LIMURU',
            county_id: 22,
            county: 'KIAMBU',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f459d5',
            },
            subcounty_id: 157,
            name: 'RUIRU',
            county_id: 22,
            county: 'KIAMBU',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f459d6',
            },
            subcounty_id: 158,
            name: 'THIKA EAST',
            county_id: 22,
            county: 'KIAMBU',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f459d7',
            },
            subcounty_id: 159,
            name: 'THIKA WEST',
            county_id: 22,
            county: 'KIAMBU',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f459d8',
            },
            subcounty_id: 12,
            name: 'CHONYI',
            county_id: 3,
            county: 'KILIFI',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f459d9',
            },
            subcounty_id: 13,
            name: 'GANZE',
            county_id: 3,
            county: 'KILIFI',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f459da',
            },
            subcounty_id: 14,
            name: 'KALOLENI',
            county_id: 3,
            county: 'KILIFI',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f459db',
            },
            subcounty_id: 15,
            name: 'KAUMA',
            county_id: 3,
            county: 'KILIFI',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f459dc',
            },
            subcounty_id: 16,
            name: 'KILIFI NORTH',
            county_id: 3,
            county: 'KILIFI',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f459dd',
            },
            subcounty_id: 17,
            name: 'KILIFI SOUTH',
            county_id: 3,
            county: 'KILIFI',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f459de',
            },
            subcounty_id: 18,
            name: 'MAGARINI',
            county_id: 3,
            county: 'KILIFI',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f459df',
            },
            subcounty_id: 19,
            name: 'MALINDI',
            county_id: 3,
            county: 'KILIFI',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f459e0',
            },
            subcounty_id: 20,
            name: 'RABAI',
            county_id: 3,
            county: 'KILIFI',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f459e1',
            },
            subcounty_id: 134,
            name: 'KIRINYAGA CENTRAL',
            county_id: 20,
            county: 'KIRINYAGA',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f459e2',
            },
            subcounty_id: 135,
            name: 'KIRINYAGA EAST',
            county_id: 20,
            county: 'KIRINYAGA',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f459e3',
            },
            subcounty_id: 136,
            name: 'KIRINYAGA WEST',
            county_id: 20,
            county: 'KIRINYAGA',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f459e4',
            },
            subcounty_id: 137,
            name: 'MWEA EAST',
            county_id: 20,
            county: 'KIRINYAGA',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f459e5',
            },
            subcounty_id: 138,
            name: 'MWEA WEST',
            county_id: 20,
            county: 'KIRINYAGA',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f459e6',
            },
            subcounty_id: 308,
            name: 'ETAGO',
            county_id: 45,
            county: 'KISII',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f459e7',
            },
            subcounty_id: 309,
            name: 'GUCHA',
            county_id: 45,
            county: 'KISII',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f459e8',
            },
            subcounty_id: 310,
            name: 'GUCHA SOUTH',
            county_id: 45,
            county: 'KISII',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f459e9',
            },
            subcounty_id: 311,
            name: 'KENYENYA',
            county_id: 45,
            county: 'KISII',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f459ea',
            },
            subcounty_id: 312,
            name: 'KISII CENTRAL',
            county_id: 45,
            county: 'KISII',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f459eb',
            },
            subcounty_id: 313,
            name: 'KISII SOUTH',
            county_id: 45,
            county: 'KISII',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f459ec',
            },
            subcounty_id: 314,
            name: 'KITUTU CENTRAL',
            county_id: 45,
            county: 'KISII',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f459ed',
            },
            subcounty_id: 315,
            name: 'MARANI',
            county_id: 45,
            county: 'KISII',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f459ee',
            },
            subcounty_id: 316,
            name: 'MASABA SOUTH',
            county_id: 45,
            county: 'KISII',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f459ef',
            },
            subcounty_id: 317,
            name: 'NYAMACHE',
            county_id: 45,
            county: 'KISII',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f459f0',
            },
            subcounty_id: 318,
            name: 'SAMETA',
            county_id: 45,
            county: 'KISII',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f459f1',
            },
            subcounty_id: 285,
            name: 'KISUMU EAST',
            county_id: 42,
            county: 'KISUMU',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f459f2',
            },
            subcounty_id: 286,
            name: 'KISUMU CENTRAL',
            county_id: 42,
            county: 'KISUMU',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f459f3',
            },
            subcounty_id: 287,
            name: 'KISUMU WEST',
            county_id: 42,
            county: 'KISUMU',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f459f4',
            },
            subcounty_id: 288,
            name: 'SEME',
            county_id: 42,
            county: 'KISUMU',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f459f5',
            },
            subcounty_id: 289,
            name: 'MUHORONI',
            county_id: 42,
            county: 'KISUMU',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f459f6',
            },
            subcounty_id: 290,
            name: 'NYANDO',
            county_id: 42,
            county: 'KISUMU',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f459f7',
            },
            subcounty_id: 291,
            name: 'NYAKACH',
            county_id: 42,
            county: 'KISUMU',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f459f8',
            },
            subcounty_id: 83,
            name: 'IKUTHA',
            county_id: 15,
            county: 'KITUI',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f459f9',
            },
            subcounty_id: 84,
            name: 'KATULANI',
            county_id: 15,
            county: 'KITUI',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f459fa',
            },
            subcounty_id: 85,
            name: 'KISASI',
            county_id: 15,
            county: 'KITUI',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f459fb',
            },
            subcounty_id: 86,
            name: 'KITUI CENTRAL',
            county_id: 15,
            county: 'KITUI',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f459fc',
            },
            subcounty_id: 87,
            name: 'KITUI WEST',
            county_id: 15,
            county: 'KITUI',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f459fd',
            },
            subcounty_id: 88,
            name: 'KYUSO',
            county_id: 15,
            county: 'KITUI',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f459fe',
            },
            subcounty_id: 89,
            name: 'LOWER YATTA',
            county_id: 15,
            county: 'KITUI',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f459ff',
            },
            subcounty_id: 90,
            name: 'MATINYANI',
            county_id: 15,
            county: 'KITUI',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a00',
            },
            subcounty_id: 91,
            name: 'MIGWANI',
            county_id: 15,
            county: 'KITUI',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a01',
            },
            subcounty_id: 92,
            name: 'MUMONI',
            county_id: 15,
            county: 'KITUI',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a02',
            },
            subcounty_id: 93,
            name: 'MUTITU',
            county_id: 15,
            county: 'KITUI',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a03',
            },
            subcounty_id: 94,
            name: 'MUTITU NORTH',
            county_id: 15,
            county: 'KITUI',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a04',
            },
            subcounty_id: 95,
            name: 'MUTOMO',
            county_id: 15,
            county: 'KITUI',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a05',
            },
            subcounty_id: 96,
            name: 'MWINGI CENTRAL',
            county_id: 15,
            county: 'KITUI',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a06',
            },
            subcounty_id: 97,
            name: 'MWINGI EAST',
            county_id: 15,
            county: 'KITUI',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a07',
            },
            subcounty_id: 98,
            name: 'NZAMBANI',
            county_id: 15,
            county: 'KITUI',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a08',
            },
            subcounty_id: 99,
            name: 'THAGICU',
            county_id: 15,
            county: 'KITUI',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a09',
            },
            subcounty_id: 100,
            name: 'TSEIKURU',
            county_id: 15,
            county: 'KITUI',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a0a',
            },
            subcounty_id: 1519,
            name: 'Mwingi North',
            county_id: 15,
            county: 'KITUI',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a0b',
            },
            subcounty_id: 1520,
            name: 'Mwingi West',
            county_id: 15,
            county: 'KITUI',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a0c',
            },
            subcounty_id: 1521,
            name: 'Kitui Rural',
            county_id: 15,
            county: 'KITUI',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a0d',
            },
            subcounty_id: 1522,
            name: 'Kitui East',
            county_id: 15,
            county: 'KITUI',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a0e',
            },
            subcounty_id: 1523,
            name: 'Kitui South',
            county_id: 15,
            county: 'KITUI',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a0f',
            },
            subcounty_id: 7,
            name: 'KINANGO',
            county_id: 2,
            county: 'KWALE',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a10',
            },
            subcounty_id: 8,
            name: 'LUNGA LUNGA',
            county_id: 2,
            county: 'KWALE',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a11',
            },
            subcounty_id: 9,
            name: 'MATUGA',
            county_id: 2,
            county: 'KWALE',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a12',
            },
            subcounty_id: 10,
            name: 'MSAMBWENI',
            county_id: 2,
            county: 'KWALE',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a13',
            },
            subcounty_id: 11,
            name: 'SAMBURU',
            county_id: 2,
            county: 'KWALE',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a14',
            },
            subcounty_id: 204,
            name: 'LAIKIPIA CENTRAL',
            county_id: 31,
            county: 'LAIKIPIA',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a15',
            },
            subcounty_id: 205,
            name: 'LAIKIPIA EAST',
            county_id: 31,
            county: 'LAIKIPIA',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a16',
            },
            subcounty_id: 206,
            name: 'LAIKIPIA NORTH',
            county_id: 31,
            county: 'LAIKIPIA',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a17',
            },
            subcounty_id: 207,
            name: 'LAIKIPIA WEST',
            county_id: 31,
            county: 'LAIKIPIA',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a18',
            },
            subcounty_id: 208,
            name: 'NYAHURURU',
            county_id: 31,
            county: 'LAIKIPIA',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a19',
            },
            subcounty_id: 24,
            name: 'LAMU EAST',
            county_id: 5,
            county: 'LAMU',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a1a',
            },
            subcounty_id: 25,
            name: 'LAMU WEST',
            county_id: 5,
            county: 'LAMU',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a1b',
            },
            subcounty_id: 101,
            name: 'MAVOKO',
            county_id: 16,
            county: 'MACHAKOS',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a1c',
            },
            subcounty_id: 102,
            name: 'KALAMA',
            county_id: 16,
            county: 'MACHAKOS',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a1d',
            },
            subcounty_id: 103,
            name: 'KANGUNDO',
            county_id: 16,
            county: 'MACHAKOS',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a1e',
            },
            subcounty_id: 104,
            name: 'KATHIANI',
            county_id: 16,
            county: 'MACHAKOS',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a1f',
            },
            subcounty_id: 105,
            name: 'MACHAKOS TOWN',
            county_id: 16,
            county: 'MACHAKOS',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a20',
            },
            subcounty_id: 106,
            name: 'MASINGA',
            county_id: 16,
            county: 'MACHAKOS',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a21',
            },
            subcounty_id: 107,
            name: 'MATUNGULU',
            county_id: 16,
            county: 'MACHAKOS',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a22',
            },
            subcounty_id: 108,
            name: 'MWALA',
            county_id: 16,
            county: 'MACHAKOS',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a23',
            },
            subcounty_id: 109,
            name: 'YATTA',
            county_id: 16,
            county: 'MACHAKOS',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a24',
            },
            subcounty_id: 110,
            name: 'KATHONZWENI',
            county_id: 17,
            county: 'MAKUENI',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a25',
            },
            subcounty_id: 111,
            name: 'KIBWEZI',
            county_id: 17,
            county: 'MAKUENI',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a26',
            },
            subcounty_id: 112,
            name: 'KILUNGU',
            county_id: 17,
            county: 'MAKUENI',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a27',
            },
            subcounty_id: 113,
            name: 'MAKINDU',
            county_id: 17,
            county: 'MAKUENI',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a28',
            },
            subcounty_id: 114,
            name: 'MAKUENI',
            county_id: 17,
            county: 'MAKUENI',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a29',
            },
            subcounty_id: 115,
            name: 'MBOONI EAST',
            county_id: 17,
            county: 'MAKUENI',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a2a',
            },
            subcounty_id: 116,
            name: 'MBOONI WEST',
            county_id: 17,
            county: 'MAKUENI',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a2b',
            },
            subcounty_id: 117,
            name: 'MUKAA',
            county_id: 17,
            county: 'MAKUENI',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a2c',
            },
            subcounty_id: 118,
            name: 'NZAUI',
            county_id: 17,
            county: 'MAKUENI',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a2d',
            },
            subcounty_id: 45,
            name: 'MANDERA WEST',
            county_id: 9,
            county: 'MANDERA',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a2e',
            },
            subcounty_id: 46,
            name: 'BANISA',
            county_id: 9,
            county: 'MANDERA',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a2f',
            },
            subcounty_id: 47,
            name: 'KUTULO',
            county_id: 9,
            county: 'MANDERA',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a30',
            },
            subcounty_id: 48,
            name: 'LAFEY',
            county_id: 9,
            county: 'MANDERA',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a31',
            },
            subcounty_id: 49,
            name: 'MANDERA CENTRAL',
            county_id: 9,
            county: 'MANDERA',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a32',
            },
            subcounty_id: 50,
            name: 'MANDERA EAST',
            county_id: 9,
            county: 'MANDERA',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a33',
            },
            subcounty_id: 51,
            name: 'MANDERA NORTH',
            county_id: 9,
            county: 'MANDERA',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a34',
            },
            subcounty_id: 52,
            name: '00',
            county_id: 10,
            county: 'MARSABIT',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a35',
            },
            subcounty_id: 53,
            name: 'Saku',
            county_id: 10,
            county: 'MARSABIT',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a36',
            },
            subcounty_id: 54,
            name: '001',
            county_id: 10,
            county: 'MARSABIT',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a37',
            },
            subcounty_id: 55,
            name: 'LAISAMIS',
            county_id: 10,
            county: 'MARSABIT',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a38',
            },
            subcounty_id: 56,
            name: 'MOYALE',
            county_id: 10,
            county: 'MARSABIT',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a39',
            },
            subcounty_id: 57,
            name: 'NORTH HORR',
            county_id: 10,
            county: 'MARSABIT',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a3a',
            },
            subcounty_id: 58,
            name: '002',
            county_id: 10,
            county: 'MARSABIT',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a3b',
            },
            subcounty_id: 62,
            name: 'BUURI EAST',
            county_id: 12,
            county: 'MERU',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a3c',
            },
            subcounty_id: 63,
            name: 'BUURI WEST',
            county_id: 12,
            county: 'MERU',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a3d',
            },
            subcounty_id: 64,
            name: 'IGEMBE CENTRAL',
            county_id: 12,
            county: 'MERU',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a3e',
            },
            subcounty_id: 65,
            name: 'IGEMBE NORTH',
            county_id: 12,
            county: 'MERU',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a3f',
            },
            subcounty_id: 66,
            name: 'IGEMBE SOUTH',
            county_id: 12,
            county: 'MERU',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a40',
            },
            subcounty_id: 67,
            name: 'IMENTI NORTH',
            county_id: 12,
            county: 'MERU',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a41',
            },
            subcounty_id: 68,
            name: 'IMENTI SOUTH',
            county_id: 12,
            county: 'MERU',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a42',
            },
            subcounty_id: 69,
            name: 'MERU CENTRAL',
            county_id: 12,
            county: 'MERU',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a43',
            },
            subcounty_id: 70,
            name: 'TIGANIA CENTRAL',
            county_id: 12,
            county: 'MERU',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a44',
            },
            subcounty_id: 71,
            name: 'TIGANIA EAST',
            county_id: 12,
            county: 'MERU',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a45',
            },
            subcounty_id: 72,
            name: 'TIGANIA WEST',
            county_id: 12,
            county: 'MERU',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a46',
            },
            subcounty_id: 300,
            name: 'AWENDO',
            county_id: 44,
            county: 'MIGORI',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a47',
            },
            subcounty_id: 301,
            name: 'KURIA EAST',
            county_id: 44,
            county: 'MIGORI',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a48',
            },
            subcounty_id: 302,
            name: 'KURIA WEST',
            county_id: 44,
            county: 'MIGORI',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a49',
            },
            subcounty_id: 303,
            name: 'NYATIKE',
            county_id: 44,
            county: 'MIGORI',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a4a',
            },
            subcounty_id: 304,
            name: 'RONGO',
            county_id: 44,
            county: 'MIGORI',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a4b',
            },
            subcounty_id: 305,
            name: 'SUNA EAST',
            county_id: 44,
            county: 'MIGORI',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a4c',
            },
            subcounty_id: 306,
            name: 'SUNA WEST',
            county_id: 44,
            county: 'MIGORI',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a4d',
            },
            subcounty_id: 307,
            name: 'URIRI',
            county_id: 44,
            county: 'MIGORI',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a4e',
            },
            subcounty_id: 1,
            name: 'CHANGAMWE',
            county_id: 1,
            county: 'MOMBASA',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a4f',
            },
            subcounty_id: 2,
            name: 'JOMVU',
            county_id: 1,
            county: 'MOMBASA',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a50',
            },
            subcounty_id: 3,
            name: 'KISAUNI',
            county_id: 1,
            county: 'MOMBASA',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a51',
            },
            subcounty_id: 4,
            name: 'LIKONI',
            county_id: 1,
            county: 'MOMBASA',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a52',
            },
            subcounty_id: 5,
            name: 'MVITA',
            county_id: 1,
            county: 'MOMBASA',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a53',
            },
            subcounty_id: 6,
            name: 'NYALI',
            county_id: 1,
            county: 'MOMBASA',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a54',
            },
            subcounty_id: 139,
            name: "MURANG'A EAST",
            county_id: 21,
            county: 'MURANGA',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a55',
            },
            subcounty_id: 140,
            name: 'KANGEMA',
            county_id: 21,
            county: 'MURANGA',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a56',
            },
            subcounty_id: 141,
            name: 'MATHIOYA',
            county_id: 21,
            county: 'MURANGA',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a57',
            },
            subcounty_id: 142,
            name: 'KAHURO',
            county_id: 21,
            county: 'MURANGA',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a58',
            },
            subcounty_id: 143,
            name: "MURANG'A SOUTH",
            county_id: 21,
            county: 'MURANGA',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a59',
            },
            subcounty_id: 144,
            name: 'GATANGA',
            county_id: 21,
            county: 'MURANGA',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a5a',
            },
            subcounty_id: 145,
            name: 'KIGUMO',
            county_id: 21,
            county: 'MURANGA',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a5b',
            },
            subcounty_id: 146,
            name: 'KANDARA',
            county_id: 21,
            county: 'MURANGA',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a5c',
            },
            subcounty_id: 324,
            name: 'DAGORETTI',
            county_id: 47,
            county: 'NAIROBI',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a5d',
            },
            subcounty_id: 325,
            name: 'EMBAKASI',
            county_id: 47,
            county: 'NAIROBI',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a5e',
            },
            subcounty_id: 326,
            name: 'KAMUKUNJI',
            county_id: 47,
            county: 'NAIROBI',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a5f',
            },
            subcounty_id: 327,
            name: 'KASARANI',
            county_id: 47,
            county: 'NAIROBI',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a60',
            },
            subcounty_id: 328,
            name: 'KIBRA',
            county_id: 47,
            county: 'NAIROBI',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a61',
            },
            subcounty_id: 329,
            name: "LANG'ATA",
            county_id: 47,
            county: 'NAIROBI',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a62',
            },
            subcounty_id: 330,
            name: 'MAKADARA',
            county_id: 47,
            county: 'NAIROBI',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a63',
            },
            subcounty_id: 331,
            name: 'MATHARE',
            county_id: 47,
            county: 'NAIROBI',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a64',
            },
            subcounty_id: 332,
            name: 'NJIRU',
            county_id: 47,
            county: 'NAIROBI',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a65',
            },
            subcounty_id: 333,
            name: 'STAREHE',
            county_id: 47,
            county: 'NAIROBI',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a66',
            },
            subcounty_id: 334,
            name: 'WESTLANDS',
            county_id: 47,
            county: 'NAIROBI',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a67',
            },
            subcounty_id: 209,
            name: 'GILGIL',
            county_id: 32,
            county: 'NAKURU',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a68',
            },
            subcounty_id: 210,
            name: 'KURESOI NORTH',
            county_id: 32,
            county: 'NAKURU',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a69',
            },
            subcounty_id: 211,
            name: 'KURESOI SOUTH',
            county_id: 32,
            county: 'NAKURU',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a6a',
            },
            subcounty_id: 212,
            name: 'MOLO',
            county_id: 32,
            county: 'NAKURU',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a6b',
            },
            subcounty_id: 213,
            name: 'NAIVASHA',
            county_id: 32,
            county: 'NAKURU',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a6c',
            },
            subcounty_id: 214,
            name: 'NAKURU EAST',
            county_id: 32,
            county: 'NAKURU',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a6d',
            },
            subcounty_id: 215,
            name: 'Bahati',
            county_id: 32,
            county: 'NAKURU',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a6e',
            },
            subcounty_id: 216,
            name: 'NAKURU WEST',
            county_id: 32,
            county: 'NAKURU',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a6f',
            },
            subcounty_id: 217,
            name: 'NJORO',
            county_id: 32,
            county: 'NAKURU',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a70',
            },
            subcounty_id: 218,
            name: 'RONGAI',
            county_id: 32,
            county: 'NAKURU',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a71',
            },
            subcounty_id: 219,
            name: 'SUBUKIA',
            county_id: 32,
            county: 'NAKURU',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a72',
            },
            subcounty_id: 190,
            name: 'CHESUMEI',
            county_id: 29,
            county: 'NANDI',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a73',
            },
            subcounty_id: 191,
            name: 'EMGWEN',
            county_id: 29,
            county: 'NANDI',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a74',
            },
            subcounty_id: 192,
            name: 'NANDI HILLS',
            county_id: 29,
            county: 'NANDI',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a75',
            },
            subcounty_id: 193,
            name: 'MOSOP',
            county_id: 29,
            county: 'NANDI',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a76',
            },
            subcounty_id: 194,
            name: 'ALDAI',
            county_id: 29,
            county: 'NANDI',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a77',
            },
            subcounty_id: 195,
            name: 'TINDERET',
            county_id: 29,
            county: 'NANDI',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a78',
            },
            subcounty_id: 220,
            name: 'NAROK EAST',
            county_id: 33,
            county: 'NAROK',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a79',
            },
            subcounty_id: 221,
            name: 'NAROK NORTH',
            county_id: 33,
            county: 'NAROK',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a7a',
            },
            subcounty_id: 222,
            name: 'NAROK SOUTH',
            county_id: 33,
            county: 'NAROK',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a7b',
            },
            subcounty_id: 223,
            name: 'NAROK WEST',
            county_id: 33,
            county: 'NAROK',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a7c',
            },
            subcounty_id: 224,
            name: 'TRANS MARA EAST',
            county_id: 33,
            county: 'NAROK',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a7d',
            },
            subcounty_id: 225,
            name: 'TRANS MARA WEST',
            county_id: 33,
            county: 'NAROK',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a7e',
            },
            subcounty_id: 319,
            name: 'BORABU',
            county_id: 46,
            county: 'NYAMIRA',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a7f',
            },
            subcounty_id: 320,
            name: 'MANGA',
            county_id: 46,
            county: 'NYAMIRA',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a80',
            },
            subcounty_id: 321,
            name: 'MASABA NORTH',
            county_id: 46,
            county: 'NYAMIRA',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a81',
            },
            subcounty_id: 322,
            name: 'NYAMIRA NORTH',
            county_id: 46,
            county: 'NYAMIRA',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a82',
            },
            subcounty_id: 323,
            name: 'NYAMIRA SOUTH',
            county_id: 46,
            county: 'NYAMIRA',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a83',
            },
            subcounty_id: 119,
            name: 'KINANGOP',
            county_id: 18,
            county: 'NYANDARUA',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a84',
            },
            subcounty_id: 121,
            name: 'OLKALOU',
            county_id: 18,
            county: 'NYANDARUA',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a85',
            },
            subcounty_id: 122,
            name: 'KIPIPIRI',
            county_id: 18,
            county: 'NYANDARUA',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a86',
            },
            subcounty_id: 124,
            name: 'OLJOROROK',
            county_id: 18,
            county: 'NYANDARUA',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a87',
            },
            subcounty_id: 125,
            name: 'NDARAGWA',
            county_id: 18,
            county: 'NYANDARUA',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a88',
            },
            subcounty_id: 1802,
            name: 'Mirangine',
            county_id: 18,
            county: 'NYANDARUA',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a89',
            },
            subcounty_id: 1805,
            name: 'Nyandarua Central',
            county_id: 18,
            county: 'NYANDARUA',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a8a',
            },
            subcounty_id: 126,
            name: 'TETU',
            county_id: 19,
            county: 'NYERI',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a8b',
            },
            subcounty_id: 127,
            name: 'KIENI EAST',
            county_id: 19,
            county: 'NYERI',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a8c',
            },
            subcounty_id: 128,
            name: 'KIENI WEST',
            county_id: 19,
            county: 'NYERI',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a8d',
            },
            subcounty_id: 129,
            name: 'MATHIRA EAST',
            county_id: 19,
            county: 'NYERI',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a8e',
            },
            subcounty_id: 130,
            name: 'MATHIRA WEST',
            county_id: 19,
            county: 'NYERI',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a8f',
            },
            subcounty_id: 131,
            name: 'NYERI SOUTH',
            county_id: 19,
            county: 'NYERI',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a90',
            },
            subcounty_id: 132,
            name: 'MUKURWE-INI',
            county_id: 19,
            county: 'NYERI',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a91',
            },
            subcounty_id: 133,
            name: 'NYERI CENTRAL',
            county_id: 19,
            county: 'NYERI',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a92',
            },
            subcounty_id: 172,
            name: 'SAMBURU CENTRAL',
            county_id: 25,
            county: 'SAMBURU',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a93',
            },
            subcounty_id: 173,
            name: 'SAMBURU EAST',
            county_id: 25,
            county: 'SAMBURU',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a94',
            },
            subcounty_id: 174,
            name: 'SAMBURU NORTH',
            county_id: 25,
            county: 'SAMBURU',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a95',
            },
            subcounty_id: 279,
            name: 'Alego Usonga',
            county_id: 41,
            county: 'SIAYA',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a96',
            },
            subcounty_id: 280,
            name: 'GEM',
            county_id: 41,
            county: 'SIAYA',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a97',
            },
            subcounty_id: 281,
            name: 'UGENYA',
            county_id: 41,
            county: 'SIAYA',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a98',
            },
            subcounty_id: 282,
            name: 'UGUNJA',
            county_id: 41,
            county: 'SIAYA',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a99',
            },
            subcounty_id: 283,
            name: 'BONDO',
            county_id: 41,
            county: 'SIAYA',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a9a',
            },
            subcounty_id: 284,
            name: 'RARIEDA',
            county_id: 41,
            county: 'SIAYA',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a9b',
            },
            subcounty_id: 26,
            name: 'MWATATE',
            county_id: 6,
            county: 'TAITA TAVETA',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a9c',
            },
            subcounty_id: 27,
            name: 'TAITA',
            county_id: 6,
            county: 'TAITA TAVETA',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a9d',
            },
            subcounty_id: 28,
            name: 'TAVETA',
            county_id: 6,
            county: 'TAITA TAVETA',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a9e',
            },
            subcounty_id: 29,
            name: 'VOI',
            county_id: 6,
            county: 'TAITA TAVETA',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45a9f',
            },
            subcounty_id: 21,
            name: 'TANA DELTA',
            county_id: 4,
            county: 'TANA RIVER',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45aa0',
            },
            subcounty_id: 22,
            name: 'TANA NORTH',
            county_id: 4,
            county: 'TANA RIVER',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45aa1',
            },
            subcounty_id: 23,
            name: 'TANA RIVER',
            county_id: 4,
            county: 'TANA RIVER',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45aa2',
            },
            subcounty_id: 73,
            name: "IGAMBANG'OMBE",
            county_id: 13,
            county: 'THARAKA-NITHI',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45aa3',
            },
            subcounty_id: 74,
            name: 'MAARA',
            county_id: 13,
            county: 'THARAKA-NITHI',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45aa4',
            },
            subcounty_id: 75,
            name: 'MERU SOUTH',
            county_id: 13,
            county: 'THARAKA-NITHI',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45aa5',
            },
            subcounty_id: 76,
            name: 'THARAKA NORTH',
            county_id: 13,
            county: 'THARAKA-NITHI',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45aa6',
            },
            subcounty_id: 77,
            name: 'THARAKA SOUTH',
            county_id: 13,
            county: 'THARAKA-NITHI',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45aa7',
            },
            subcounty_id: 175,
            name: 'TRANS NZOIA WEST',
            county_id: 26,
            county: 'TRANSZOIA',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45aa8',
            },
            subcounty_id: 176,
            name: 'TRANS NZOIA EAST',
            county_id: 26,
            county: 'TRANSZOIA',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45aa9',
            },
            subcounty_id: 177,
            name: 'KWANZA',
            county_id: 26,
            county: 'TRANSZOIA',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45aaa',
            },
            subcounty_id: 178,
            name: 'ENDEBESS',
            county_id: 26,
            county: 'TRANSZOIA',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45aab',
            },
            subcounty_id: 179,
            name: 'KIMININI',
            county_id: 26,
            county: 'TRANSZOIA',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45aac',
            },
            subcounty_id: 160,
            name: 'KIBISH',
            county_id: 23,
            county: 'TURKANA',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45aad',
            },
            subcounty_id: 161,
            name: 'LOIMA',
            county_id: 23,
            county: 'TURKANA',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45aae',
            },
            subcounty_id: 162,
            name: 'TURKANA CENTRAL',
            county_id: 23,
            county: 'TURKANA',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45aaf',
            },
            subcounty_id: 163,
            name: 'TURKANA EAST',
            county_id: 23,
            county: 'TURKANA',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45ab0',
            },
            subcounty_id: 164,
            name: 'TURKANA NORTH',
            county_id: 23,
            county: 'TURKANA',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45ab1',
            },
            subcounty_id: 165,
            name: 'TURKANA SOUTH',
            county_id: 23,
            county: 'TURKANA',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45ab2',
            },
            subcounty_id: 166,
            name: 'TURKANA WEST',
            county_id: 23,
            county: 'TURKANA',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45ab3',
            },
            subcounty_id: 180,
            name: 'AINABKOI',
            county_id: 27,
            county: 'UASIN GISHU',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45ab4',
            },
            subcounty_id: 181,
            name: 'KAPSERET',
            county_id: 27,
            county: 'UASIN GISHU',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45ab5',
            },
            subcounty_id: 182,
            name: 'KESSES',
            county_id: 27,
            county: 'UASIN GISHU',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45ab6',
            },
            subcounty_id: 183,
            name: 'MOIBEN',
            county_id: 27,
            county: 'UASIN GISHU',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45ab7',
            },
            subcounty_id: 184,
            name: 'SOY',
            county_id: 27,
            county: 'UASIN GISHU',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45ab8',
            },
            subcounty_id: 185,
            name: 'TURBO',
            county_id: 27,
            county: 'UASIN GISHU',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45ab9',
            },
            subcounty_id: 256,
            name: 'EMUHAYA',
            county_id: 38,
            county: 'VIHIGA',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45aba',
            },
            subcounty_id: 257,
            name: 'VIHIGA',
            county_id: 38,
            county: 'VIHIGA',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45abb',
            },
            subcounty_id: 258,
            name: 'SABATIA',
            county_id: 38,
            county: 'VIHIGA',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45abc',
            },
            subcounty_id: 259,
            name: 'LUANDA',
            county_id: 38,
            county: 'VIHIGA',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45abd',
            },
            subcounty_id: 260,
            name: 'HAMISI',
            county_id: 38,
            county: 'VIHIGA',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45abe',
            },
            subcounty_id: 37,
            name: 'BUNA',
            county_id: 8,
            county: 'WAJIR',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45abf',
            },
            subcounty_id: 38,
            name: 'ELDAS',
            county_id: 8,
            county: 'WAJIR',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45ac0',
            },
            subcounty_id: 39,
            name: 'HABASWEIN',
            county_id: 8,
            county: 'WAJIR',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45ac1',
            },
            subcounty_id: 40,
            name: 'TARBAJ',
            county_id: 8,
            county: 'WAJIR',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45ac2',
            },
            subcounty_id: 41,
            name: 'WAJIR EAST',
            county_id: 8,
            county: 'WAJIR',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45ac3',
            },
            subcounty_id: 42,
            name: 'WAJIR NORTH',
            county_id: 8,
            county: 'WAJIR',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45ac4',
            },
            subcounty_id: 43,
            name: 'WAJIR SOUTH',
            county_id: 8,
            county: 'WAJIR',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45ac5',
            },
            subcounty_id: 44,
            name: 'WAJIR WEST',
            county_id: 8,
            county: 'WAJIR',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45ac6',
            },
            subcounty_id: 167,
            name: 'KIPKOMO',
            county_id: 24,
            county: 'WEST POKOT',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45ac7',
            },
            subcounty_id: 168,
            name: 'POKOT CENTRAL',
            county_id: 24,
            county: 'WEST POKOT',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45ac8',
            },
            subcounty_id: 169,
            name: 'POKOT NORTH',
            county_id: 24,
            county: 'WEST POKOT',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45ac9',
            },
            subcounty_id: 170,
            name: 'POKOT SOUTH',
            county_id: 24,
            county: 'WEST POKOT',
          },
          {
            _id: {
              $oid: '6734b3255b3e453357f45aca',
            },
            subcounty_id: 171,
            name: 'WEST POKOT',
            county_id: 24,
            county: 'WEST POKOT',
          },
        ],
      },
      {
        type: 'select3',
        label: 'ward',
        value: null,
        // required: true,
        name: 'ward',
        disabled: true,
        options: [
          {
            _id: {
              $oid: '6734b1215b3e453357f44d38',
            },
            ward_id: 841,
            name: 'EWALEL/CHAPCHAP',
            subcounty_id: 196,
            subcounty: 'BARINGO CENTRAL',
            county_id: 30,
            county: 'BARINGO',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44d39',
            },
            ward_id: 839,
            name: 'KABARNET',
            subcounty_id: 196,
            subcounty: 'BARINGO CENTRAL',
            county_id: 30,
            county: 'BARINGO',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44d3a',
            },
            ward_id: 842,
            name: 'KAPROPITA',
            subcounty_id: 196,
            subcounty: 'BARINGO CENTRAL',
            county_id: 30,
            county: 'BARINGO',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44d3b',
            },
            ward_id: 778,
            name: 'SACHO',
            subcounty_id: 196,
            subcounty: 'BARINGO CENTRAL',
            county_id: 30,
            county: 'BARINGO',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44d3c',
            },
            ward_id: 840,
            name: 'TENGES',
            subcounty_id: 196,
            subcounty: 'BARINGO CENTRAL',
            county_id: 30,
            county: 'BARINGO',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44d3d',
            },
            ward_id: 838,
            name: 'BARTABWA',
            subcounty_id: 197,
            subcounty: 'BARINGO NORTH',
            county_id: 30,
            county: 'BARINGO',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44d3e',
            },
            ward_id: 834,
            name: 'BARWESSA',
            subcounty_id: 197,
            subcounty: 'BARINGO NORTH',
            county_id: 30,
            county: 'BARINGO',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44d3f',
            },
            ward_id: 835,
            name: 'KABARTONJO',
            subcounty_id: 197,
            subcounty: 'BARINGO NORTH',
            county_id: 30,
            county: 'BARINGO',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44d40',
            },
            ward_id: 837,
            name: 'SAIMO/SOI',
            subcounty_id: 197,
            subcounty: 'BARINGO NORTH',
            county_id: 30,
            county: 'BARINGO',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44d41',
            },
            ward_id: 836,
            name: 'SAIMOI/KIPSARAMAN',
            subcounty_id: 197,
            subcounty: 'BARINGO NORTH',
            county_id: 30,
            county: 'BARINGO',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44d42',
            },
            ward_id: 1112,
            name: 'Kolowa',
            subcounty_id: 198,
            subcounty: 'EAST POKOT',
            county_id: 30,
            county: 'BARINGO',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44d43',
            },
            ward_id: 1113,
            name: 'Ribkwo',
            subcounty_id: 198,
            subcounty: 'EAST POKOT',
            county_id: 30,
            county: 'BARINGO',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44d44',
            },
            ward_id: 1111,
            name: 'Tirioko',
            subcounty_id: 198,
            subcounty: 'EAST POKOT',
            county_id: 30,
            county: 'BARINGO',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44d45',
            },
            ward_id: 685,
            name: 'KOIBATEK',
            subcounty_id: 199,
            subcounty: 'KOIBATEK',
            county_id: 30,
            county: 'BARINGO',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44d46',
            },
            ward_id: 680,
            name: 'LEMBUS',
            subcounty_id: 199,
            subcounty: 'KOIBATEK',
            county_id: 30,
            county: 'BARINGO',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44d47',
            },
            ward_id: 681,
            name: 'LEMBUS KWEN',
            subcounty_id: 199,
            subcounty: 'KOIBATEK',
            county_id: 30,
            county: 'BARINGO',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44d48',
            },
            ward_id: 684,
            name: 'LEMBUS/PERKERRA',
            subcounty_id: 199,
            subcounty: 'KOIBATEK',
            county_id: 30,
            county: 'BARINGO',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44d49',
            },
            ward_id: 683,
            name: 'MUMBERES/MAJI MAZURI',
            subcounty_id: 199,
            subcounty: 'KOIBATEK',
            county_id: 30,
            county: 'BARINGO',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44d4a',
            },
            ward_id: 682,
            name: 'RAVINE',
            subcounty_id: 199,
            subcounty: 'KOIBATEK',
            county_id: 30,
            county: 'BARINGO',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44d4b',
            },
            ward_id: 844,
            name: 'IICHAMUS',
            subcounty_id: 200,
            subcounty: 'MARIGAT',
            county_id: 30,
            county: 'BARINGO',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44d4c',
            },
            ward_id: 843,
            name: 'MARIGAT',
            subcounty_id: 200,
            subcounty: 'MARIGAT',
            county_id: 30,
            county: 'BARINGO',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44d4d',
            },
            ward_id: 845,
            name: 'MOCHONGOI',
            subcounty_id: 200,
            subcounty: 'MARIGAT',
            county_id: 30,
            county: 'BARINGO',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44d4e',
            },
            ward_id: 779,
            name: 'MUKUTANI',
            subcounty_id: 200,
            subcounty: 'MARIGAT',
            county_id: 30,
            county: 'BARINGO',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44d4f',
            },
            ward_id: 678,
            name: 'EMINING',
            subcounty_id: 201,
            subcounty: 'MOGOTIO',
            county_id: 30,
            county: 'BARINGO',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44d50',
            },
            ward_id: 679,
            name: 'KISANANA',
            subcounty_id: 201,
            subcounty: 'MOGOTIO',
            county_id: 30,
            county: 'BARINGO',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44d51',
            },
            ward_id: 677,
            name: 'MOGOTIO',
            subcounty_id: 201,
            subcounty: 'MOGOTIO',
            county_id: 30,
            county: 'BARINGO',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44d52',
            },
            ward_id: 1118,
            name: 'Churo/Amaya',
            subcounty_id: 202,
            subcounty: 'TIATY EAST',
            county_id: 30,
            county: 'BARINGO',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44d53',
            },
            ward_id: 1116,
            name: 'Loiyamorock',
            subcounty_id: 202,
            subcounty: 'TIATY EAST',
            county_id: 30,
            county: 'BARINGO',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44d54',
            },
            ward_id: 1115,
            name: 'Silale',
            subcounty_id: 202,
            subcounty: 'TIATY EAST',
            county_id: 30,
            county: 'BARINGO',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44d55',
            },
            ward_id: 1117,
            name: 'Tangulbei/Korossi',
            subcounty_id: 202,
            subcounty: 'TIATY EAST',
            county_id: 30,
            county: 'BARINGO',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44d56',
            },
            ward_id: 1114,
            name: 'Ilchamus',
            subcounty_id: 203,
            subcounty: 'LAKE BARINGO',
            county_id: 30,
            county: 'BARINGO',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44d57',
            },
            ward_id: 939,
            name: 'CHEMANER',
            subcounty_id: 238,
            subcounty: 'BOMET EAST',
            county_id: 36,
            county: 'BOMET',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44d58',
            },
            ward_id: 936,
            name: 'KEMBU',
            subcounty_id: 238,
            subcounty: 'BOMET EAST',
            county_id: 36,
            county: 'BOMET',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44d59',
            },
            ward_id: 938,
            name: 'KIPRERES',
            subcounty_id: 238,
            subcounty: 'BOMET EAST',
            county_id: 36,
            county: 'BOMET',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44d5a',
            },
            ward_id: 937,
            name: 'LONGISA',
            subcounty_id: 238,
            subcounty: 'BOMET EAST',
            county_id: 36,
            county: 'BOMET',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44d5b',
            },
            ward_id: 935,
            name: 'MERIGI',
            subcounty_id: 238,
            subcounty: 'BOMET EAST',
            county_id: 36,
            county: 'BOMET',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44d5c',
            },
            ward_id: 933,
            name: 'CHEBUNYO',
            subcounty_id: 239,
            subcounty: 'CHEPALUNGU',
            county_id: 36,
            county: 'BOMET',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44d5d',
            },
            ward_id: 930,
            name: "KONG'ASIS",
            subcounty_id: 239,
            subcounty: 'CHEPALUNGU',
            county_id: 36,
            county: 'BOMET',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44d5e',
            },
            ward_id: 931,
            name: 'NYANGORES',
            subcounty_id: 239,
            subcounty: 'CHEPALUNGU',
            county_id: 36,
            county: 'BOMET',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44d5f',
            },
            ward_id: 932,
            name: 'SIGOR',
            subcounty_id: 239,
            subcounty: 'CHEPALUNGU',
            county_id: 36,
            county: 'BOMET',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44d60',
            },
            ward_id: 934,
            name: 'SIONGIROI',
            subcounty_id: 239,
            subcounty: 'CHEPALUNGU',
            county_id: 36,
            county: 'BOMET',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44d61',
            },
            ward_id: 569,
            name: 'BOITO',
            subcounty_id: 240,
            subcounty: 'KONOIN',
            county_id: 36,
            county: 'BOMET',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44d62',
            },
            ward_id: 945,
            name: 'CHEPCHABAS',
            subcounty_id: 240,
            subcounty: 'KONOIN',
            county_id: 36,
            county: 'BOMET',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44d63',
            },
            ward_id: 570,
            name: 'EMBOMOS',
            subcounty_id: 240,
            subcounty: 'KONOIN',
            county_id: 36,
            county: 'BOMET',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44d64',
            },
            ward_id: 567,
            name: 'KIMULOT',
            subcounty_id: 240,
            subcounty: 'KONOIN',
            county_id: 36,
            county: 'BOMET',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44d65',
            },
            ward_id: 568,
            name: 'MOGOGOSIEK',
            subcounty_id: 240,
            subcounty: 'KONOIN',
            county_id: 36,
            county: 'BOMET',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44d66',
            },
            ward_id: 926,
            name: 'CHEMAGEL',
            subcounty_id: 241,
            subcounty: 'SOTIK',
            county_id: 36,
            county: 'BOMET',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44d67',
            },
            ward_id: 928,
            name: 'KAPLETUNDO',
            subcounty_id: 241,
            subcounty: 'SOTIK',
            county_id: 36,
            county: 'BOMET',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44d68',
            },
            ward_id: 927,
            name: 'KIPSONOI',
            subcounty_id: 241,
            subcounty: 'SOTIK',
            county_id: 36,
            county: 'BOMET',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44d69',
            },
            ward_id: 925,
            name: 'NDANAI/ABOSI',
            subcounty_id: 241,
            subcounty: 'SOTIK',
            county_id: 36,
            county: 'BOMET',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44d6a',
            },
            ward_id: 929,
            name: 'RONGENA/MANARET',
            subcounty_id: 241,
            subcounty: 'SOTIK',
            county_id: 36,
            county: 'BOMET',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44d6b',
            },
            ward_id: 943,
            name: 'CHESOEN',
            subcounty_id: 242,
            subcounty: 'BOMET CENTRAL',
            county_id: 36,
            county: 'BOMET',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44d6c',
            },
            ward_id: 944,
            name: 'MUTARAKWA',
            subcounty_id: 242,
            subcounty: 'BOMET CENTRAL',
            county_id: 36,
            county: 'BOMET',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44d6d',
            },
            ward_id: 941,
            name: 'NDARAWETA',
            subcounty_id: 242,
            subcounty: 'BOMET CENTRAL',
            county_id: 36,
            county: 'BOMET',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44d6e',
            },
            ward_id: 940,
            name: 'SILIBWET TOWNSHIP',
            subcounty_id: 242,
            subcounty: 'BOMET CENTRAL',
            county_id: 36,
            county: 'BOMET',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44d6f',
            },
            ward_id: 942,
            name: 'SINGORWET',
            subcounty_id: 242,
            subcounty: 'BOMET CENTRAL',
            county_id: 36,
            county: 'BOMET',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44d70',
            },
            ward_id: 261,
            name: 'BUMULA',
            subcounty_id: 261,
            subcounty: 'BUMULA',
            county_id: 39,
            county: 'BUNGOMA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44d71',
            },
            ward_id: 62,
            name: 'KABULA',
            subcounty_id: 261,
            subcounty: 'BUMULA',
            county_id: 39,
            county: 'BUNGOMA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44d72',
            },
            ward_id: 262,
            name: 'KHASOKO',
            subcounty_id: 261,
            subcounty: 'BUMULA',
            county_id: 39,
            county: 'BUNGOMA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44d73',
            },
            ward_id: 63,
            name: 'KIMAETI',
            subcounty_id: 261,
            subcounty: 'BUMULA',
            county_id: 39,
            county: 'BUNGOMA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44d74',
            },
            ward_id: 64,
            name: 'SIBOTI',
            subcounty_id: 261,
            subcounty: 'BUMULA',
            county_id: 39,
            county: 'BUNGOMA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44d75',
            },
            ward_id: 246,
            name: 'SOUTH BUKUSU',
            subcounty_id: 261,
            subcounty: 'BUMULA',
            county_id: 39,
            county: 'BUNGOMA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44d76',
            },
            ward_id: 265,
            name: 'WEST BUKUSU',
            subcounty_id: 261,
            subcounty: 'BUMULA',
            county_id: 39,
            county: 'BUNGOMA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44d77',
            },
            ward_id: 1121,
            name: 'Bwake/Luuya',
            subcounty_id: 262,
            subcounty: 'BUNGOMA CENTRAL',
            county_id: 39,
            county: 'BUNGOMA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44d78',
            },
            ward_id: 1119,
            name: 'Kabuchai/Chwele',
            subcounty_id: 262,
            subcounty: 'BUNGOMA CENTRAL',
            county_id: 39,
            county: 'BUNGOMA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44d79',
            },
            ward_id: 1122,
            name: 'Mukuyuni',
            subcounty_id: 262,
            subcounty: 'BUNGOMA CENTRAL',
            county_id: 39,
            county: 'BUNGOMA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44d7a',
            },
            ward_id: 1120,
            name: 'West Nalondo',
            subcounty_id: 262,
            subcounty: 'BUNGOMA CENTRAL',
            county_id: 39,
            county: 'BUNGOMA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44d7b',
            },
            ward_id: 1125,
            name: 'Maraka',
            subcounty_id: 263,
            subcounty: 'BUNGOMA EAST',
            county_id: 39,
            county: 'BUNGOMA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44d7c',
            },
            ward_id: 1123,
            name: 'Mihuu',
            subcounty_id: 263,
            subcounty: 'BUNGOMA EAST',
            county_id: 39,
            county: 'BUNGOMA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44d7d',
            },
            ward_id: 1124,
            name: 'Ndivisi',
            subcounty_id: 263,
            subcounty: 'BUNGOMA EAST',
            county_id: 39,
            county: 'BUNGOMA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44d7e',
            },
            ward_id: 1126,
            name: 'Mbakalo',
            subcounty_id: 264,
            subcounty: 'BUNGOMA NORTH',
            county_id: 39,
            county: 'BUNGOMA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44d7f',
            },
            ward_id: 1128,
            name: 'Milima',
            subcounty_id: 264,
            subcounty: 'BUNGOMA NORTH',
            county_id: 39,
            county: 'BUNGOMA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44d80',
            },
            ward_id: 1127,
            name: 'Naitiri/Kabuyefwe',
            subcounty_id: 264,
            subcounty: 'BUNGOMA NORTH',
            county_id: 39,
            county: 'BUNGOMA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44d81',
            },
            ward_id: 1130,
            name: 'Bukembe East',
            subcounty_id: 265,
            subcounty: 'BUNGOMA SOUTH',
            county_id: 39,
            county: 'BUNGOMA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44d82',
            },
            ward_id: 1129,
            name: 'Bukembe West',
            subcounty_id: 265,
            subcounty: 'BUNGOMA SOUTH',
            county_id: 39,
            county: 'BUNGOMA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44d83',
            },
            ward_id: 1132,
            name: 'Khalaba',
            subcounty_id: 265,
            subcounty: 'BUNGOMA SOUTH',
            county_id: 39,
            county: 'BUNGOMA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44d84',
            },
            ward_id: 1135,
            name: 'Marakaru/Tuuti',
            subcounty_id: 265,
            subcounty: 'BUNGOMA SOUTH',
            county_id: 39,
            county: 'BUNGOMA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44d85',
            },
            ward_id: 1133,
            name: 'Musikoma',
            subcounty_id: 265,
            subcounty: 'BUNGOMA SOUTH',
            county_id: 39,
            county: 'BUNGOMA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44d86',
            },
            ward_id: 1134,
            name: "Sang'alo East",
            subcounty_id: 265,
            subcounty: 'BUNGOMA SOUTH',
            county_id: 39,
            county: 'BUNGOMA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44d87',
            },
            ward_id: 1136,
            name: "Sang'alo West",
            subcounty_id: 265,
            subcounty: 'BUNGOMA SOUTH',
            county_id: 39,
            county: 'BUNGOMA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44d88',
            },
            ward_id: 1131,
            name: 'Township',
            subcounty_id: 265,
            subcounty: 'BUNGOMA SOUTH',
            county_id: 39,
            county: 'BUNGOMA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44d89',
            },
            ward_id: 60,
            name: 'CHEPTAIS',
            subcounty_id: 266,
            subcounty: 'CHEPTAIS',
            county_id: 39,
            county: 'BUNGOMA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44d8a',
            },
            ward_id: 194,
            name: 'CHEPYUK',
            subcounty_id: 266,
            subcounty: 'CHEPTAIS',
            county_id: 39,
            county: 'BUNGOMA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44d8b',
            },
            ward_id: 193,
            name: 'CHESIKAKI',
            subcounty_id: 266,
            subcounty: 'CHEPTAIS',
            county_id: 39,
            county: 'BUNGOMA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44d8c',
            },
            ward_id: 61,
            name: 'KAKATENY',
            subcounty_id: 266,
            subcounty: 'CHEPTAIS',
            county_id: 39,
            county: 'BUNGOMA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44d8d',
            },
            ward_id: 69,
            name: 'KAMUKUYWA',
            subcounty_id: 267,
            subcounty: 'KIMILILI',
            county_id: 39,
            county: 'BUNGOMA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44d8e',
            },
            ward_id: 66,
            name: 'KIBINGEI',
            subcounty_id: 267,
            subcounty: 'KIMILILI',
            county_id: 39,
            county: 'BUNGOMA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44d8f',
            },
            ward_id: 67,
            name: 'KIMILILI',
            subcounty_id: 267,
            subcounty: 'KIMILILI',
            county_id: 39,
            county: 'BUNGOMA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44d90',
            },
            ward_id: 68,
            name: 'MAENI',
            subcounty_id: 267,
            subcounty: 'KIMILILI',
            county_id: 39,
            county: 'BUNGOMA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44d91',
            },
            ward_id: 1139,
            name: 'Lwandanyi',
            subcounty_id: 268,
            subcounty: 'BUNGOMA WEST',
            county_id: 39,
            county: 'BUNGOMA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44d92',
            },
            ward_id: 1138,
            name: 'Malakisi/South Kulisiru',
            subcounty_id: 268,
            subcounty: 'BUNGOMA WEST',
            county_id: 39,
            county: 'BUNGOMA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44d93',
            },
            ward_id: 1137,
            name: 'Namwela',
            subcounty_id: 268,
            subcounty: 'BUNGOMA WEST',
            county_id: 39,
            county: 'BUNGOMA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44d94',
            },
            ward_id: 70,
            name: 'MBAKALO',
            subcounty_id: 269,
            subcounty: 'TONGAREN',
            county_id: 39,
            county: 'BUNGOMA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44d95',
            },
            ward_id: 72,
            name: 'MILIMA',
            subcounty_id: 269,
            subcounty: 'TONGAREN',
            county_id: 39,
            county: 'BUNGOMA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44d96',
            },
            ward_id: 71,
            name: 'NAITIRI/KABUYEFWE',
            subcounty_id: 269,
            subcounty: 'TONGAREN',
            county_id: 39,
            county: 'BUNGOMA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44d97',
            },
            ward_id: 73,
            name: 'NDALU/ TABANI',
            subcounty_id: 269,
            subcounty: 'TONGAREN',
            county_id: 39,
            county: 'BUNGOMA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44d98',
            },
            ward_id: 75,
            name: 'SOYSAMBU/ MITUA',
            subcounty_id: 269,
            subcounty: 'TONGAREN',
            county_id: 39,
            county: 'BUNGOMA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44d99',
            },
            ward_id: 74,
            name: 'TONGAREN',
            subcounty_id: 269,
            subcounty: 'TONGAREN',
            county_id: 39,
            county: 'BUNGOMA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44d9a',
            },
            ward_id: 65,
            name: 'BOKOLI',
            subcounty_id: 270,
            subcounty: 'WEBUYE WEST',
            county_id: 39,
            county: 'BUNGOMA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44d9b',
            },
            ward_id: 268,
            name: 'MATULO',
            subcounty_id: 270,
            subcounty: 'WEBUYE WEST',
            county_id: 39,
            county: 'BUNGOMA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44d9c',
            },
            ward_id: 266,
            name: 'MISIKHU',
            subcounty_id: 270,
            subcounty: 'WEBUYE WEST',
            county_id: 39,
            county: 'BUNGOMA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44d9d',
            },
            ward_id: 267,
            name: 'SITIKHO',
            subcounty_id: 270,
            subcounty: 'WEBUYE WEST',
            county_id: 39,
            county: 'BUNGOMA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44d9e',
            },
            ward_id: 1142,
            name: 'Elgon',
            subcounty_id: 271,
            subcounty: 'MT ELGON FOREST',
            county_id: 39,
            county: 'BUNGOMA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44d9f',
            },
            ward_id: 1140,
            name: 'Kapkateny',
            subcounty_id: 271,
            subcounty: 'MT ELGON FOREST',
            county_id: 39,
            county: 'BUNGOMA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44da0',
            },
            ward_id: 1141,
            name: 'Kaptama',
            subcounty_id: 271,
            subcounty: 'MT ELGON FOREST',
            county_id: 39,
            county: 'BUNGOMA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44da1',
            },
            ward_id: 410,
            name: 'BUNYALA CENTRAL',
            subcounty_id: 272,
            subcounty: 'BUNYALA',
            county_id: 40,
            county: 'BUSIA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44da2',
            },
            ward_id: 421,
            name: 'BUNYALA NORTH',
            subcounty_id: 272,
            subcounty: 'BUNYALA',
            county_id: 40,
            county: 'BUSIA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44da3',
            },
            ward_id: 423,
            name: 'BUNYALA SOUTH',
            subcounty_id: 272,
            subcounty: 'BUNYALA',
            county_id: 40,
            county: 'BUSIA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44da4',
            },
            ward_id: 422,
            name: 'BUNYALA WEST',
            subcounty_id: 272,
            subcounty: 'BUNYALA',
            county_id: 40,
            county: 'BUSIA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44da5',
            },
            ward_id: 1070,
            name: 'BUKHAYO WEST',
            subcounty_id: 273,
            subcounty: 'BUSIA',
            county_id: 40,
            county: 'BUSIA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44da6',
            },
            ward_id: 1068,
            name: 'BURUMBA',
            subcounty_id: 273,
            subcounty: 'BUSIA',
            county_id: 40,
            county: 'BUSIA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44da7',
            },
            ward_id: 1072,
            name: 'BUSIBWABO',
            subcounty_id: 273,
            subcounty: 'BUSIA',
            county_id: 40,
            county: 'BUSIA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44da8',
            },
            ward_id: 1071,
            name: 'MATAYOS SOUTH',
            subcounty_id: 273,
            subcounty: 'BUSIA',
            county_id: 40,
            county: 'BUSIA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44da9',
            },
            ward_id: 1069,
            name: 'MAYENJE',
            subcounty_id: 273,
            subcounty: 'BUSIA',
            county_id: 40,
            county: 'BUSIA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44daa',
            },
            ward_id: 337,
            name: 'ELUGULU',
            subcounty_id: 274,
            subcounty: 'BUTULA',
            county_id: 40,
            county: 'BUSIA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44dab',
            },
            ward_id: 369,
            name: 'KINGANDOLE',
            subcounty_id: 274,
            subcounty: 'BUTULA',
            county_id: 40,
            county: 'BUSIA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44dac',
            },
            ward_id: 409,
            name: 'MARACHI CENTRAL',
            subcounty_id: 274,
            subcounty: 'BUTULA',
            county_id: 40,
            county: 'BUSIA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44dad',
            },
            ward_id: 335,
            name: 'MARACHI EAST',
            subcounty_id: 274,
            subcounty: 'BUTULA',
            county_id: 40,
            county: 'BUSIA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44dae',
            },
            ward_id: 336,
            name: 'MARACHI NORTH',
            subcounty_id: 274,
            subcounty: 'BUTULA',
            county_id: 40,
            county: 'BUSIA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44daf',
            },
            ward_id: 320,
            name: 'MARACHI WEST',
            subcounty_id: 274,
            subcounty: 'BUTULA',
            county_id: 40,
            county: 'BUSIA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44db0',
            },
            ward_id: 199,
            name: 'BUKHAYO CENTRAL',
            subcounty_id: 275,
            subcounty: 'NAMBALE',
            county_id: 40,
            county: 'BUSIA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44db1',
            },
            ward_id: 198,
            name: 'BUKHAYO EAST',
            subcounty_id: 275,
            subcounty: 'NAMBALE',
            county_id: 40,
            county: 'BUSIA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44db2',
            },
            ward_id: 197,
            name: 'BUKHAYO NORTH WALATSI',
            subcounty_id: 275,
            subcounty: 'NAMBALE',
            county_id: 40,
            county: 'BUSIA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44db3',
            },
            ward_id: 196,
            name: 'NAMBALE TOWNSHIP',
            subcounty_id: 275,
            subcounty: 'NAMBALE',
            county_id: 40,
            county: 'BUSIA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44db4',
            },
            ward_id: 340,
            name: "AGENG'A NANGUBA",
            subcounty_id: 276,
            subcounty: 'SAMIA',
            county_id: 40,
            county: 'BUSIA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44db5',
            },
            ward_id: 341,
            name: 'BWIRI',
            subcounty_id: 276,
            subcounty: 'SAMIA',
            county_id: 40,
            county: 'BUSIA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44db6',
            },
            ward_id: 338,
            name: 'NAMBOBOTO NAMBUKU',
            subcounty_id: 276,
            subcounty: 'SAMIA',
            county_id: 40,
            county: 'BUSIA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44db7',
            },
            ward_id: 339,
            name: 'NANGINA',
            subcounty_id: 276,
            subcounty: 'SAMIA',
            county_id: 40,
            county: 'BUSIA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44db8',
            },
            ward_id: 306,
            name: "ANG'URAI EAST",
            subcounty_id: 277,
            subcounty: 'TESO NORTH',
            county_id: 40,
            county: 'BUSIA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44db9',
            },
            ward_id: 305,
            name: "ANG'URAI NORTH",
            subcounty_id: 277,
            subcounty: 'TESO NORTH',
            county_id: 40,
            county: 'BUSIA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44dba',
            },
            ward_id: 304,
            name: "ANG'URAI SOUTH",
            subcounty_id: 277,
            subcounty: 'TESO NORTH',
            county_id: 40,
            county: 'BUSIA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44dbb',
            },
            ward_id: 302,
            name: 'MALABA CENTRAL',
            subcounty_id: 277,
            subcounty: 'TESO NORTH',
            county_id: 40,
            county: 'BUSIA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44dbc',
            },
            ward_id: 303,
            name: 'MALABA NORTH',
            subcounty_id: 277,
            subcounty: 'TESO NORTH',
            county_id: 40,
            county: 'BUSIA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44dbd',
            },
            ward_id: 307,
            name: 'MALABA SOUTH',
            subcounty_id: 277,
            subcounty: 'TESO NORTH',
            county_id: 40,
            county: 'BUSIA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44dbe',
            },
            ward_id: 314,
            name: 'AMUKURA CENTRAL',
            subcounty_id: 278,
            subcounty: 'TESO SOUTH',
            county_id: 40,
            county: 'BUSIA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44dbf',
            },
            ward_id: 312,
            name: 'AMUKURA EAST',
            subcounty_id: 278,
            subcounty: 'TESO SOUTH',
            county_id: 40,
            county: 'BUSIA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44dc0',
            },
            ward_id: 311,
            name: 'AMUKURA WEST',
            subcounty_id: 278,
            subcounty: 'TESO SOUTH',
            county_id: 40,
            county: 'BUSIA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44dc1',
            },
            ward_id: 308,
            name: "ANG'OROM",
            subcounty_id: 278,
            subcounty: 'TESO SOUTH',
            county_id: 40,
            county: 'BUSIA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44dc2',
            },
            ward_id: 310,
            name: 'CHAKOL NORTH',
            subcounty_id: 278,
            subcounty: 'TESO SOUTH',
            county_id: 40,
            county: 'BUSIA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44dc3',
            },
            ward_id: 309,
            name: 'CHAKOL SOUTH',
            subcounty_id: 278,
            subcounty: 'TESO SOUTH',
            county_id: 40,
            county: 'BUSIA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44dc4',
            },
            ward_id: 1011,
            name: 'EMSOO',
            subcounty_id: 186,
            subcounty: 'KEIYO NORTH',
            county_id: 28,
            county: 'ELGEYO MARAKWET',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44dc5',
            },
            ward_id: 1010,
            name: 'KAMARINY',
            subcounty_id: 186,
            subcounty: 'KEIYO NORTH',
            county_id: 28,
            county: 'ELGEYO MARAKWET',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44dc6',
            },
            ward_id: 1013,
            name: 'KAPCHEMUTWA',
            subcounty_id: 186,
            subcounty: 'KEIYO NORTH',
            county_id: 28,
            county: 'ELGEYO MARAKWET',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44dc7',
            },
            ward_id: 1012,
            name: 'TAMBACH',
            subcounty_id: 186,
            subcounty: 'KEIYO NORTH',
            county_id: 28,
            county: 'ELGEYO MARAKWET',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44dc8',
            },
            ward_id: 1015,
            name: 'CHEPKORIO',
            subcounty_id: 187,
            subcounty: 'KEIYO SOUTH',
            county_id: 28,
            county: 'ELGEYO MARAKWET',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44dc9',
            },
            ward_id: 737,
            name: 'KABIEMIT',
            subcounty_id: 187,
            subcounty: 'KEIYO SOUTH',
            county_id: 28,
            county: 'ELGEYO MARAKWET',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44dca',
            },
            ward_id: 1014,
            name: 'KAPTARAKWA',
            subcounty_id: 187,
            subcounty: 'KEIYO SOUTH',
            county_id: 28,
            county: 'ELGEYO MARAKWET',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44dcb',
            },
            ward_id: 1016,
            name: 'METKEI',
            subcounty_id: 187,
            subcounty: 'KEIYO SOUTH',
            county_id: 28,
            county: 'ELGEYO MARAKWET',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44dcc',
            },
            ward_id: 592,
            name: 'SOY NORTH',
            subcounty_id: 187,
            subcounty: 'KEIYO SOUTH',
            county_id: 28,
            county: 'ELGEYO MARAKWET',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44dcd',
            },
            ward_id: 593,
            name: 'SOY SOUTH',
            subcounty_id: 187,
            subcounty: 'KEIYO SOUTH',
            county_id: 28,
            county: 'ELGEYO MARAKWET',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44dce',
            },
            ward_id: 1146,
            name: 'Embobut/Embolot',
            subcounty_id: 188,
            subcounty: 'MARAKWET EAST',
            county_id: 28,
            county: 'ELGEYO MARAKWET',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44dcf',
            },
            ward_id: 1145,
            name: 'Endo',
            subcounty_id: 188,
            subcounty: 'MARAKWET EAST',
            county_id: 28,
            county: 'ELGEYO MARAKWET',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44dd0',
            },
            ward_id: 1143,
            name: 'Kapyego',
            subcounty_id: 188,
            subcounty: 'MARAKWET EAST',
            county_id: 28,
            county: 'ELGEYO MARAKWET',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44dd1',
            },
            ward_id: 1144,
            name: 'Sambirir',
            subcounty_id: 188,
            subcounty: 'MARAKWET EAST',
            county_id: 28,
            county: 'ELGEYO MARAKWET',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44dd2',
            },
            ward_id: 1009,
            name: 'ARROR',
            subcounty_id: 189,
            subcounty: 'MARAKWET WEST',
            county_id: 28,
            county: 'ELGEYO MARAKWET',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44dd3',
            },
            ward_id: 1006,
            name: 'CHERANGANY',
            subcounty_id: 189,
            subcounty: 'MARAKWET WEST',
            county_id: 28,
            county: 'ELGEYO MARAKWET',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44dd4',
            },
            ward_id: 1008,
            name: 'KAPSOWAR',
            subcounty_id: 189,
            subcounty: 'MARAKWET WEST',
            county_id: 28,
            county: 'ELGEYO MARAKWET',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44dd5',
            },
            ward_id: 777,
            name: 'LELAN',
            subcounty_id: 189,
            subcounty: 'MARAKWET WEST',
            county_id: 28,
            county: 'ELGEYO MARAKWET',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44dd6',
            },
            ward_id: 1007,
            name: 'MOIBEN KUSERWO',
            subcounty_id: 189,
            subcounty: 'MARAKWET WEST',
            county_id: 28,
            county: 'ELGEYO MARAKWET',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44dd7',
            },
            ward_id: 1005,
            name: 'SENGWER',
            subcounty_id: 189,
            subcounty: 'MARAKWET WEST',
            county_id: 28,
            county: 'ELGEYO MARAKWET',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44dd8',
            },
            ward_id: 1094,
            name: 'Central Ward',
            subcounty_id: 78,
            subcounty: 'EMBU EAST',
            county_id: 14,
            county: 'EMBU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44dd9',
            },
            ward_id: 1095,
            name: 'Kagaari North',
            subcounty_id: 78,
            subcounty: 'EMBU EAST',
            county_id: 14,
            county: 'EMBU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44dda',
            },
            ward_id: 1093,
            name: 'Kagaari South',
            subcounty_id: 78,
            subcounty: 'EMBU EAST',
            county_id: 14,
            county: 'EMBU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44ddb',
            },
            ward_id: 1096,
            name: 'Kyeni North',
            subcounty_id: 78,
            subcounty: 'EMBU EAST',
            county_id: 14,
            county: 'EMBU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44ddc',
            },
            ward_id: 1097,
            name: 'Kyeni South',
            subcounty_id: 78,
            subcounty: 'EMBU EAST',
            county_id: 14,
            county: 'EMBU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44ddd',
            },
            ward_id: 1046,
            name: 'NGINDA',
            subcounty_id: 79,
            subcounty: 'EMBU NORTH',
            county_id: 14,
            county: 'EMBU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44dde',
            },
            ward_id: 1092,
            name: 'Ruguru/Ngandori',
            subcounty_id: 79,
            subcounty: 'EMBU NORTH',
            county_id: 14,
            county: 'EMBU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44ddf',
            },
            ward_id: 1047,
            name: 'GATURI NORTH',
            subcounty_id: 80,
            subcounty: 'EMBU WEST',
            county_id: 14,
            county: 'EMBU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44de0',
            },
            ward_id: 1091,
            name: 'Gaturi South',
            subcounty_id: 80,
            subcounty: 'EMBU WEST',
            county_id: 14,
            county: 'EMBU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44de1',
            },
            ward_id: 1090,
            name: 'Kirimari',
            subcounty_id: 80,
            subcounty: 'EMBU WEST',
            county_id: 14,
            county: 'EMBU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44de2',
            },
            ward_id: 1406,
            name: 'Kithimu',
            subcounty_id: 80,
            subcounty: 'EMBU WEST',
            county_id: 14,
            county: 'EMBU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44de3',
            },
            ward_id: 1089,
            name: 'Mbeti North',
            subcounty_id: 80,
            subcounty: 'EMBU WEST',
            county_id: 14,
            county: 'EMBU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44de4',
            },
            ward_id: 965,
            name: 'KIAMBERE',
            subcounty_id: 81,
            subcounty: 'MBEERE SOUTH',
            county_id: 14,
            county: 'EMBU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44de5',
            },
            ward_id: 962,
            name: 'MAKIMA',
            subcounty_id: 81,
            subcounty: 'MBEERE SOUTH',
            county_id: 14,
            county: 'EMBU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44de6',
            },
            ward_id: 964,
            name: 'MAVURIA',
            subcounty_id: 81,
            subcounty: 'MBEERE SOUTH',
            county_id: 14,
            county: 'EMBU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44de7',
            },
            ward_id: 963,
            name: 'MBETI SOUTH',
            subcounty_id: 81,
            subcounty: 'MBEERE SOUTH',
            county_id: 14,
            county: 'EMBU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44de8',
            },
            ward_id: 961,
            name: 'MWEA',
            subcounty_id: 81,
            subcounty: 'MBEERE SOUTH',
            county_id: 14,
            county: 'EMBU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44de9',
            },
            ward_id: 580,
            name: 'EVURORE',
            subcounty_id: 82,
            subcounty: 'MBEERE NORTH',
            county_id: 14,
            county: 'EMBU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44dea',
            },
            ward_id: 579,
            name: 'MUMINJI',
            subcounty_id: 82,
            subcounty: 'MBEERE NORTH',
            county_id: 14,
            county: 'EMBU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44deb',
            },
            ward_id: 966,
            name: 'NTHAWA',
            subcounty_id: 82,
            subcounty: 'MBEERE NORTH',
            county_id: 14,
            county: 'EMBU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44dec',
            },
            ward_id: 157,
            name: 'BALAMBALA',
            subcounty_id: 30,
            subcounty: 'BALAMBALA',
            county_id: 7,
            county: 'GARISSA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44ded',
            },
            ward_id: 158,
            name: 'DANYERE',
            subcounty_id: 30,
            subcounty: 'BALAMBALA',
            county_id: 7,
            county: 'GARISSA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44dee',
            },
            ward_id: 159,
            name: 'JARAJARA',
            subcounty_id: 30,
            subcounty: 'BALAMBALA',
            county_id: 7,
            county: 'GARISSA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44def',
            },
            ward_id: 160,
            name: 'SAKA',
            subcounty_id: 30,
            subcounty: 'BALAMBALA',
            county_id: 7,
            county: 'GARISSA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44df0',
            },
            ward_id: 872,
            name: 'ABAKAILE',
            subcounty_id: 31,
            subcounty: 'DADAAB',
            county_id: 7,
            county: 'GARISSA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44df1',
            },
            ward_id: 868,
            name: 'DADAAB',
            subcounty_id: 31,
            subcounty: 'DADAAB',
            county_id: 7,
            county: 'GARISSA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44df2',
            },
            ward_id: 870,
            name: 'DAMAJALE',
            subcounty_id: 31,
            subcounty: 'DADAAB',
            county_id: 7,
            county: 'GARISSA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44df3',
            },
            ward_id: 867,
            name: 'DERTU',
            subcounty_id: 31,
            subcounty: 'DADAAB',
            county_id: 7,
            county: 'GARISSA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44df4',
            },
            ward_id: 869,
            name: 'LABISGALE',
            subcounty_id: 31,
            subcounty: 'DADAAB',
            county_id: 7,
            county: 'GARISSA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44df5',
            },
            ward_id: 871,
            name: 'LIBOI',
            subcounty_id: 31,
            subcounty: 'DADAAB',
            county_id: 7,
            county: 'GARISSA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44df6',
            },
            ward_id: 894,
            name: 'BURA',
            subcounty_id: 32,
            subcounty: 'FAFI',
            county_id: 7,
            county: 'GARISSA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44df7',
            },
            ward_id: 914,
            name: 'DEKAHARIA',
            subcounty_id: 32,
            subcounty: 'FAFI',
            county_id: 7,
            county: 'GARISSA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44df8',
            },
            ward_id: 284,
            name: 'FAFI',
            subcounty_id: 32,
            subcounty: 'FAFI',
            county_id: 7,
            county: 'GARISSA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44df9',
            },
            ward_id: 283,
            name: 'JARAJILA',
            subcounty_id: 32,
            subcounty: 'FAFI',
            county_id: 7,
            county: 'GARISSA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44dfa',
            },
            ward_id: 170,
            name: 'NANIGHI',
            subcounty_id: 32,
            subcounty: 'FAFI',
            county_id: 7,
            county: 'GARISSA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44dfb',
            },
            ward_id: 953,
            name: 'GALBET',
            subcounty_id: 33,
            subcounty: 'GARISSA',
            county_id: 7,
            county: 'GARISSA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44dfc',
            },
            ward_id: 865,
            name: 'IFTIN',
            subcounty_id: 33,
            subcounty: 'GARISSA',
            county_id: 7,
            county: 'GARISSA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44dfd',
            },
            ward_id: 161,
            name: 'SANKURI',
            subcounty_id: 33,
            subcounty: 'GARISSA',
            county_id: 7,
            county: 'GARISSA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44dfe',
            },
            ward_id: 154,
            name: 'TOWNSHIP',
            subcounty_id: 33,
            subcounty: 'GARISSA',
            county_id: 7,
            county: 'GARISSA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44dff',
            },
            ward_id: 156,
            name: 'WABERI',
            subcounty_id: 33,
            subcounty: 'GARISSA',
            county_id: 7,
            county: 'GARISSA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e00',
            },
            ward_id: 171,
            name: 'HULUGHO',
            subcounty_id: 34,
            subcounty: 'HULUGHO',
            county_id: 7,
            county: 'GARISSA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e01',
            },
            ward_id: 172,
            name: 'SANGAILU',
            subcounty_id: 34,
            subcounty: 'HULUGHO',
            county_id: 7,
            county: 'GARISSA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e02',
            },
            ward_id: 946,
            name: 'IJARA',
            subcounty_id: 35,
            subcounty: 'IJARA',
            county_id: 7,
            county: 'GARISSA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e03',
            },
            ward_id: 378,
            name: 'MASALANI',
            subcounty_id: 35,
            subcounty: 'IJARA',
            county_id: 7,
            county: 'GARISSA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e04',
            },
            ward_id: 740,
            name: 'BARAKI',
            subcounty_id: 36,
            subcounty: 'LAGDERA',
            county_id: 7,
            county: 'GARISSA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e05',
            },
            ward_id: 163,
            name: 'BENANE',
            subcounty_id: 36,
            subcounty: 'LAGDERA',
            county_id: 7,
            county: 'GARISSA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e06',
            },
            ward_id: 164,
            name: 'GOREALE',
            subcounty_id: 36,
            subcounty: 'LAGDERA',
            county_id: 7,
            county: 'GARISSA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e07',
            },
            ward_id: 738,
            name: 'MAALIMIN',
            subcounty_id: 36,
            subcounty: 'LAGDERA',
            county_id: 7,
            county: 'GARISSA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e08',
            },
            ward_id: 162,
            name: 'MODOGASHE',
            subcounty_id: 36,
            subcounty: 'LAGDERA',
            county_id: 7,
            county: 'GARISSA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e09',
            },
            ward_id: 739,
            name: 'SABENA',
            subcounty_id: 36,
            subcounty: 'LAGDERA',
            county_id: 7,
            county: 'GARISSA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e0a',
            },
            ward_id: 1099,
            name: 'Homa Bay Arujo',
            subcounty_id: 292,
            subcounty: 'HOMA BAY',
            county_id: 43,
            county: 'HOMABAY',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e0b',
            },
            ward_id: 1098,
            name: 'Homa Bay Central',
            subcounty_id: 292,
            subcounty: 'HOMA BAY',
            county_id: 43,
            county: 'HOMABAY',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e0c',
            },
            ward_id: 1101,
            name: 'Homa Bay East',
            subcounty_id: 292,
            subcounty: 'HOMA BAY',
            county_id: 43,
            county: 'HOMABAY',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e0d',
            },
            ward_id: 1100,
            name: 'Homa Bay West',
            subcounty_id: 292,
            subcounty: 'HOMA BAY',
            county_id: 43,
            county: 'HOMABAY',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e0e',
            },
            ward_id: 45,
            name: 'KABUOCH NORTH',
            subcounty_id: 293,
            subcounty: 'NDHIWA',
            county_id: 43,
            county: 'HOMABAY',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e0f',
            },
            ward_id: 46,
            name: 'KABUOCH SOUTH/PALA',
            subcounty_id: 293,
            subcounty: 'NDHIWA',
            county_id: 43,
            county: 'HOMABAY',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e10',
            },
            ward_id: 43,
            name: 'KANYADOTO',
            subcounty_id: 293,
            subcounty: 'NDHIWA',
            county_id: 43,
            county: 'HOMABAY',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e11',
            },
            ward_id: 155,
            name: 'KANYAMWA KOLOGI',
            subcounty_id: 293,
            subcounty: 'NDHIWA',
            county_id: 43,
            county: 'HOMABAY',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e12',
            },
            ward_id: 47,
            name: 'KANYAMWA KOSEWE',
            subcounty_id: 293,
            subcounty: 'NDHIWA',
            county_id: 43,
            county: 'HOMABAY',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e13',
            },
            ward_id: 44,
            name: 'KANYIKELA',
            subcounty_id: 293,
            subcounty: 'NDHIWA',
            county_id: 43,
            county: 'HOMABAY',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e14',
            },
            ward_id: 42,
            name: 'KWABWAI',
            subcounty_id: 293,
            subcounty: 'NDHIWA',
            county_id: 43,
            county: 'HOMABAY',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e15',
            },
            ward_id: 1107,
            name: 'Central Karachuonyo',
            subcounty_id: 294,
            subcounty: 'RACHUONYO NORTH',
            county_id: 43,
            county: 'HOMABAY',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e16',
            },
            ward_id: 1108,
            name: 'Kanyaluo',
            subcounty_id: 294,
            subcounty: 'RACHUONYO NORTH',
            county_id: 43,
            county: 'HOMABAY',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e17',
            },
            ward_id: 1423,
            name: 'Kendu Bay Town',
            subcounty_id: 294,
            subcounty: 'RACHUONYO NORTH',
            county_id: 43,
            county: 'HOMABAY',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e18',
            },
            ward_id: 1109,
            name: 'Kibiri',
            subcounty_id: 294,
            subcounty: 'RACHUONYO NORTH',
            county_id: 43,
            county: 'HOMABAY',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e19',
            },
            ward_id: 1106,
            name: 'North Karachuonyo',
            subcounty_id: 294,
            subcounty: 'RACHUONYO NORTH',
            county_id: 43,
            county: 'HOMABAY',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e1a',
            },
            ward_id: 1110,
            name: "Wang'chieng",
            subcounty_id: 294,
            subcounty: 'RACHUONYO NORTH',
            county_id: 43,
            county: 'HOMABAY',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e1b',
            },
            ward_id: 1051,
            name: 'WEST KARACHUONYO',
            subcounty_id: 294,
            subcounty: 'RACHUONYO NORTH',
            county_id: 43,
            county: 'HOMABAY',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e1c',
            },
            ward_id: 1102,
            name: 'Kabondo East',
            subcounty_id: 295,
            subcounty: 'RACHUONYO EAST',
            county_id: 43,
            county: 'HOMABAY',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e1d',
            },
            ward_id: 1103,
            name: 'Kabondo West',
            subcounty_id: 295,
            subcounty: 'RACHUONYO EAST',
            county_id: 43,
            county: 'HOMABAY',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e1e',
            },
            ward_id: 1105,
            name: 'Kojwach',
            subcounty_id: 295,
            subcounty: 'RACHUONYO EAST',
            county_id: 43,
            county: 'HOMABAY',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e1f',
            },
            ward_id: 1104,
            name: 'Kokwanyo/Kakelo',
            subcounty_id: 295,
            subcounty: 'RACHUONYO EAST',
            county_id: 43,
            county: 'HOMABAY',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e20',
            },
            ward_id: 1149,
            name: 'Central Kasipul',
            subcounty_id: 296,
            subcounty: 'RACHUONYO SOUTH',
            county_id: 43,
            county: 'HOMABAY',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e21',
            },
            ward_id: 1150,
            name: 'East Kamagak',
            subcounty_id: 296,
            subcounty: 'RACHUONYO SOUTH',
            county_id: 43,
            county: 'HOMABAY',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e22',
            },
            ward_id: 1148,
            name: 'South Kasipul',
            subcounty_id: 296,
            subcounty: 'RACHUONYO SOUTH',
            county_id: 43,
            county: 'HOMABAY',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e23',
            },
            ward_id: 1151,
            name: 'West Kamagak',
            subcounty_id: 296,
            subcounty: 'RACHUONYO SOUTH',
            county_id: 43,
            county: 'HOMABAY',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e24',
            },
            ward_id: 1147,
            name: 'West Kasipul',
            subcounty_id: 296,
            subcounty: 'RACHUONYO SOUTH',
            county_id: 43,
            county: 'HOMABAY',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e25',
            },
            ward_id: 153,
            name: 'EAST GEM',
            subcounty_id: 297,
            subcounty: 'RANGWE',
            county_id: 43,
            county: 'HOMABAY',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e26',
            },
            ward_id: 40,
            name: 'KAGAN',
            subcounty_id: 297,
            subcounty: 'RANGWE',
            county_id: 43,
            county: 'HOMABAY',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e27',
            },
            ward_id: 41,
            name: 'KOCHIA',
            subcounty_id: 297,
            subcounty: 'RANGWE',
            county_id: 43,
            county: 'HOMABAY',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e28',
            },
            ward_id: 152,
            name: 'WEST GEM',
            subcounty_id: 297,
            subcounty: 'RANGWE',
            county_id: 43,
            county: 'HOMABAY',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e29',
            },
            ward_id: 1155,
            name: 'Gembe',
            subcounty_id: 298,
            subcounty: 'SUBA NORTH',
            county_id: 43,
            county: 'HOMABAY',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e2a',
            },
            ward_id: 1154,
            name: 'Kasgunga',
            subcounty_id: 298,
            subcounty: 'SUBA NORTH',
            county_id: 43,
            county: 'HOMABAY',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e2b',
            },
            ward_id: 1050,
            name: 'LAMBWE',
            subcounty_id: 298,
            subcounty: 'SUBA NORTH',
            county_id: 43,
            county: 'HOMABAY',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e2c',
            },
            ward_id: 1152,
            name: 'Mfangano Island',
            subcounty_id: 298,
            subcounty: 'SUBA NORTH',
            county_id: 43,
            county: 'HOMABAY',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e2d',
            },
            ward_id: 1153,
            name: 'Rusinga Island',
            subcounty_id: 298,
            subcounty: 'SUBA NORTH',
            county_id: 43,
            county: 'HOMABAY',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e2e',
            },
            ward_id: 1157,
            name: 'Gwassi North',
            subcounty_id: 299,
            subcounty: 'SUBA SOUTH',
            county_id: 43,
            county: 'HOMABAY',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e2f',
            },
            ward_id: 1156,
            name: 'Gwassi South',
            subcounty_id: 299,
            subcounty: 'SUBA SOUTH',
            county_id: 43,
            county: 'HOMABAY',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e30',
            },
            ward_id: 1158,
            name: 'Kaksingiri West',
            subcounty_id: 299,
            subcounty: 'SUBA SOUTH',
            county_id: 43,
            county: 'HOMABAY',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e31',
            },
            ward_id: 1159,
            name: 'Ruma Kaksingiri East',
            subcounty_id: 299,
            subcounty: 'SUBA SOUTH',
            county_id: 43,
            county: 'HOMABAY',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e32',
            },
            ward_id: 759,
            name: 'GARBATULLA',
            subcounty_id: 59,
            subcounty: 'GARBATULLA',
            county_id: 11,
            county: 'ISIOLO',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e33',
            },
            ward_id: 760,
            name: 'KINNA',
            subcounty_id: 59,
            subcounty: 'GARBATULLA',
            county_id: 11,
            county: 'ISIOLO',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e34',
            },
            ward_id: 761,
            name: 'SERICHO',
            subcounty_id: 59,
            subcounty: 'GARBATULLA',
            county_id: 11,
            county: 'ISIOLO',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e35',
            },
            ward_id: 753,
            name: 'BULA PESA',
            subcounty_id: 60,
            subcounty: 'ISIOLO',
            county_id: 11,
            county: 'ISIOLO',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e36',
            },
            ward_id: 757,
            name: 'BURAT',
            subcounty_id: 60,
            subcounty: 'ISIOLO',
            county_id: 11,
            county: 'ISIOLO',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e37',
            },
            ward_id: 756,
            name: 'NGARE MARA',
            subcounty_id: 60,
            subcounty: 'ISIOLO',
            county_id: 11,
            county: 'ISIOLO',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e38',
            },
            ward_id: 758,
            name: 'OLDONYIRO',
            subcounty_id: 60,
            subcounty: 'ISIOLO',
            county_id: 11,
            county: 'ISIOLO',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e39',
            },
            ward_id: 1,
            name: 'WABERA',
            subcounty_id: 60,
            subcounty: 'ISIOLO',
            county_id: 11,
            county: 'ISIOLO',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e3a',
            },
            ward_id: 754,
            name: 'CHARI',
            subcounty_id: 61,
            subcounty: 'MERTI',
            county_id: 11,
            county: 'ISIOLO',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e3b',
            },
            ward_id: 755,
            name: 'CHERAB',
            subcounty_id: 61,
            subcounty: 'MERTI',
            county_id: 11,
            county: 'ISIOLO',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e3c',
            },
            ward_id: 1179,
            name: 'Kaputiei North',
            subcounty_id: 226,
            subcounty: 'ISINYA',
            county_id: 34,
            county: 'KAJIADO',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e3d',
            },
            ward_id: 1180,
            name: 'Kitengela',
            subcounty_id: 226,
            subcounty: 'ISINYA',
            county_id: 34,
            county: 'KAJIADO',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e3e',
            },
            ward_id: 1067,
            name: 'KUKU',
            subcounty_id: 226,
            subcounty: 'ISINYA',
            county_id: 34,
            county: 'KAJIADO',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e3f',
            },
            ward_id: 1181,
            name: 'Oloosirkon/Sholinke',
            subcounty_id: 226,
            subcounty: 'ISINYA',
            county_id: 34,
            county: 'KAJIADO',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e40',
            },
            ward_id: 619,
            name: 'DALALEKUTUK',
            subcounty_id: 227,
            subcounty: 'KAJIADO CENTRAL',
            county_id: 34,
            county: 'KAJIADO',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e41',
            },
            ward_id: 618,
            name: 'ILDAMAT',
            subcounty_id: 227,
            subcounty: 'KAJIADO CENTRAL',
            county_id: 34,
            county: 'KAJIADO',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e42',
            },
            ward_id: 620,
            name: 'MATAPATO NORTH',
            subcounty_id: 227,
            subcounty: 'KAJIADO CENTRAL',
            county_id: 34,
            county: 'KAJIADO',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e43',
            },
            ward_id: 621,
            name: 'MATAPATO SOUTH',
            subcounty_id: 227,
            subcounty: 'KAJIADO CENTRAL',
            county_id: 34,
            county: 'KAJIADO',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e44',
            },
            ward_id: 617,
            name: 'PURKO',
            subcounty_id: 227,
            subcounty: 'KAJIADO CENTRAL',
            county_id: 34,
            county: 'KAJIADO',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e45',
            },
            ward_id: 616,
            name: 'NGONG',
            subcounty_id: 228,
            subcounty: 'KAJIADO NORTH',
            county_id: 34,
            county: 'KAJIADO',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e46',
            },
            ward_id: 614,
            name: 'NKAIMURUNYA',
            subcounty_id: 228,
            subcounty: 'KAJIADO NORTH',
            county_id: 34,
            county: 'KAJIADO',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e47',
            },
            ward_id: 612,
            name: 'OLKERI',
            subcounty_id: 228,
            subcounty: 'KAJIADO NORTH',
            county_id: 34,
            county: 'KAJIADO',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e48',
            },
            ward_id: 615,
            name: 'OLOOLUA',
            subcounty_id: 228,
            subcounty: 'KAJIADO NORTH',
            county_id: 34,
            county: 'KAJIADO',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e49',
            },
            ward_id: 613,
            name: 'ONGATA RONGAI',
            subcounty_id: 228,
            subcounty: 'KAJIADO NORTH',
            county_id: 34,
            county: 'KAJIADO',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e4a',
            },
            ward_id: 788,
            name: "EWUASO OONKIDONG'I",
            subcounty_id: 229,
            subcounty: 'KAJIADO WEST',
            county_id: 34,
            county: 'KAJIADO',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e4b',
            },
            ward_id: 786,
            name: 'ILOODOKILANI',
            subcounty_id: 229,
            subcounty: 'KAJIADO WEST',
            county_id: 34,
            county: 'KAJIADO',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e4c',
            },
            ward_id: 622,
            name: 'KEEKONYOKIE',
            subcounty_id: 229,
            subcounty: 'KAJIADO WEST',
            county_id: 34,
            county: 'KAJIADO',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e4d',
            },
            ward_id: 787,
            name: 'MAGADI',
            subcounty_id: 229,
            subcounty: 'KAJIADO WEST',
            county_id: 34,
            county: 'KAJIADO',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e4e',
            },
            ward_id: 847,
            name: 'MOSIRO',
            subcounty_id: 229,
            subcounty: 'KAJIADO WEST',
            county_id: 34,
            county: 'KAJIADO',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e4f',
            },
            ward_id: 848,
            name: 'ENTONET/LENKISM',
            subcounty_id: 230,
            subcounty: 'LOITOKITOK',
            county_id: 34,
            county: 'KAJIADO',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e50',
            },
            ward_id: 849,
            name: 'IMBRIKANI/ESELELNKEI',
            subcounty_id: 230,
            subcounty: 'LOITOKITOK',
            county_id: 34,
            county: 'KAJIADO',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e51',
            },
            ward_id: 780,
            name: 'KIMANA',
            subcounty_id: 230,
            subcounty: 'LOITOKITOK',
            county_id: 34,
            county: 'KAJIADO',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e52',
            },
            ward_id: 850,
            name: 'KUKU',
            subcounty_id: 230,
            subcounty: 'LOITOKITOK',
            county_id: 34,
            county: 'KAJIADO',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e53',
            },
            ward_id: 851,
            name: 'ROMBO',
            subcounty_id: 230,
            subcounty: 'LOITOKITOK',
            county_id: 34,
            county: 'KAJIADO',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e54',
            },
            ward_id: 1183,
            name: 'Imaroro',
            subcounty_id: 231,
            subcounty: 'MASHUURU',
            county_id: 34,
            county: 'KAJIADO',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e55',
            },
            ward_id: 1182,
            name: 'Kenyawa-Poka',
            subcounty_id: 231,
            subcounty: 'MASHUURU',
            county_id: 34,
            county: 'KAJIADO',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e56',
            },
            ward_id: 295,
            name: 'MARAMA CENTRAL',
            subcounty_id: 243,
            subcounty: 'BUTERE',
            county_id: 37,
            county: 'KAKAMEGA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e57',
            },
            ward_id: 297,
            name: 'MARAMA NORTH',
            subcounty_id: 243,
            subcounty: 'BUTERE',
            county_id: 37,
            county: 'KAKAMEGA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e58',
            },
            ward_id: 298,
            name: 'MARAMA SOUTH',
            subcounty_id: 243,
            subcounty: 'BUTERE',
            county_id: 37,
            county: 'KAKAMEGA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e59',
            },
            ward_id: 294,
            name: 'MARAMA WEST',
            subcounty_id: 243,
            subcounty: 'BUTERE',
            county_id: 37,
            county: 'KAKAMEGA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e5a',
            },
            ward_id: 296,
            name: 'MARENYO-SHIANDA',
            subcounty_id: 243,
            subcounty: 'BUTERE',
            county_id: 37,
            county: 'KAKAMEGA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e5b',
            },
            ward_id: 1186,
            name: 'Butsotso Central',
            subcounty_id: 244,
            subcounty: 'KAKAMEGA CENTRAL',
            county_id: 37,
            county: 'KAKAMEGA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e5c',
            },
            ward_id: 1184,
            name: 'Butsotso East',
            subcounty_id: 244,
            subcounty: 'KAKAMEGA CENTRAL',
            county_id: 37,
            county: 'KAKAMEGA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e5d',
            },
            ward_id: 1185,
            name: 'Butsotso South',
            subcounty_id: 244,
            subcounty: 'KAKAMEGA CENTRAL',
            county_id: 37,
            county: 'KAKAMEGA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e5e',
            },
            ward_id: 1188,
            name: 'Mahiakalo',
            subcounty_id: 244,
            subcounty: 'KAKAMEGA CENTRAL',
            county_id: 37,
            county: 'KAKAMEGA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e5f',
            },
            ward_id: 1187,
            name: 'Sheywe',
            subcounty_id: 244,
            subcounty: 'KAKAMEGA CENTRAL',
            county_id: 37,
            county: 'KAKAMEGA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e60',
            },
            ward_id: 1189,
            name: 'Shirere',
            subcounty_id: 244,
            subcounty: 'KAKAMEGA CENTRAL',
            county_id: 37,
            county: 'KAKAMEGA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e61',
            },
            ward_id: 1192,
            name: 'Isukha Central',
            subcounty_id: 245,
            subcounty: 'KAKAMEGA EAST',
            county_id: 37,
            county: 'KAKAMEGA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e62',
            },
            ward_id: 1407,
            name: 'Isukha East',
            subcounty_id: 245,
            subcounty: 'KAKAMEGA EAST',
            county_id: 37,
            county: 'KAKAMEGA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e63',
            },
            ward_id: 1190,
            name: 'Isukha North',
            subcounty_id: 245,
            subcounty: 'KAKAMEGA EAST',
            county_id: 37,
            county: 'KAKAMEGA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e64',
            },
            ward_id: 1193,
            name: 'Isukha South',
            subcounty_id: 245,
            subcounty: 'KAKAMEGA EAST',
            county_id: 37,
            county: 'KAKAMEGA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e65',
            },
            ward_id: 1194,
            name: 'Isukha West',
            subcounty_id: 245,
            subcounty: 'KAKAMEGA EAST',
            county_id: 37,
            county: 'KAKAMEGA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e66',
            },
            ward_id: 1191,
            name: 'Murhanda',
            subcounty_id: 245,
            subcounty: 'KAKAMEGA EAST',
            county_id: 37,
            county: 'KAKAMEGA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e67',
            },
            ward_id: 1198,
            name: 'Butali/Chegulo',
            subcounty_id: 246,
            subcounty: 'KAKAMEGA NORTH',
            county_id: 37,
            county: 'KAKAMEGA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e68',
            },
            ward_id: 1196,
            name: 'Chemuche',
            subcounty_id: 246,
            subcounty: 'KAKAMEGA NORTH',
            county_id: 37,
            county: 'KAKAMEGA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e69',
            },
            ward_id: 1197,
            name: 'East kabras',
            subcounty_id: 246,
            subcounty: 'KAKAMEGA NORTH',
            county_id: 37,
            county: 'KAKAMEGA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e6a',
            },
            ward_id: 1199,
            name: 'Manda-Shivanga',
            subcounty_id: 246,
            subcounty: 'KAKAMEGA NORTH',
            county_id: 37,
            county: 'KAKAMEGA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e6b',
            },
            ward_id: 1200,
            name: 'Shirugu-Mugai',
            subcounty_id: 246,
            subcounty: 'KAKAMEGA NORTH',
            county_id: 37,
            county: 'KAKAMEGA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e6c',
            },
            ward_id: 1201,
            name: 'South kabras',
            subcounty_id: 246,
            subcounty: 'KAKAMEGA NORTH',
            county_id: 37,
            county: 'KAKAMEGA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e6d',
            },
            ward_id: 1195,
            name: 'West kabras',
            subcounty_id: 246,
            subcounty: 'KAKAMEGA NORTH',
            county_id: 37,
            county: 'KAKAMEGA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e6e',
            },
            ward_id: 1205,
            name: 'Idakho Central',
            subcounty_id: 247,
            subcounty: 'KAKAMEGA SOUTH',
            county_id: 37,
            county: 'KAKAMEGA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e6f',
            },
            ward_id: 1203,
            name: 'Idakho East',
            subcounty_id: 247,
            subcounty: 'KAKAMEGA SOUTH',
            county_id: 37,
            county: 'KAKAMEGA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e70',
            },
            ward_id: 1204,
            name: 'Idakho North',
            subcounty_id: 247,
            subcounty: 'KAKAMEGA SOUTH',
            county_id: 37,
            county: 'KAKAMEGA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e71',
            },
            ward_id: 1202,
            name: 'Idakho South',
            subcounty_id: 247,
            subcounty: 'KAKAMEGA SOUTH',
            county_id: 37,
            county: 'KAKAMEGA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e72',
            },
            ward_id: 301,
            name: 'KISA CENTRAL',
            subcounty_id: 248,
            subcounty: 'KHWISERO',
            county_id: 37,
            county: 'KAKAMEGA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e73',
            },
            ward_id: 299,
            name: 'KISA EAST',
            subcounty_id: 248,
            subcounty: 'KHWISERO',
            county_id: 37,
            county: 'KAKAMEGA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e74',
            },
            ward_id: 195,
            name: 'KISA NORTH',
            subcounty_id: 248,
            subcounty: 'KHWISERO',
            county_id: 37,
            county: 'KAKAMEGA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e75',
            },
            ward_id: 300,
            name: 'KISA WEST',
            subcounty_id: 248,
            subcounty: 'KHWISERO',
            county_id: 37,
            county: 'KAKAMEGA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e76',
            },
            ward_id: 84,
            name: 'KONGONI',
            subcounty_id: 249,
            subcounty: 'LIKUYANI',
            county_id: 37,
            county: 'KAKAMEGA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e77',
            },
            ward_id: 82,
            name: 'LIKUYANI',
            subcounty_id: 249,
            subcounty: 'LIKUYANI',
            county_id: 37,
            county: 'KAKAMEGA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e78',
            },
            ward_id: 85,
            name: 'NZOIA',
            subcounty_id: 249,
            subcounty: 'LIKUYANI',
            county_id: 37,
            county: 'KAKAMEGA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e79',
            },
            ward_id: 83,
            name: 'SANGO',
            subcounty_id: 249,
            subcounty: 'LIKUYANI',
            county_id: 37,
            county: 'KAKAMEGA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e7a',
            },
            ward_id: 86,
            name: 'SINOKO',
            subcounty_id: 249,
            subcounty: 'LIKUYANI',
            county_id: 37,
            county: 'KAKAMEGA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e7b',
            },
            ward_id: 79,
            name: 'CHEKALINI',
            subcounty_id: 250,
            subcounty: 'LUGARI',
            county_id: 37,
            county: 'KAKAMEGA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e7c',
            },
            ward_id: 80,
            name: 'CHEVAYWA',
            subcounty_id: 250,
            subcounty: 'LUGARI',
            county_id: 37,
            county: 'KAKAMEGA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e7d',
            },
            ward_id: 77,
            name: 'LUGARI',
            subcounty_id: 250,
            subcounty: 'LUGARI',
            county_id: 37,
            county: 'KAKAMEGA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e7e',
            },
            ward_id: 78,
            name: 'LUMAKANDA',
            subcounty_id: 250,
            subcounty: 'LUGARI',
            county_id: 37,
            county: 'KAKAMEGA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e7f',
            },
            ward_id: 81,
            name: 'LWANDETI',
            subcounty_id: 250,
            subcounty: 'LUGARI',
            county_id: 37,
            county: 'KAKAMEGA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e80',
            },
            ward_id: 76,
            name: 'MAUTUMA',
            subcounty_id: 250,
            subcounty: 'LUGARI',
            county_id: 37,
            county: 'KAKAMEGA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e81',
            },
            ward_id: 1206,
            name: 'Chevaywa',
            subcounty_id: 251,
            subcounty: 'MATETE',
            county_id: 37,
            county: 'KAKAMEGA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e82',
            },
            ward_id: 1207,
            name: 'Lwandeti',
            subcounty_id: 251,
            subcounty: 'MATETE',
            county_id: 37,
            county: 'KAKAMEGA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e83',
            },
            ward_id: 116,
            name: 'KHALABA',
            subcounty_id: 252,
            subcounty: 'MATUNGU',
            county_id: 37,
            county: 'KAKAMEGA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e84',
            },
            ward_id: 115,
            name: 'KHOLERA',
            subcounty_id: 252,
            subcounty: 'MATUNGU',
            county_id: 37,
            county: 'KAKAMEGA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e85',
            },
            ward_id: 114,
            name: 'KOYONZO',
            subcounty_id: 252,
            subcounty: 'MATUNGU',
            county_id: 37,
            county: 'KAKAMEGA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e86',
            },
            ward_id: 292,
            name: 'MAYONI',
            subcounty_id: 252,
            subcounty: 'MATUNGU',
            county_id: 37,
            county: 'KAKAMEGA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e87',
            },
            ward_id: 293,
            name: 'NAMAMALI',
            subcounty_id: 252,
            subcounty: 'MATUNGU',
            county_id: 37,
            county: 'KAKAMEGA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e88',
            },
            ward_id: 113,
            name: 'EAST WANGA',
            subcounty_id: 253,
            subcounty: 'MUMIAS EAST',
            county_id: 37,
            county: 'KAKAMEGA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e89',
            },
            ward_id: 111,
            name: 'LUSHEYA LUBINU',
            subcounty_id: 253,
            subcounty: 'MUMIAS EAST',
            county_id: 37,
            county: 'KAKAMEGA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e8a',
            },
            ward_id: 112,
            name: 'MALAHA ISONGO MAKUNGA',
            subcounty_id: 253,
            subcounty: 'MUMIAS EAST',
            county_id: 37,
            county: 'KAKAMEGA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e8b',
            },
            ward_id: 278,
            name: 'ETENJE',
            subcounty_id: 254,
            subcounty: 'MUMIAS WEST',
            county_id: 37,
            county: 'KAKAMEGA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e8c',
            },
            ward_id: 92,
            name: 'MUMIAS CENTRAL',
            subcounty_id: 254,
            subcounty: 'MUMIAS WEST',
            county_id: 37,
            county: 'KAKAMEGA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e8d',
            },
            ward_id: 270,
            name: 'MUMIAS NORTH',
            subcounty_id: 254,
            subcounty: 'MUMIAS WEST',
            county_id: 37,
            county: 'KAKAMEGA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e8e',
            },
            ward_id: 279,
            name: 'MUSANDA',
            subcounty_id: 254,
            subcounty: 'MUMIAS WEST',
            county_id: 37,
            county: 'KAKAMEGA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e8f',
            },
            ward_id: 91,
            name: 'BUNYALA CENTRAL',
            subcounty_id: 255,
            subcounty: 'NAVAKHOLO',
            county_id: 37,
            county: 'KAKAMEGA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e90',
            },
            ward_id: 90,
            name: 'BUNYALA EAST',
            subcounty_id: 255,
            subcounty: 'NAVAKHOLO',
            county_id: 37,
            county: 'KAKAMEGA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e91',
            },
            ward_id: 89,
            name: 'BUNYALA WEST',
            subcounty_id: 255,
            subcounty: 'NAVAKHOLO',
            county_id: 37,
            county: 'KAKAMEGA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e92',
            },
            ward_id: 87,
            name: 'INGOSTE-MATIHA',
            subcounty_id: 255,
            subcounty: 'NAVAKHOLO',
            county_id: 37,
            county: 'KAKAMEGA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e93',
            },
            ward_id: 88,
            name: 'SHINOYI-SHIKOMARI-ESUMEIYA',
            subcounty_id: 255,
            subcounty: 'NAVAKHOLO',
            county_id: 37,
            county: 'KAKAMEGA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e94',
            },
            ward_id: 260,
            name: 'CHAIK',
            subcounty_id: 232,
            subcounty: 'BELGUT',
            county_id: 35,
            county: 'KERICHO',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e95',
            },
            ward_id: 1028,
            name: 'CHEPTORORIET/SERETUT',
            subcounty_id: 232,
            subcounty: 'BELGUT',
            county_id: 35,
            county: 'KERICHO',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e96',
            },
            ward_id: 631,
            name: 'KABIANGA',
            subcounty_id: 232,
            subcounty: 'BELGUT',
            county_id: 35,
            county: 'KERICHO',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e97',
            },
            ward_id: 1376,
            name: 'KAPSUSER',
            subcounty_id: 232,
            subcounty: 'BELGUT',
            county_id: 35,
            county: 'KERICHO',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e98',
            },
            ward_id: 630,
            name: 'WALDAI',
            subcounty_id: 232,
            subcounty: 'BELGUT',
            county_id: 35,
            county: 'KERICHO',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e99',
            },
            ward_id: 626,
            name: 'CHEBOIN',
            subcounty_id: 233,
            subcounty: 'BURETI',
            county_id: 35,
            county: 'KERICHO',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e9a',
            },
            ward_id: 627,
            name: 'CHEMOSOT',
            subcounty_id: 233,
            subcounty: 'BURETI',
            county_id: 35,
            county: 'KERICHO',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e9b',
            },
            ward_id: 629,
            name: 'CHEPLANGET',
            subcounty_id: 233,
            subcounty: 'BURETI',
            county_id: 35,
            county: 'KERICHO',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e9c',
            },
            ward_id: 1027,
            name: 'KAPKATET',
            subcounty_id: 233,
            subcounty: 'BURETI',
            county_id: 35,
            county: 'KERICHO',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e9d',
            },
            ward_id: 624,
            name: 'KISIARA',
            subcounty_id: 233,
            subcounty: 'BURETI',
            county_id: 35,
            county: 'KERICHO',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e9e',
            },
            ward_id: 628,
            name: 'LITEIN',
            subcounty_id: 233,
            subcounty: 'BURETI',
            county_id: 35,
            county: 'KERICHO',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44e9f',
            },
            ward_id: 625,
            name: 'TEBESONIK',
            subcounty_id: 233,
            subcounty: 'BURETI',
            county_id: 35,
            county: 'KERICHO',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44ea0',
            },
            ward_id: 1209,
            name: 'Ainamoi',
            subcounty_id: 234,
            subcounty: 'KERICHO EAST',
            county_id: 35,
            county: 'KERICHO',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44ea1',
            },
            ward_id: 1210,
            name: 'Kapkugerwet',
            subcounty_id: 234,
            subcounty: 'KERICHO EAST',
            county_id: 35,
            county: 'KERICHO',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44ea2',
            },
            ward_id: 1213,
            name: 'Kapsaos',
            subcounty_id: 234,
            subcounty: 'KERICHO EAST',
            county_id: 35,
            county: 'KERICHO',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44ea3',
            },
            ward_id: 1208,
            name: 'Kapsoit',
            subcounty_id: 234,
            subcounty: 'KERICHO EAST',
            county_id: 35,
            county: 'KERICHO',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44ea4',
            },
            ward_id: 1211,
            name: 'Kipchebor',
            subcounty_id: 234,
            subcounty: 'KERICHO EAST',
            county_id: 35,
            county: 'KERICHO',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44ea5',
            },
            ward_id: 1212,
            name: 'Kipchimchim',
            subcounty_id: 234,
            subcounty: 'KERICHO EAST',
            county_id: 35,
            county: 'KERICHO',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44ea6',
            },
            ward_id: 1216,
            name: 'Chilchila',
            subcounty_id: 235,
            subcounty: 'KIPKELION',
            county_id: 35,
            county: 'KERICHO',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44ea7',
            },
            ward_id: 1215,
            name: 'Kamasian',
            subcounty_id: 235,
            subcounty: 'KIPKELION',
            county_id: 35,
            county: 'KERICHO',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44ea8',
            },
            ward_id: 1049,
            name: 'KIPKELION',
            subcounty_id: 235,
            subcounty: 'KIPKELION',
            county_id: 35,
            county: 'KERICHO',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44ea9',
            },
            ward_id: 1214,
            name: 'Kunyak',
            subcounty_id: 235,
            subcounty: 'KIPKELION',
            county_id: 35,
            county: 'KERICHO',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44eaa',
            },
            ward_id: 1219,
            name: 'Chepseon',
            subcounty_id: 236,
            subcounty: 'LONDIANI',
            county_id: 35,
            county: 'KERICHO',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44eab',
            },
            ward_id: 1218,
            name: 'Kedowa/Kimugul',
            subcounty_id: 236,
            subcounty: 'LONDIANI',
            county_id: 35,
            county: 'KERICHO',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44eac',
            },
            ward_id: 1217,
            name: 'Londiani',
            subcounty_id: 236,
            subcounty: 'LONDIANI',
            county_id: 35,
            county: 'KERICHO',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44ead',
            },
            ward_id: 1224,
            name: 'Tendeno/Sorget',
            subcounty_id: 236,
            subcounty: 'LONDIANI',
            county_id: 35,
            county: 'KERICHO',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44eae',
            },
            ward_id: 1221,
            name: 'Kaplelartet',
            subcounty_id: 237,
            subcounty: 'SOIN SIGOWET',
            county_id: 35,
            county: 'KERICHO',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44eaf',
            },
            ward_id: 1220,
            name: 'Sigowet',
            subcounty_id: 237,
            subcounty: 'SOIN SIGOWET',
            county_id: 35,
            county: 'KERICHO',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44eb0',
            },
            ward_id: 1223,
            name: 'Soin',
            subcounty_id: 237,
            subcounty: 'SOIN SIGOWET',
            county_id: 35,
            county: 'KERICHO',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44eb1',
            },
            ward_id: 1222,
            name: 'Soliat',
            subcounty_id: 237,
            subcounty: 'SOIN SIGOWET',
            county_id: 35,
            county: 'KERICHO',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44eb2',
            },
            ward_id: 527,
            name: 'CHANIA',
            subcounty_id: 147,
            subcounty: 'GATUNDU NORTH',
            county_id: 22,
            county: 'KIAMBU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44eb3',
            },
            ward_id: 526,
            name: 'GITHOBOKONI',
            subcounty_id: 147,
            subcounty: 'GATUNDU NORTH',
            county_id: 22,
            county: 'KIAMBU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44eb4',
            },
            ward_id: 525,
            name: 'GITUAMBA',
            subcounty_id: 147,
            subcounty: 'GATUNDU NORTH',
            county_id: 22,
            county: 'KIAMBU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44eb5',
            },
            ward_id: 528,
            name: "MANG'U",
            subcounty_id: 147,
            subcounty: 'GATUNDU NORTH',
            county_id: 22,
            county: 'KIAMBU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44eb6',
            },
            ward_id: 521,
            name: 'KIAMWANGI',
            subcounty_id: 148,
            subcounty: 'GATUNDU SOUTH',
            county_id: 22,
            county: 'KIAMBU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44eb7',
            },
            ward_id: 522,
            name: 'KIGANJO',
            subcounty_id: 148,
            subcounty: 'GATUNDU SOUTH',
            county_id: 22,
            county: 'KIAMBU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44eb8',
            },
            ward_id: 523,
            name: 'NDARUGU',
            subcounty_id: 148,
            subcounty: 'GATUNDU SOUTH',
            county_id: 22,
            county: 'KIAMBU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44eb9',
            },
            ward_id: 524,
            name: 'NGENDA',
            subcounty_id: 148,
            subcounty: 'GATUNDU SOUTH',
            county_id: 22,
            county: 'KIAMBU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44eba',
            },
            ward_id: 495,
            name: 'GITHIGA',
            subcounty_id: 149,
            subcounty: 'GITHUNGURI',
            county_id: 22,
            county: 'KIAMBU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44ebb',
            },
            ward_id: 924,
            name: 'GITHUNGURI',
            subcounty_id: 149,
            subcounty: 'GITHUNGURI',
            county_id: 22,
            county: 'KIAMBU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44ebc',
            },
            ward_id: 496,
            name: 'IKINU',
            subcounty_id: 149,
            subcounty: 'GITHUNGURI',
            county_id: 22,
            county: 'KIAMBU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44ebd',
            },
            ward_id: 498,
            name: 'KOMOTHAI',
            subcounty_id: 149,
            subcounty: 'GITHUNGURI',
            county_id: 22,
            county: 'KIAMBU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44ebe',
            },
            ward_id: 497,
            name: 'NGEWA',
            subcounty_id: 149,
            subcounty: 'GITHUNGURI',
            county_id: 22,
            county: 'KIAMBU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44ebf',
            },
            ward_id: 532,
            name: 'JUJA',
            subcounty_id: 150,
            subcounty: 'JUJA',
            county_id: 22,
            county: 'KIAMBU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44ec0',
            },
            ward_id: 534,
            name: 'KALIMONI',
            subcounty_id: 150,
            subcounty: 'JUJA',
            county_id: 22,
            county: 'KIAMBU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44ec1',
            },
            ward_id: 529,
            name: 'MURERA',
            subcounty_id: 150,
            subcounty: 'JUJA',
            county_id: 22,
            county: 'KIAMBU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44ec2',
            },
            ward_id: 530,
            name: 'THETA',
            subcounty_id: 150,
            subcounty: 'JUJA',
            county_id: 22,
            county: 'KIAMBU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44ec3',
            },
            ward_id: 533,
            name: 'WITEITHIE',
            subcounty_id: 150,
            subcounty: 'JUJA',
            county_id: 22,
            county: 'KIAMBU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44ec4',
            },
            ward_id: 507,
            name: 'GITARU',
            subcounty_id: 151,
            subcounty: 'KABETE',
            county_id: 22,
            county: 'KIAMBU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44ec5',
            },
            ward_id: 510,
            name: 'KABETE',
            subcounty_id: 151,
            subcounty: 'KABETE',
            county_id: 22,
            county: 'KIAMBU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44ec6',
            },
            ward_id: 508,
            name: 'MUGUGA',
            subcounty_id: 151,
            subcounty: 'KABETE',
            county_id: 22,
            county: 'KIAMBU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44ec7',
            },
            ward_id: 509,
            name: 'NYADHUNA',
            subcounty_id: 151,
            subcounty: 'KABETE',
            county_id: 22,
            county: 'KIAMBU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44ec8',
            },
            ward_id: 903,
            name: 'UTHIRU',
            subcounty_id: 151,
            subcounty: 'KABETE',
            county_id: 22,
            county: 'KIAMBU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44ec9',
            },
            ward_id: 499,
            name: 'CIANDA',
            subcounty_id: 152,
            subcounty: 'KIAMBAA',
            county_id: 22,
            county: 'KIAMBU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44eca',
            },
            ward_id: 500,
            name: 'KARURI',
            subcounty_id: 152,
            subcounty: 'KIAMBAA',
            county_id: 22,
            county: 'KIAMBU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44ecb',
            },
            ward_id: 503,
            name: 'KIHARA',
            subcounty_id: 152,
            subcounty: 'KIAMBAA',
            county_id: 22,
            county: 'KIAMBU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44ecc',
            },
            ward_id: 502,
            name: 'MUCHATHA',
            subcounty_id: 152,
            subcounty: 'KIAMBAA',
            county_id: 22,
            county: 'KIAMBU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44ecd',
            },
            ward_id: 501,
            name: 'NDENDERU',
            subcounty_id: 152,
            subcounty: 'KIAMBAA',
            county_id: 22,
            county: 'KIAMBU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44ece',
            },
            ward_id: 1228,
            name: 'Kiambu Township',
            subcounty_id: 153,
            subcounty: 'KIAMBU',
            county_id: 22,
            county: 'KIAMBU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44ecf',
            },
            ward_id: 1226,
            name: 'Ndumberi',
            subcounty_id: 153,
            subcounty: 'KIAMBU',
            county_id: 22,
            county: 'KIAMBU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44ed0',
            },
            ward_id: 1227,
            name: 'Riabai',
            subcounty_id: 153,
            subcounty: 'KIAMBU',
            county_id: 22,
            county: 'KIAMBU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44ed1',
            },
            ward_id: 1225,
            name: "Ting'ang'a",
            subcounty_id: 153,
            subcounty: 'KIAMBU',
            county_id: 22,
            county: 'KIAMBU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44ed2',
            },
            ward_id: 904,
            name: 'KARAI',
            subcounty_id: 154,
            subcounty: 'KIKUYU',
            county_id: 22,
            county: 'KIAMBU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44ed3',
            },
            ward_id: 907,
            name: 'KIKUYU',
            subcounty_id: 154,
            subcounty: 'KIKUYU',
            county_id: 22,
            county: 'KIAMBU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44ed4',
            },
            ward_id: 908,
            name: 'KINOO',
            subcounty_id: 154,
            subcounty: 'KIKUYU',
            county_id: 22,
            county: 'KIAMBU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44ed5',
            },
            ward_id: 905,
            name: 'NACHU',
            subcounty_id: 154,
            subcounty: 'KIKUYU',
            county_id: 22,
            county: 'KIAMBU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44ed6',
            },
            ward_id: 906,
            name: 'SIGONA',
            subcounty_id: 154,
            subcounty: 'KIKUYU',
            county_id: 22,
            county: 'KIAMBU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44ed7',
            },
            ward_id: 519,
            name: 'KAMBURU',
            subcounty_id: 155,
            subcounty: 'LARI',
            county_id: 22,
            county: 'KIAMBU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44ed8',
            },
            ward_id: 748,
            name: 'KIJABE',
            subcounty_id: 155,
            subcounty: 'LARI',
            county_id: 22,
            county: 'KIAMBU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44ed9',
            },
            ward_id: 517,
            name: 'KINALE',
            subcounty_id: 155,
            subcounty: 'LARI',
            county_id: 22,
            county: 'KIAMBU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44eda',
            },
            ward_id: 520,
            name: 'LARI/KIRENGA',
            subcounty_id: 155,
            subcounty: 'LARI',
            county_id: 22,
            county: 'KIAMBU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44edb',
            },
            ward_id: 518,
            name: 'NYANDUMA',
            subcounty_id: 155,
            subcounty: 'LARI',
            county_id: 22,
            county: 'KIAMBU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44edc',
            },
            ward_id: 909,
            name: 'BIBIRIONI',
            subcounty_id: 156,
            subcounty: 'LIMURU',
            county_id: 22,
            county: 'KIAMBU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44edd',
            },
            ward_id: 910,
            name: 'LIMURU CENTRAL',
            subcounty_id: 156,
            subcounty: 'LIMURU',
            county_id: 22,
            county: 'KIAMBU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44ede',
            },
            ward_id: 912,
            name: 'LIMURU EAST',
            subcounty_id: 156,
            subcounty: 'LIMURU',
            county_id: 22,
            county: 'KIAMBU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44edf',
            },
            ward_id: 911,
            name: 'NDEIYA',
            subcounty_id: 156,
            subcounty: 'LIMURU',
            county_id: 22,
            county: 'KIAMBU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44ee0',
            },
            ward_id: 913,
            name: 'NGECHA TIGONI',
            subcounty_id: 156,
            subcounty: 'LIMURU',
            county_id: 22,
            county: 'KIAMBU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44ee1',
            },
            ward_id: 916,
            name: 'BIASHARA',
            subcounty_id: 157,
            subcounty: 'RUIRU',
            county_id: 22,
            county: 'KIAMBU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44ee2',
            },
            ward_id: 749,
            name: 'GATONGORA',
            subcounty_id: 157,
            subcounty: 'RUIRU',
            county_id: 22,
            county: 'KIAMBU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44ee3',
            },
            ward_id: 565,
            name: 'GITOTHUA',
            subcounty_id: 157,
            subcounty: 'RUIRU',
            county_id: 22,
            county: 'KIAMBU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44ee4',
            },
            ward_id: 752,
            name: 'KAHAWA WENDANI',
            subcounty_id: 157,
            subcounty: 'RUIRU',
            county_id: 22,
            county: 'KIAMBU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44ee5',
            },
            ward_id: 920,
            name: 'KAHAWA/SUKARI',
            subcounty_id: 157,
            subcounty: 'RUIRU',
            county_id: 22,
            county: 'KIAMBU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44ee6',
            },
            ward_id: 921,
            name: 'KIUU',
            subcounty_id: 157,
            subcounty: 'RUIRU',
            county_id: 22,
            county: 'KIAMBU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44ee7',
            },
            ward_id: 923,
            name: 'MWIHOKO',
            subcounty_id: 157,
            subcounty: 'RUIRU',
            county_id: 22,
            county: 'KIAMBU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44ee8',
            },
            ward_id: 922,
            name: 'MWIKI',
            subcounty_id: 157,
            subcounty: 'RUIRU',
            county_id: 22,
            county: 'KIAMBU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44ee9',
            },
            ward_id: 1229,
            name: 'Gatuanyaga',
            subcounty_id: 158,
            subcounty: 'THIKA EAST',
            county_id: 22,
            county: 'KIAMBU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44eea',
            },
            ward_id: 1230,
            name: 'Ngoliba',
            subcounty_id: 158,
            subcounty: 'THIKA EAST',
            county_id: 22,
            county: 'KIAMBU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44eeb',
            },
            ward_id: 1233,
            name: 'Hospital',
            subcounty_id: 159,
            subcounty: 'THIKA WEST',
            county_id: 22,
            county: 'KIAMBU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44eec',
            },
            ward_id: 1232,
            name: 'Kamenu',
            subcounty_id: 159,
            subcounty: 'THIKA WEST',
            county_id: 22,
            county: 'KIAMBU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44eed',
            },
            ward_id: 1231,
            name: 'Township',
            subcounty_id: 159,
            subcounty: 'THIKA WEST',
            county_id: 22,
            county: 'KIAMBU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44eee',
            },
            ward_id: 1235,
            name: 'Chasimba',
            subcounty_id: 12,
            subcounty: 'CHONYI',
            county_id: 3,
            county: 'KILIFI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44eef',
            },
            ward_id: 1234,
            name: 'Mwarakaya',
            subcounty_id: 12,
            subcounty: 'CHONYI',
            county_id: 3,
            county: 'KILIFI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44ef0',
            },
            ward_id: 659,
            name: 'BAMBA',
            subcounty_id: 13,
            subcounty: 'GANZE',
            county_id: 3,
            county: 'KILIFI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44ef1',
            },
            ward_id: 798,
            name: 'GANZE',
            subcounty_id: 13,
            subcounty: 'GANZE',
            county_id: 3,
            county: 'KILIFI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44ef2',
            },
            ward_id: 660,
            name: 'JARIBUNI',
            subcounty_id: 13,
            subcounty: 'GANZE',
            county_id: 3,
            county: 'KILIFI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44ef3',
            },
            ward_id: 799,
            name: 'SOKOKE',
            subcounty_id: 13,
            subcounty: 'GANZE',
            county_id: 3,
            county: 'KILIFI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44ef4',
            },
            ward_id: 655,
            name: 'KALOLENI',
            subcounty_id: 14,
            subcounty: 'KALOLENI',
            county_id: 3,
            county: 'KILIFI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44ef5',
            },
            ward_id: 654,
            name: 'KAYAFUNGO',
            subcounty_id: 14,
            subcounty: 'KALOLENI',
            county_id: 3,
            county: 'KILIFI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44ef6',
            },
            ward_id: 653,
            name: 'MARIAKANI',
            subcounty_id: 14,
            subcounty: 'KALOLENI',
            county_id: 3,
            county: 'KILIFI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44ef7',
            },
            ward_id: 656,
            name: 'MWANAMWINGA',
            subcounty_id: 14,
            subcounty: 'KALOLENI',
            county_id: 3,
            county: 'KILIFI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44ef8',
            },
            ward_id: 648,
            name: 'DABASO',
            subcounty_id: 16,
            subcounty: 'KILIFI NORTH',
            county_id: 3,
            county: 'KILIFI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44ef9',
            },
            ward_id: 693,
            name: 'KIBARANI',
            subcounty_id: 16,
            subcounty: 'KILIFI NORTH',
            county_id: 3,
            county: 'KILIFI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44efa',
            },
            ward_id: 694,
            name: 'MATSANGONI',
            subcounty_id: 16,
            subcounty: 'KILIFI NORTH',
            county_id: 3,
            county: 'KILIFI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44efb',
            },
            ward_id: 269,
            name: 'MNARANI',
            subcounty_id: 16,
            subcounty: 'KILIFI NORTH',
            county_id: 3,
            county: 'KILIFI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44efc',
            },
            ward_id: 647,
            name: 'SOKONI',
            subcounty_id: 16,
            subcounty: 'KILIFI NORTH',
            county_id: 3,
            county: 'KILIFI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44efd',
            },
            ward_id: 794,
            name: 'TEZO',
            subcounty_id: 16,
            subcounty: 'KILIFI NORTH',
            county_id: 3,
            county: 'KILIFI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44efe',
            },
            ward_id: 649,
            name: 'WATAMU',
            subcounty_id: 16,
            subcounty: 'KILIFI NORTH',
            county_id: 3,
            county: 'KILIFI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44eff',
            },
            ward_id: 651,
            name: 'CHASIMBA',
            subcounty_id: 17,
            subcounty: 'KILIFI SOUTH',
            county_id: 3,
            county: 'KILIFI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f00',
            },
            ward_id: 291,
            name: 'JUNJU',
            subcounty_id: 17,
            subcounty: 'KILIFI SOUTH',
            county_id: 3,
            county: 'KILIFI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f01',
            },
            ward_id: 652,
            name: 'MTEPENI',
            subcounty_id: 17,
            subcounty: 'KILIFI SOUTH',
            county_id: 3,
            county: 'KILIFI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f02',
            },
            ward_id: 650,
            name: 'MWARAKAYA',
            subcounty_id: 17,
            subcounty: 'KILIFI SOUTH',
            county_id: 3,
            county: 'KILIFI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f03',
            },
            ward_id: 796,
            name: 'SHIMO LA TEWA',
            subcounty_id: 17,
            subcounty: 'KILIFI SOUTH',
            county_id: 3,
            county: 'KILIFI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f04',
            },
            ward_id: 803,
            name: 'ADU',
            subcounty_id: 18,
            subcounty: 'MAGARINI',
            county_id: 3,
            county: 'KILIFI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f05',
            },
            ward_id: 804,
            name: 'GARASHI',
            subcounty_id: 18,
            subcounty: 'MAGARINI',
            county_id: 3,
            county: 'KILIFI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f06',
            },
            ward_id: 802,
            name: 'GONGONI',
            subcounty_id: 18,
            subcounty: 'MAGARINI',
            county_id: 3,
            county: 'KILIFI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f07',
            },
            ward_id: 665,
            name: 'MAGARINI',
            subcounty_id: 18,
            subcounty: 'MAGARINI',
            county_id: 3,
            county: 'KILIFI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f08',
            },
            ward_id: 664,
            name: 'MARAFA',
            subcounty_id: 18,
            subcounty: 'MAGARINI',
            county_id: 3,
            county: 'KILIFI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f09',
            },
            ward_id: 805,
            name: 'SABAKI',
            subcounty_id: 18,
            subcounty: 'MAGARINI',
            county_id: 3,
            county: 'KILIFI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f0a',
            },
            ward_id: 800,
            name: 'GANDA',
            subcounty_id: 19,
            subcounty: 'MALINDI',
            county_id: 3,
            county: 'KILIFI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f0b',
            },
            ward_id: 661,
            name: 'JILORE',
            subcounty_id: 19,
            subcounty: 'MALINDI',
            county_id: 3,
            county: 'KILIFI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f0c',
            },
            ward_id: 662,
            name: 'KAKUYUNI',
            subcounty_id: 19,
            subcounty: 'MALINDI',
            county_id: 3,
            county: 'KILIFI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f0d',
            },
            ward_id: 801,
            name: 'MALINDI TOWN',
            subcounty_id: 19,
            subcounty: 'MALINDI',
            county_id: 3,
            county: 'KILIFI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f0e',
            },
            ward_id: 663,
            name: 'SHELLA',
            subcounty_id: 19,
            subcounty: 'MALINDI',
            county_id: 3,
            county: 'KILIFI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f0f',
            },
            ward_id: 657,
            name: 'KAMBE/RIBE',
            subcounty_id: 20,
            subcounty: 'RABAI',
            county_id: 3,
            county: 'KILIFI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f10',
            },
            ward_id: 489,
            name: 'MWAWESA',
            subcounty_id: 20,
            subcounty: 'RABAI',
            county_id: 3,
            county: 'KILIFI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f11',
            },
            ward_id: 797,
            name: 'RABAI/KISURUTINI',
            subcounty_id: 20,
            subcounty: 'RABAI',
            county_id: 3,
            county: 'KILIFI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f12',
            },
            ward_id: 536,
            name: 'RURUMA',
            subcounty_id: 20,
            subcounty: 'RABAI',
            county_id: 3,
            county: 'KILIFI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f13',
            },
            ward_id: 405,
            name: 'INOI',
            subcounty_id: 134,
            subcounty: 'KIRINYAGA CENTRAL',
            county_id: 20,
            county: 'KIRINYAGA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f14',
            },
            ward_id: 403,
            name: 'KANYEKINI',
            subcounty_id: 134,
            subcounty: 'KIRINYAGA CENTRAL',
            county_id: 20,
            county: 'KIRINYAGA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f15',
            },
            ward_id: 404,
            name: 'KERUGOYA',
            subcounty_id: 134,
            subcounty: 'KIRINYAGA CENTRAL',
            county_id: 20,
            county: 'KIRINYAGA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f16',
            },
            ward_id: 402,
            name: 'MUTIRA',
            subcounty_id: 134,
            subcounty: 'KIRINYAGA CENTRAL',
            county_id: 20,
            county: 'KIRINYAGA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f17',
            },
            ward_id: 328,
            name: 'BARAGWI',
            subcounty_id: 135,
            subcounty: 'KIRINYAGA EAST',
            county_id: 20,
            county: 'KIRINYAGA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f18',
            },
            ward_id: 327,
            name: 'KABARE',
            subcounty_id: 135,
            subcounty: 'KIRINYAGA EAST',
            county_id: 20,
            county: 'KIRINYAGA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f19',
            },
            ward_id: 331,
            name: 'KARUMANDI',
            subcounty_id: 135,
            subcounty: 'KIRINYAGA EAST',
            county_id: 20,
            county: 'KIRINYAGA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f1a',
            },
            ward_id: 330,
            name: 'NGARIAMA',
            subcounty_id: 135,
            subcounty: 'KIRINYAGA EAST',
            county_id: 20,
            county: 'KIRINYAGA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f1b',
            },
            ward_id: 329,
            name: 'NJUKIINI',
            subcounty_id: 135,
            subcounty: 'KIRINYAGA EAST',
            county_id: 20,
            county: 'KIRINYAGA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f1c',
            },
            ward_id: 334,
            name: 'KARITI',
            subcounty_id: 136,
            subcounty: 'KIRINYAGA WEST',
            county_id: 20,
            county: 'KIRINYAGA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f1d',
            },
            ward_id: 333,
            name: 'KIINE',
            subcounty_id: 136,
            subcounty: 'KIRINYAGA WEST',
            county_id: 20,
            county: 'KIRINYAGA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f1e',
            },
            ward_id: 332,
            name: 'MUKURE',
            subcounty_id: 136,
            subcounty: 'KIRINYAGA WEST',
            county_id: 20,
            county: 'KIRINYAGA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f1f',
            },
            ward_id: 1161,
            name: 'Gathigiriri',
            subcounty_id: 137,
            subcounty: 'MWEA EAST',
            county_id: 20,
            county: 'KIRINYAGA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f20',
            },
            ward_id: 1162,
            name: 'Murinduko',
            subcounty_id: 137,
            subcounty: 'MWEA EAST',
            county_id: 20,
            county: 'KIRINYAGA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f21',
            },
            ward_id: 1163,
            name: 'Nyangati',
            subcounty_id: 137,
            subcounty: 'MWEA EAST',
            county_id: 20,
            county: 'KIRINYAGA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f22',
            },
            ward_id: 1160,
            name: 'Tebere',
            subcounty_id: 137,
            subcounty: 'MWEA EAST',
            county_id: 20,
            county: 'KIRINYAGA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f23',
            },
            ward_id: 1165,
            name: 'Kangai',
            subcounty_id: 138,
            subcounty: 'MWEA WEST',
            county_id: 20,
            county: 'KIRINYAGA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f24',
            },
            ward_id: 1164,
            name: 'Mutithi',
            subcounty_id: 138,
            subcounty: 'MWEA WEST',
            county_id: 20,
            county: 'KIRINYAGA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f25',
            },
            ward_id: 1048,
            name: 'THIBA',
            subcounty_id: 138,
            subcounty: 'MWEA WEST',
            county_id: 20,
            county: 'KIRINYAGA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f26',
            },
            ward_id: 1166,
            name: 'Wamumu',
            subcounty_id: 138,
            subcounty: 'MWEA WEST',
            county_id: 20,
            county: 'KIRINYAGA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f27',
            },
            ward_id: 1244,
            name: 'Borabu/Chitago',
            subcounty_id: 308,
            subcounty: 'ETAGO',
            county_id: 45,
            county: 'KISII',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f28',
            },
            ward_id: 1246,
            name: 'Getenga',
            subcounty_id: 308,
            subcounty: 'ETAGO',
            county_id: 45,
            county: 'KISII',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f29',
            },
            ward_id: 1245,
            name: 'Moticho',
            subcounty_id: 308,
            subcounty: 'ETAGO',
            county_id: 45,
            county: 'KISII',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f2a',
            },
            ward_id: 1248,
            name: 'Boochi/Tendere',
            subcounty_id: 309,
            subcounty: 'GUCHA',
            county_id: 45,
            county: 'KISII',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f2b',
            },
            ward_id: 1249,
            name: 'Bosoti/Sengera',
            subcounty_id: 309,
            subcounty: 'GUCHA',
            county_id: 45,
            county: 'KISII',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f2c',
            },
            ward_id: 1247,
            name: 'Majoge Bass',
            subcounty_id: 309,
            subcounty: 'GUCHA',
            county_id: 45,
            county: 'KISII',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f2d',
            },
            ward_id: 1252,
            name: 'Bogetenga',
            subcounty_id: 310,
            subcounty: 'GUCHA SOUTH',
            county_id: 45,
            county: 'KISII',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f2e',
            },
            ward_id: 1251,
            name: "Boikang'a",
            subcounty_id: 310,
            subcounty: 'GUCHA SOUTH',
            county_id: 45,
            county: 'KISII',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f2f',
            },
            ward_id: 1250,
            name: 'Tabaka',
            subcounty_id: 310,
            subcounty: 'GUCHA SOUTH',
            county_id: 45,
            county: 'KISII',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f30',
            },
            ward_id: 1255,
            name: 'Bokimonge',
            subcounty_id: 311,
            subcounty: 'KENYENYA',
            county_id: 45,
            county: 'KISII',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f31',
            },
            ward_id: 1253,
            name: 'Bombaba Borabu',
            subcounty_id: 311,
            subcounty: 'KENYENYA',
            county_id: 45,
            county: 'KISII',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f32',
            },
            ward_id: 1254,
            name: 'Boochi Borabu',
            subcounty_id: 311,
            subcounty: 'KENYENYA',
            county_id: 45,
            county: 'KISII',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f33',
            },
            ward_id: 1256,
            name: 'Magenche',
            subcounty_id: 311,
            subcounty: 'KENYENYA',
            county_id: 45,
            county: 'KISII',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f34',
            },
            ward_id: 1261,
            name: 'Birongo',
            subcounty_id: 312,
            subcounty: 'KISII CENTRAL',
            county_id: 45,
            county: 'KISII',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f35',
            },
            ward_id: 1257,
            name: 'Bobaracho',
            subcounty_id: 312,
            subcounty: 'KISII CENTRAL',
            county_id: 45,
            county: 'KISII',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f36',
            },
            ward_id: 1262,
            name: 'Ibeno',
            subcounty_id: 312,
            subcounty: 'KISII CENTRAL',
            county_id: 45,
            county: 'KISII',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f37',
            },
            ward_id: 1259,
            name: 'Keumbu',
            subcounty_id: 312,
            subcounty: 'KISII CENTRAL',
            county_id: 45,
            county: 'KISII',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f38',
            },
            ward_id: 1260,
            name: 'Kiogoro',
            subcounty_id: 312,
            subcounty: 'KISII CENTRAL',
            county_id: 45,
            county: 'KISII',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f39',
            },
            ward_id: 1258,
            name: 'Kisii Central',
            subcounty_id: 312,
            subcounty: 'KISII CENTRAL',
            county_id: 45,
            county: 'KISII',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f3a',
            },
            ward_id: 1264,
            name: 'Bogiakumu',
            subcounty_id: 313,
            subcounty: 'KISII SOUTH',
            county_id: 45,
            county: 'KISII',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f3b',
            },
            ward_id: 1263,
            name: 'Bomariba',
            subcounty_id: 313,
            subcounty: 'KISII SOUTH',
            county_id: 45,
            county: 'KISII',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f3c',
            },
            ward_id: 1265,
            name: 'Bomorenda',
            subcounty_id: 313,
            subcounty: 'KISII SOUTH',
            county_id: 45,
            county: 'KISII',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f3d',
            },
            ward_id: 1266,
            name: 'Riana',
            subcounty_id: 313,
            subcounty: 'KISII SOUTH',
            county_id: 45,
            county: 'KISII',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f3e',
            },
            ward_id: 1268,
            name: 'Bogeka',
            subcounty_id: 314,
            subcounty: 'KITUTU CENTRAL',
            county_id: 45,
            county: 'KISII',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f3f',
            },
            ward_id: 1267,
            name: 'Bogusero',
            subcounty_id: 314,
            subcounty: 'KITUTU CENTRAL',
            county_id: 45,
            county: 'KISII',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f40',
            },
            ward_id: 1270,
            name: 'Kitutu Central',
            subcounty_id: 314,
            subcounty: 'KITUTU CENTRAL',
            county_id: 45,
            county: 'KISII',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f41',
            },
            ward_id: 1269,
            name: 'Nyakoe',
            subcounty_id: 314,
            subcounty: 'KITUTU CENTRAL',
            county_id: 45,
            county: 'KISII',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f42',
            },
            ward_id: 1271,
            name: 'Nyatieko',
            subcounty_id: 314,
            subcounty: 'KITUTU CENTRAL',
            county_id: 45,
            county: 'KISII',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f43',
            },
            ward_id: 1275,
            name: 'Kegogi',
            subcounty_id: 315,
            subcounty: 'MARANI',
            county_id: 45,
            county: 'KISII',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f44',
            },
            ward_id: 1274,
            name: 'Marani',
            subcounty_id: 315,
            subcounty: 'MARANI',
            county_id: 45,
            county: 'KISII',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f45',
            },
            ward_id: 1272,
            name: 'Monyerero',
            subcounty_id: 315,
            subcounty: 'MARANI',
            county_id: 45,
            county: 'KISII',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f46',
            },
            ward_id: 1273,
            name: 'Sensi',
            subcounty_id: 315,
            subcounty: 'MARANI',
            county_id: 45,
            county: 'KISII',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f47',
            },
            ward_id: 1279,
            name: 'Gesusu',
            subcounty_id: 316,
            subcounty: 'MASABA SOUTH',
            county_id: 45,
            county: 'KISII',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f48',
            },
            ward_id: 1276,
            name: 'Ichuni',
            subcounty_id: 316,
            subcounty: 'MASABA SOUTH',
            county_id: 45,
            county: 'KISII',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f49',
            },
            ward_id: 1280,
            name: 'Kiamokama',
            subcounty_id: 316,
            subcounty: 'MASABA SOUTH',
            county_id: 45,
            county: 'KISII',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f4a',
            },
            ward_id: 1278,
            name: 'Masimba',
            subcounty_id: 316,
            subcounty: 'MASABA SOUTH',
            county_id: 45,
            county: 'KISII',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f4b',
            },
            ward_id: 1277,
            name: 'Nyamasibi',
            subcounty_id: 316,
            subcounty: 'MASABA SOUTH',
            county_id: 45,
            county: 'KISII',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f4c',
            },
            ward_id: 1285,
            name: 'Bobasi Bogetaorio',
            subcounty_id: 317,
            subcounty: 'NYAMACHE',
            county_id: 45,
            county: 'KISII',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f4d',
            },
            ward_id: 1283,
            name: 'Bobasi Central',
            subcounty_id: 317,
            subcounty: 'NYAMACHE',
            county_id: 45,
            county: 'KISII',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f4e',
            },
            ward_id: 1282,
            name: 'Masige East',
            subcounty_id: 317,
            subcounty: 'NYAMACHE',
            county_id: 45,
            county: 'KISII',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f4f',
            },
            ward_id: 1281,
            name: 'Masige West',
            subcounty_id: 317,
            subcounty: 'NYAMACHE',
            county_id: 45,
            county: 'KISII',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f50',
            },
            ward_id: 1284,
            name: 'Nyacheki',
            subcounty_id: 317,
            subcounty: 'NYAMACHE',
            county_id: 45,
            county: 'KISII',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f51',
            },
            ward_id: 1286,
            name: 'Bassi Chache',
            subcounty_id: 318,
            subcounty: 'SAMETA',
            county_id: 45,
            county: 'KISII',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f52',
            },
            ward_id: 1288,
            name: 'Bobasi Boitangare',
            subcounty_id: 318,
            subcounty: 'SAMETA',
            county_id: 45,
            county: 'KISII',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f53',
            },
            ward_id: 1287,
            name: 'Sameta/Mokworero',
            subcounty_id: 318,
            subcounty: 'SAMETA',
            county_id: 45,
            county: 'KISII',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f54',
            },
            ward_id: 820,
            name: 'KAJULU',
            subcounty_id: 285,
            subcounty: 'KISUMU EAST',
            county_id: 42,
            county: 'KISUMU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f55',
            },
            ward_id: 822,
            name: 'KOLWA CENTRAL',
            subcounty_id: 285,
            subcounty: 'KISUMU EAST',
            county_id: 42,
            county: 'KISUMU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f56',
            },
            ward_id: 821,
            name: 'KOLWA EAST',
            subcounty_id: 285,
            subcounty: 'KISUMU EAST',
            county_id: 42,
            county: 'KISUMU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f57',
            },
            ward_id: 623,
            name: 'MANYATTA B',
            subcounty_id: 285,
            subcounty: 'KISUMU EAST',
            county_id: 42,
            county: 'KISUMU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f58',
            },
            ward_id: 640,
            name: 'NYALENDA A',
            subcounty_id: 285,
            subcounty: 'KISUMU EAST',
            county_id: 42,
            county: 'KISUMU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f59',
            },
            ward_id: 695,
            name: 'KONDELE',
            subcounty_id: 286,
            subcounty: 'KISUMU CENTRAL',
            county_id: 42,
            county: 'KISUMU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f5a',
            },
            ward_id: 692,
            name: 'MARKET MILIMANI',
            subcounty_id: 286,
            subcounty: 'KISUMU CENTRAL',
            county_id: 42,
            county: 'KISUMU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f5b',
            },
            ward_id: 829,
            name: 'MIGOSI',
            subcounty_id: 286,
            subcounty: 'KISUMU CENTRAL',
            county_id: 42,
            county: 'KISUMU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f5c',
            },
            ward_id: 697,
            name: 'NYALENDA B',
            subcounty_id: 286,
            subcounty: 'KISUMU CENTRAL',
            county_id: 42,
            county: 'KISUMU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f5d',
            },
            ward_id: 828,
            name: 'RAILWAYS',
            subcounty_id: 286,
            subcounty: 'KISUMU CENTRAL',
            county_id: 42,
            county: 'KISUMU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f5e',
            },
            ward_id: 658,
            name: 'SHAURI MOYO KALOLENI',
            subcounty_id: 286,
            subcounty: 'KISUMU CENTRAL',
            county_id: 42,
            county: 'KISUMU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f5f',
            },
            ward_id: 823,
            name: 'CENTRAL KISUMU',
            subcounty_id: 287,
            subcounty: 'KISUMU WEST',
            county_id: 42,
            county: 'KISUMU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f60',
            },
            ward_id: 825,
            name: 'NORTH KISUMU',
            subcounty_id: 287,
            subcounty: 'KISUMU WEST',
            county_id: 42,
            county: 'KISUMU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f61',
            },
            ward_id: 827,
            name: 'NORTH WEST KISUMU',
            subcounty_id: 287,
            subcounty: 'KISUMU WEST',
            county_id: 42,
            county: 'KISUMU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f62',
            },
            ward_id: 675,
            name: 'SOUTH WEST KISUMU',
            subcounty_id: 287,
            subcounty: 'KISUMU WEST',
            county_id: 42,
            county: 'KISUMU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f63',
            },
            ward_id: 826,
            name: 'WEST KISUMU',
            subcounty_id: 287,
            subcounty: 'KISUMU WEST',
            county_id: 42,
            county: 'KISUMU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f64',
            },
            ward_id: 699,
            name: 'CENTRAL SEME',
            subcounty_id: 288,
            subcounty: 'SEME',
            county_id: 42,
            county: 'KISUMU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f65',
            },
            ward_id: 700,
            name: 'EAST SEME',
            subcounty_id: 288,
            subcounty: 'SEME',
            county_id: 42,
            county: 'KISUMU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f66',
            },
            ward_id: 701,
            name: 'NORTH SEME',
            subcounty_id: 288,
            subcounty: 'SEME',
            county_id: 42,
            county: 'KISUMU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f67',
            },
            ward_id: 698,
            name: 'WEST SEME',
            subcounty_id: 288,
            subcounty: 'SEME',
            county_id: 42,
            county: 'KISUMU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f68',
            },
            ward_id: 708,
            name: 'CHEMELIL',
            subcounty_id: 289,
            subcounty: 'MUHORONI',
            county_id: 42,
            county: 'KISUMU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f69',
            },
            ward_id: 707,
            name: "MASOGO/NYANG'OMA",
            subcounty_id: 289,
            subcounty: 'MUHORONI',
            county_id: 42,
            county: 'KISUMU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f6a',
            },
            ward_id: 705,
            name: 'MIWANI',
            subcounty_id: 289,
            subcounty: 'MUHORONI',
            county_id: 42,
            county: 'KISUMU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f6b',
            },
            ward_id: 709,
            name: 'MUHORONI KORU',
            subcounty_id: 289,
            subcounty: 'MUHORONI',
            county_id: 42,
            county: 'KISUMU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f6c',
            },
            ward_id: 706,
            name: 'OMBEYI',
            subcounty_id: 289,
            subcounty: 'MUHORONI',
            county_id: 42,
            county: 'KISUMU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f6d',
            },
            ward_id: 716,
            name: 'AHERO',
            subcounty_id: 290,
            subcounty: 'NYANDO',
            county_id: 42,
            county: 'KISUMU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f6e',
            },
            ward_id: 715,
            name: 'AWASI/ONJIKO',
            subcounty_id: 290,
            subcounty: 'NYANDO',
            county_id: 42,
            county: 'KISUMU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f6f',
            },
            ward_id: 702,
            name: 'EAST KANO/WAWIDHI',
            subcounty_id: 290,
            subcounty: 'NYANDO',
            county_id: 42,
            county: 'KISUMU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f70',
            },
            ward_id: 703,
            name: 'KABONYO KANYAGWAL',
            subcounty_id: 290,
            subcounty: 'NYANDO',
            county_id: 42,
            county: 'KISUMU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f71',
            },
            ward_id: 704,
            name: 'KOBURA',
            subcounty_id: 290,
            subcounty: 'NYANDO',
            county_id: 42,
            county: 'KISUMU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f72',
            },
            ward_id: 712,
            name: 'CENTRAL NYAKACH',
            subcounty_id: 291,
            subcounty: 'NYAKACH',
            county_id: 42,
            county: 'KISUMU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f73',
            },
            ward_id: 711,
            name: 'NORTH NYAKACH',
            subcounty_id: 291,
            subcounty: 'NYAKACH',
            county_id: 42,
            county: 'KISUMU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f74',
            },
            ward_id: 714,
            name: 'SOUTH EAST NYAKACH',
            subcounty_id: 291,
            subcounty: 'NYAKACH',
            county_id: 42,
            county: 'KISUMU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f75',
            },
            ward_id: 710,
            name: 'SOUTH WEST NYAKACH',
            subcounty_id: 291,
            subcounty: 'NYAKACH',
            county_id: 42,
            county: 'KISUMU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f76',
            },
            ward_id: 713,
            name: 'WEST NYAKACH',
            subcounty_id: 291,
            subcounty: 'NYAKACH',
            county_id: 42,
            county: 'KISUMU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f77',
            },
            ward_id: 1065,
            name: 'MUTHA',
            subcounty_id: 83,
            subcounty: 'IKUTHA',
            county_id: 15,
            county: 'KITUI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f78',
            },
            ward_id: 1066,
            name: 'MUTOMO/KIBWEA',
            subcounty_id: 83,
            subcounty: 'IKUTHA',
            county_id: 15,
            county: 'KITUI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f79',
            },
            ward_id: 1289,
            name: 'Kyangwithywa West',
            subcounty_id: 84,
            subcounty: 'KATULANI',
            county_id: 15,
            county: 'KITUI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f7a',
            },
            ward_id: 1290,
            name: 'Mulango',
            subcounty_id: 84,
            subcounty: 'KATULANI',
            county_id: 15,
            county: 'KITUI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f7b',
            },
            ward_id: 968,
            name: 'KYANGWITHYA EAST',
            subcounty_id: 86,
            subcounty: 'KITUI CENTRAL',
            county_id: 15,
            county: 'KITUI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f7c',
            },
            ward_id: 252,
            name: 'KYANGWITHYA WEST',
            subcounty_id: 86,
            subcounty: 'KITUI CENTRAL',
            county_id: 15,
            county: 'KITUI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f7d',
            },
            ward_id: 250,
            name: 'MIAMBANI',
            subcounty_id: 86,
            subcounty: 'KITUI CENTRAL',
            county_id: 15,
            county: 'KITUI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f7e',
            },
            ward_id: 967,
            name: 'MULANGO',
            subcounty_id: 86,
            subcounty: 'KITUI CENTRAL',
            county_id: 15,
            county: 'KITUI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f7f',
            },
            ward_id: 251,
            name: 'TOWNSHIP',
            subcounty_id: 86,
            subcounty: 'KITUI CENTRAL',
            county_id: 15,
            county: 'KITUI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f80',
            },
            ward_id: 391,
            name: 'KAUWI',
            subcounty_id: 87,
            subcounty: 'KITUI WEST',
            county_id: 15,
            county: 'KITUI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f81',
            },
            ward_id: 393,
            name: 'KWA MUTONGA/KITHUMULA',
            subcounty_id: 87,
            subcounty: 'KITUI WEST',
            county_id: 15,
            county: 'KITUI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f82',
            },
            ward_id: 392,
            name: 'MATINYANI',
            subcounty_id: 87,
            subcounty: 'KITUI WEST',
            county_id: 15,
            county: 'KITUI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f83',
            },
            ward_id: 390,
            name: 'MUTONGONI',
            subcounty_id: 87,
            subcounty: 'KITUI WEST',
            county_id: 15,
            county: 'KITUI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f84',
            },
            ward_id: 1298,
            name: 'Kwa Mutonga/Kithumula',
            subcounty_id: 90,
            subcounty: 'MATINYANI',
            county_id: 15,
            county: 'KITUI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f85',
            },
            ward_id: 1297,
            name: 'Matinyani',
            subcounty_id: 90,
            subcounty: 'MATINYANI',
            county_id: 15,
            county: 'KITUI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f86',
            },
            ward_id: 1304,
            name: 'Endau/Malalani',
            subcounty_id: 93,
            subcounty: 'MUTITU',
            county_id: 15,
            county: 'KITUI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f87',
            },
            ward_id: 1303,
            name: 'Voo/Kyamatu',
            subcounty_id: 93,
            subcounty: 'MUTITU',
            county_id: 15,
            county: 'KITUI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f88',
            },
            ward_id: 1310,
            name: 'Central',
            subcounty_id: 96,
            subcounty: 'MWINGI CENTRAL',
            county_id: 15,
            county: 'KITUI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f89',
            },
            ward_id: 1311,
            name: 'Kivou',
            subcounty_id: 96,
            subcounty: 'MWINGI CENTRAL',
            county_id: 15,
            county: 'KITUI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f8a',
            },
            ward_id: 1315,
            name: 'Mui',
            subcounty_id: 96,
            subcounty: 'MWINGI CENTRAL',
            county_id: 15,
            county: 'KITUI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f8b',
            },
            ward_id: 1313,
            name: 'Nguni',
            subcounty_id: 96,
            subcounty: 'MWINGI CENTRAL',
            county_id: 15,
            county: 'KITUI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f8c',
            },
            ward_id: 1314,
            name: 'Nuu',
            subcounty_id: 96,
            subcounty: 'MWINGI CENTRAL',
            county_id: 15,
            county: 'KITUI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f8d',
            },
            ward_id: 1312,
            name: 'Waita',
            subcounty_id: 96,
            subcounty: 'MWINGI CENTRAL',
            county_id: 15,
            county: 'KITUI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f8e',
            },
            ward_id: 1316,
            name: 'Chuluni',
            subcounty_id: 98,
            subcounty: 'NZAMBANI',
            county_id: 15,
            county: 'KITUI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f8f',
            },
            ward_id: 1317,
            name: 'Nzambani',
            subcounty_id: 98,
            subcounty: 'NZAMBANI',
            county_id: 15,
            county: 'KITUI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f90',
            },
            ward_id: 1294,
            name: 'Kyuso',
            subcounty_id: 1519,
            subcounty: 'Mwingi North',
            county_id: 15,
            county: 'KITUI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f91',
            },
            ward_id: 1302,
            name: 'Mumoni',
            subcounty_id: 1519,
            subcounty: 'Mwingi North',
            county_id: 15,
            county: 'KITUI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f92',
            },
            ward_id: 1293,
            name: 'Ngomeni',
            subcounty_id: 1519,
            subcounty: 'Mwingi North',
            county_id: 15,
            county: 'KITUI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f93',
            },
            ward_id: 1318,
            name: 'Tharaka',
            subcounty_id: 1519,
            subcounty: 'Mwingi North',
            county_id: 15,
            county: 'KITUI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f94',
            },
            ward_id: 1319,
            name: 'Tseikuru',
            subcounty_id: 1519,
            subcounty: 'Mwingi North',
            county_id: 15,
            county: 'KITUI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f95',
            },
            ward_id: 1309,
            name: 'Kiomo/Kyethani',
            subcounty_id: 1520,
            subcounty: 'Mwingi West',
            county_id: 15,
            county: 'KITUI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f96',
            },
            ward_id: 1299,
            name: 'Kyome/Thaana',
            subcounty_id: 1520,
            subcounty: 'Mwingi West',
            county_id: 15,
            county: 'KITUI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f97',
            },
            ward_id: 1301,
            name: 'Migwani',
            subcounty_id: 1520,
            subcounty: 'Mwingi West',
            county_id: 15,
            county: 'KITUI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f98',
            },
            ward_id: 1300,
            name: 'Nguutani',
            subcounty_id: 1520,
            subcounty: 'Mwingi West',
            county_id: 15,
            county: 'KITUI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f99',
            },
            ward_id: 1296,
            name: 'Kanyangi',
            subcounty_id: 1521,
            subcounty: 'Kitui Rural',
            county_id: 15,
            county: 'KITUI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f9a',
            },
            ward_id: 1291,
            name: 'Kisasi',
            subcounty_id: 1521,
            subcounty: 'Kitui Rural',
            county_id: 15,
            county: 'KITUI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f9b',
            },
            ward_id: 1295,
            name: 'Kwavonza/Yatta',
            subcounty_id: 1521,
            subcounty: 'Kitui Rural',
            county_id: 15,
            county: 'KITUI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f9c',
            },
            ward_id: 1292,
            name: 'Mbitini',
            subcounty_id: 1521,
            subcounty: 'Kitui Rural',
            county_id: 15,
            county: 'KITUI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f9d',
            },
            ward_id: 1419,
            name: 'Chuluni',
            subcounty_id: 1522,
            subcounty: 'Kitui East',
            county_id: 15,
            county: 'KITUI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f9e',
            },
            ward_id: 1421,
            name: 'Endau/Malalani',
            subcounty_id: 1522,
            subcounty: 'Kitui East',
            county_id: 15,
            county: 'KITUI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44f9f',
            },
            ward_id: 1422,
            name: 'Mutitu/Kaliku',
            subcounty_id: 1522,
            subcounty: 'Kitui East',
            county_id: 15,
            county: 'KITUI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44fa0',
            },
            ward_id: 1418,
            name: 'Nzambani',
            subcounty_id: 1522,
            subcounty: 'Kitui East',
            county_id: 15,
            county: 'KITUI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44fa1',
            },
            ward_id: 1420,
            name: 'Voo/Kyamatu',
            subcounty_id: 1522,
            subcounty: 'Kitui East',
            county_id: 15,
            county: 'KITUI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44fa2',
            },
            ward_id: 1417,
            name: 'Zombe/Mwitika',
            subcounty_id: 1522,
            subcounty: 'Kitui East',
            county_id: 15,
            county: 'KITUI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44fa3',
            },
            ward_id: 1064,
            name: 'ATHI',
            subcounty_id: 1523,
            subcounty: 'Kitui South',
            county_id: 15,
            county: 'KITUI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44fa4',
            },
            ward_id: 1306,
            name: 'Ikanga/Kyatune',
            subcounty_id: 1523,
            subcounty: 'Kitui South',
            county_id: 15,
            county: 'KITUI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44fa5',
            },
            ward_id: 1062,
            name: 'IKUTHA',
            subcounty_id: 1523,
            subcounty: 'Kitui South',
            county_id: 15,
            county: 'KITUI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44fa6',
            },
            ward_id: 1063,
            name: 'KANZIKO',
            subcounty_id: 1523,
            subcounty: 'Kitui South',
            county_id: 15,
            county: 'KITUI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44fa7',
            },
            ward_id: 1308,
            name: 'Mutha',
            subcounty_id: 1523,
            subcounty: 'Kitui South',
            county_id: 15,
            county: 'KITUI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44fa8',
            },
            ward_id: 1307,
            name: 'Mutomo',
            subcounty_id: 1523,
            subcounty: 'Kitui South',
            county_id: 15,
            county: 'KITUI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44fa9',
            },
            ward_id: 561,
            name: 'CHENGONI/SAMBURU',
            subcounty_id: 7,
            subcounty: 'KINANGO',
            county_id: 2,
            county: 'KWALE',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44faa',
            },
            ward_id: 564,
            name: 'KASEMENI',
            subcounty_id: 7,
            subcounty: 'KINANGO',
            county_id: 2,
            county: 'KWALE',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44fab',
            },
            ward_id: 559,
            name: 'KINANGO',
            subcounty_id: 7,
            subcounty: 'KINANGO',
            county_id: 2,
            county: 'KWALE',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44fac',
            },
            ward_id: 1321,
            name: 'Mackinnon-Road',
            subcounty_id: 7,
            subcounty: 'KINANGO',
            county_id: 2,
            county: 'KWALE',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44fad',
            },
            ward_id: 562,
            name: 'MWAVUMBO',
            subcounty_id: 7,
            subcounty: 'KINANGO',
            county_id: 2,
            county: 'KWALE',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44fae',
            },
            ward_id: 557,
            name: 'NDAVAYA',
            subcounty_id: 7,
            subcounty: 'KINANGO',
            county_id: 2,
            county: 'KWALE',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44faf',
            },
            ward_id: 558,
            name: 'PUMA',
            subcounty_id: 7,
            subcounty: 'KINANGO',
            county_id: 2,
            county: 'KWALE',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44fb0',
            },
            ward_id: 545,
            name: 'DZOMBO',
            subcounty_id: 8,
            subcounty: 'LUNGA LUNGA',
            county_id: 2,
            county: 'KWALE',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44fb1',
            },
            ward_id: 546,
            name: 'MWERENI',
            subcounty_id: 8,
            subcounty: 'LUNGA LUNGA',
            county_id: 2,
            county: 'KWALE',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44fb2',
            },
            ward_id: 544,
            name: 'PONGWE KIKONENI',
            subcounty_id: 8,
            subcounty: 'LUNGA LUNGA',
            county_id: 2,
            county: 'KWALE',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44fb3',
            },
            ward_id: 547,
            name: 'VANGA',
            subcounty_id: 8,
            subcounty: 'LUNGA LUNGA',
            county_id: 2,
            county: 'KWALE',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44fb4',
            },
            ward_id: 553,
            name: 'KUBO SOUTH',
            subcounty_id: 9,
            subcounty: 'MATUGA',
            county_id: 2,
            county: 'KWALE',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44fb5',
            },
            ward_id: 556,
            name: 'MKONGANI',
            subcounty_id: 9,
            subcounty: 'MATUGA',
            county_id: 2,
            county: 'KWALE',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44fb6',
            },
            ward_id: 552,
            name: 'TIWI',
            subcounty_id: 9,
            subcounty: 'MATUGA',
            county_id: 2,
            county: 'KWALE',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44fb7',
            },
            ward_id: 549,
            name: 'TSIMBA GOLINI',
            subcounty_id: 9,
            subcounty: 'MATUGA',
            county_id: 2,
            county: 'KWALE',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44fb8',
            },
            ward_id: 550,
            name: 'WAA NGOMBENI',
            subcounty_id: 9,
            subcounty: 'MATUGA',
            county_id: 2,
            county: 'KWALE',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44fb9',
            },
            ward_id: 673,
            name: 'GOMBATO BONGWE',
            subcounty_id: 10,
            subcounty: 'MSAMBWENI',
            county_id: 2,
            county: 'KWALE',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44fba',
            },
            ward_id: 542,
            name: 'KINONDO',
            subcounty_id: 10,
            subcounty: 'MSAMBWENI',
            county_id: 2,
            county: 'KWALE',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44fbb',
            },
            ward_id: 543,
            name: 'RAMISI',
            subcounty_id: 10,
            subcounty: 'MSAMBWENI',
            county_id: 2,
            county: 'KWALE',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44fbc',
            },
            ward_id: 541,
            name: 'UKUNDA',
            subcounty_id: 10,
            subcounty: 'MSAMBWENI',
            county_id: 2,
            county: 'KWALE',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44fbd',
            },
            ward_id: 1322,
            name: 'Chengoni/Samburu',
            subcounty_id: 11,
            subcounty: 'SAMBURU',
            county_id: 2,
            county: 'KWALE',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44fbe',
            },
            ward_id: 1324,
            name: 'Kasemeni',
            subcounty_id: 11,
            subcounty: 'SAMBURU',
            county_id: 2,
            county: 'KWALE',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44fbf',
            },
            ward_id: 1320,
            name: 'Kinango',
            subcounty_id: 11,
            subcounty: 'SAMBURU',
            county_id: 2,
            county: 'KWALE',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44fc0',
            },
            ward_id: 560,
            name: 'MACKINON ROAD',
            subcounty_id: 11,
            subcounty: 'SAMBURU',
            county_id: 2,
            county: 'KWALE',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44fc1',
            },
            ward_id: 1323,
            name: 'Mwavumbo',
            subcounty_id: 11,
            subcounty: 'SAMBURU',
            county_id: 2,
            county: 'KWALE',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44fc2',
            },
            ward_id: 1325,
            name: 'Ngobit',
            subcounty_id: 204,
            subcounty: 'LAIKIPIA CENTRAL',
            county_id: 31,
            county: 'LAIKIPIA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44fc3',
            },
            ward_id: 1327,
            name: 'Thingithu',
            subcounty_id: 204,
            subcounty: 'LAIKIPIA CENTRAL',
            county_id: 31,
            county: 'LAIKIPIA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44fc4',
            },
            ward_id: 1326,
            name: 'Tigithi',
            subcounty_id: 204,
            subcounty: 'LAIKIPIA CENTRAL',
            county_id: 31,
            county: 'LAIKIPIA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44fc5',
            },
            ward_id: 605,
            name: 'NANYUKI',
            subcounty_id: 205,
            subcounty: 'LAIKIPIA EAST',
            county_id: 31,
            county: 'LAIKIPIA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44fc6',
            },
            ward_id: 781,
            name: 'UMANDE',
            subcounty_id: 205,
            subcounty: 'LAIKIPIA EAST',
            county_id: 31,
            county: 'LAIKIPIA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44fc7',
            },
            ward_id: 785,
            name: 'MUGOGODO EAST',
            subcounty_id: 206,
            subcounty: 'LAIKIPIA NORTH',
            county_id: 31,
            county: 'LAIKIPIA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44fc8',
            },
            ward_id: 784,
            name: 'MUGOGODO WEST',
            subcounty_id: 206,
            subcounty: 'LAIKIPIA NORTH',
            county_id: 31,
            county: 'LAIKIPIA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44fc9',
            },
            ward_id: 783,
            name: 'SEGERA',
            subcounty_id: 206,
            subcounty: 'LAIKIPIA NORTH',
            county_id: 31,
            county: 'LAIKIPIA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44fca',
            },
            ward_id: 782,
            name: 'SOSIAN',
            subcounty_id: 206,
            subcounty: 'LAIKIPIA NORTH',
            county_id: 31,
            county: 'LAIKIPIA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44fcb',
            },
            ward_id: 1026,
            name: 'GITHIGA',
            subcounty_id: 207,
            subcounty: 'LAIKIPIA WEST',
            county_id: 31,
            county: 'LAIKIPIA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44fcc',
            },
            ward_id: 599,
            name: 'MARMANET',
            subcounty_id: 207,
            subcounty: 'LAIKIPIA WEST',
            county_id: 31,
            county: 'LAIKIPIA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44fcd',
            },
            ward_id: 686,
            name: 'OL-MORAN',
            subcounty_id: 207,
            subcounty: 'LAIKIPIA WEST',
            county_id: 31,
            county: 'LAIKIPIA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44fce',
            },
            ward_id: 687,
            name: 'RUMURUTI TOWNSHIP',
            subcounty_id: 207,
            subcounty: 'LAIKIPIA WEST',
            county_id: 31,
            county: 'LAIKIPIA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44fcf',
            },
            ward_id: 601,
            name: 'SALAMA',
            subcounty_id: 207,
            subcounty: 'LAIKIPIA WEST',
            county_id: 31,
            county: 'LAIKIPIA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44fd0',
            },
            ward_id: 600,
            name: 'IGWAMITI',
            subcounty_id: 208,
            subcounty: 'NYAHURURU',
            county_id: 31,
            county: 'LAIKIPIA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44fd1',
            },
            ward_id: 106,
            name: 'BASUBA',
            subcounty_id: 24,
            subcounty: 'LAMU EAST',
            county_id: 5,
            county: 'LAMU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44fd2',
            },
            ward_id: 104,
            name: 'FAZA',
            subcounty_id: 24,
            subcounty: 'LAMU EAST',
            county_id: 5,
            county: 'LAMU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44fd3',
            },
            ward_id: 105,
            name: 'KIUNGA',
            subcounty_id: 24,
            subcounty: 'LAMU EAST',
            county_id: 5,
            county: 'LAMU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44fd4',
            },
            ward_id: 948,
            name: 'BAHARI',
            subcounty_id: 25,
            subcounty: 'LAMU WEST',
            county_id: 5,
            county: 'LAMU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44fd5',
            },
            ward_id: 109,
            name: 'HINDI',
            subcounty_id: 25,
            subcounty: 'LAMU WEST',
            county_id: 5,
            county: 'LAMU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44fd6',
            },
            ward_id: 110,
            name: 'HONGWE',
            subcounty_id: 25,
            subcounty: 'LAMU WEST',
            county_id: 5,
            county: 'LAMU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44fd7',
            },
            ward_id: 108,
            name: 'MKOMAMI',
            subcounty_id: 25,
            subcounty: 'LAMU WEST',
            county_id: 5,
            county: 'LAMU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44fd8',
            },
            ward_id: 947,
            name: 'MKUNUMBI',
            subcounty_id: 25,
            subcounty: 'LAMU WEST',
            county_id: 5,
            county: 'LAMU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44fd9',
            },
            ward_id: 107,
            name: 'SHELLA',
            subcounty_id: 25,
            subcounty: 'LAMU WEST',
            county_id: 5,
            county: 'LAMU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44fda',
            },
            ward_id: 952,
            name: 'WITU',
            subcounty_id: 25,
            subcounty: 'LAMU WEST',
            county_id: 5,
            county: 'LAMU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44fdb',
            },
            ward_id: 150,
            name: 'ATHI RIVER',
            subcounty_id: 101,
            subcounty: 'MAVOKO',
            county_id: 16,
            county: 'MACHAKOS',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44fdc',
            },
            ward_id: 151,
            name: 'KINANIE',
            subcounty_id: 101,
            subcounty: 'MAVOKO',
            county_id: 16,
            county: 'MACHAKOS',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44fdd',
            },
            ward_id: 25,
            name: 'Muthwani',
            subcounty_id: 101,
            subcounty: 'MAVOKO',
            county_id: 16,
            county: 'MACHAKOS',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44fde',
            },
            ward_id: 26,
            name: 'SYOKIMAU-MULOLONGO',
            subcounty_id: 101,
            subcounty: 'MAVOKO',
            county_id: 16,
            county: 'MACHAKOS',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44fdf',
            },
            ward_id: 1462,
            name: 'KALAMA',
            subcounty_id: 102,
            subcounty: 'KALAMA',
            county_id: 16,
            county: 'MACHAKOS',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44fe0',
            },
            ward_id: 1461,
            name: 'Kola',
            subcounty_id: 102,
            subcounty: 'KALAMA',
            county_id: 16,
            county: 'MACHAKOS',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44fe1',
            },
            ward_id: 138,
            name: 'KANGUNDO CENTRAL',
            subcounty_id: 103,
            subcounty: 'KANGUNDO',
            county_id: 16,
            county: 'MACHAKOS',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44fe2',
            },
            ward_id: 139,
            name: 'KANGUNDO EAST',
            subcounty_id: 103,
            subcounty: 'KANGUNDO',
            county_id: 16,
            county: 'MACHAKOS',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44fe3',
            },
            ward_id: 137,
            name: 'KANGUNDO NORTH',
            subcounty_id: 103,
            subcounty: 'KANGUNDO',
            county_id: 16,
            county: 'MACHAKOS',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44fe4',
            },
            ward_id: 140,
            name: 'KANGUNDO WEST',
            subcounty_id: 103,
            subcounty: 'KANGUNDO',
            county_id: 16,
            county: 'MACHAKOS',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44fe5',
            },
            ward_id: 147,
            name: 'KATHIANI CENTRAL',
            subcounty_id: 104,
            subcounty: 'KATHIANI',
            county_id: 16,
            county: 'MACHAKOS',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44fe6',
            },
            ward_id: 149,
            name: 'LOWER KAEWA-KAANI',
            subcounty_id: 104,
            subcounty: 'KATHIANI',
            county_id: 16,
            county: 'MACHAKOS',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44fe7',
            },
            ward_id: 146,
            name: 'MITAMBONI',
            subcounty_id: 104,
            subcounty: 'KATHIANI',
            county_id: 16,
            county: 'MACHAKOS',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44fe8',
            },
            ward_id: 148,
            name: 'UPPER KAEWA-IVETI',
            subcounty_id: 104,
            subcounty: 'KATHIANI',
            county_id: 16,
            county: 'MACHAKOS',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44fe9',
            },
            ward_id: 27,
            name: 'KALAMA',
            subcounty_id: 105,
            subcounty: 'MACHAKOS TOWN',
            county_id: 16,
            county: 'MACHAKOS',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44fea',
            },
            ward_id: 33,
            name: 'KOLA',
            subcounty_id: 105,
            subcounty: 'MACHAKOS TOWN',
            county_id: 16,
            county: 'MACHAKOS',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44feb',
            },
            ward_id: 30,
            name: 'MACHAKOS CENTRAL',
            subcounty_id: 105,
            subcounty: 'MACHAKOS TOWN',
            county_id: 16,
            county: 'MACHAKOS',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44fec',
            },
            ward_id: 28,
            name: 'MUA',
            subcounty_id: 105,
            subcounty: 'MACHAKOS TOWN',
            county_id: 16,
            county: 'MACHAKOS',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44fed',
            },
            ward_id: 31,
            name: 'MUMBUNI NORTH',
            subcounty_id: 105,
            subcounty: 'MACHAKOS TOWN',
            county_id: 16,
            county: 'MACHAKOS',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44fee',
            },
            ward_id: 29,
            name: 'MUTITUNI',
            subcounty_id: 105,
            subcounty: 'MACHAKOS TOWN',
            county_id: 16,
            county: 'MACHAKOS',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44fef',
            },
            ward_id: 32,
            name: 'MUVUTI-KIIMA-KIMWE',
            subcounty_id: 105,
            subcounty: 'MACHAKOS TOWN',
            county_id: 16,
            county: 'MACHAKOS',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44ff0',
            },
            ward_id: 129,
            name: 'EKALAKALA',
            subcounty_id: 106,
            subcounty: 'MASINGA',
            county_id: 16,
            county: 'MACHAKOS',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44ff1',
            },
            ward_id: 127,
            name: 'KIVAA',
            subcounty_id: 106,
            subcounty: 'MASINGA',
            county_id: 16,
            county: 'MACHAKOS',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44ff2',
            },
            ward_id: 128,
            name: 'MASINGA CENTRAL',
            subcounty_id: 106,
            subcounty: 'MASINGA',
            county_id: 16,
            county: 'MACHAKOS',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44ff3',
            },
            ward_id: 130,
            name: 'MUTHESYA',
            subcounty_id: 106,
            subcounty: 'MASINGA',
            county_id: 16,
            county: 'MACHAKOS',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44ff4',
            },
            ward_id: 131,
            name: 'Ndithini',
            subcounty_id: 106,
            subcounty: 'MASINGA',
            county_id: 16,
            county: 'MACHAKOS',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44ff5',
            },
            ward_id: 145,
            name: 'KYELENI',
            subcounty_id: 107,
            subcounty: 'MATUNGULU',
            county_id: 16,
            county: 'MACHAKOS',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44ff6',
            },
            ward_id: 143,
            name: 'MATUNGULU EAST',
            subcounty_id: 107,
            subcounty: 'MATUNGULU',
            county_id: 16,
            county: 'MACHAKOS',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44ff7',
            },
            ward_id: 142,
            name: 'MATUNGULU NORTH',
            subcounty_id: 107,
            subcounty: 'MATUNGULU',
            county_id: 16,
            county: 'MACHAKOS',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44ff8',
            },
            ward_id: 144,
            name: 'MATUNGULU WEST',
            subcounty_id: 107,
            subcounty: 'MATUNGULU',
            county_id: 16,
            county: 'MACHAKOS',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44ff9',
            },
            ward_id: 141,
            name: 'TALA',
            subcounty_id: 107,
            subcounty: 'MATUNGULU',
            county_id: 16,
            county: 'MACHAKOS',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44ffa',
            },
            ward_id: 39,
            name: 'KIBAUNI',
            subcounty_id: 108,
            subcounty: 'MWALA',
            county_id: 16,
            county: 'MACHAKOS',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44ffb',
            },
            ward_id: 35,
            name: 'MAKUTANO-MWALA',
            subcounty_id: 108,
            subcounty: 'MWALA',
            county_id: 16,
            county: 'MACHAKOS',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44ffc',
            },
            ward_id: 36,
            name: 'MASII',
            subcounty_id: 108,
            subcounty: 'MWALA',
            county_id: 16,
            county: 'MACHAKOS',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44ffd',
            },
            ward_id: 34,
            name: 'MBIUNI',
            subcounty_id: 108,
            subcounty: 'MWALA',
            county_id: 16,
            county: 'MACHAKOS',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44ffe',
            },
            ward_id: 37,
            name: 'MUTHETHENI',
            subcounty_id: 108,
            subcounty: 'MWALA',
            county_id: 16,
            county: 'MACHAKOS',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f44fff',
            },
            ward_id: 38,
            name: 'WAMUNYU',
            subcounty_id: 108,
            subcounty: 'MWALA',
            county_id: 16,
            county: 'MACHAKOS',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45000',
            },
            ward_id: 135,
            name: 'IKOMBE',
            subcounty_id: 109,
            subcounty: 'YATTA',
            county_id: 16,
            county: 'MACHAKOS',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45001',
            },
            ward_id: 136,
            name: 'KATANGI',
            subcounty_id: 109,
            subcounty: 'YATTA',
            county_id: 16,
            county: 'MACHAKOS',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45002',
            },
            ward_id: 134,
            name: 'KITHIMANI',
            subcounty_id: 109,
            subcounty: 'YATTA',
            county_id: 16,
            county: 'MACHAKOS',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45003',
            },
            ward_id: 133,
            name: 'MATUU',
            subcounty_id: 109,
            subcounty: 'YATTA',
            county_id: 16,
            county: 'MACHAKOS',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45004',
            },
            ward_id: 132,
            name: 'NDALANI',
            subcounty_id: 109,
            subcounty: 'YATTA',
            county_id: 16,
            county: 'MACHAKOS',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45005',
            },
            ward_id: 1331,
            name: 'Kathonzweni',
            subcounty_id: 110,
            subcounty: 'KATHONZWENI',
            county_id: 17,
            county: 'MAKUENI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45006',
            },
            ward_id: 1330,
            name: 'Kitise/Kithuki',
            subcounty_id: 110,
            subcounty: 'KATHONZWENI',
            county_id: 17,
            county: 'MAKUENI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45007',
            },
            ward_id: 1329,
            name: 'Mavindini',
            subcounty_id: 110,
            subcounty: 'KATHONZWENI',
            county_id: 17,
            county: 'MAKUENI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45008',
            },
            ward_id: 1332,
            name: 'Ivingoni/Nzambani',
            subcounty_id: 111,
            subcounty: 'KIBWEZI',
            county_id: 17,
            county: 'MAKUENI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45009',
            },
            ward_id: 1053,
            name: 'KIKUMBULYU NORTH',
            subcounty_id: 111,
            subcounty: 'KIBWEZI',
            county_id: 17,
            county: 'MAKUENI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4500a',
            },
            ward_id: 1054,
            name: 'KIKUMBULYU SOUTH',
            subcounty_id: 111,
            subcounty: 'KIBWEZI',
            county_id: 17,
            county: 'MAKUENI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4500b',
            },
            ward_id: 1335,
            name: 'Masongaleni',
            subcounty_id: 111,
            subcounty: 'KIBWEZI',
            county_id: 17,
            county: 'MAKUENI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4500c',
            },
            ward_id: 1334,
            name: 'Mtitio Andei',
            subcounty_id: 111,
            subcounty: 'KIBWEZI',
            county_id: 17,
            county: 'MAKUENI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4500d',
            },
            ward_id: 1333,
            name: 'Thange',
            subcounty_id: 111,
            subcounty: 'KIBWEZI',
            county_id: 17,
            county: 'MAKUENI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4500e',
            },
            ward_id: 1337,
            name: 'Ilima',
            subcounty_id: 112,
            subcounty: 'KILUNGU',
            county_id: 17,
            county: 'MAKUENI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4500f',
            },
            ward_id: 1336,
            name: 'Kilungu',
            subcounty_id: 112,
            subcounty: 'KILUNGU',
            county_id: 17,
            county: 'MAKUENI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45010',
            },
            ward_id: 1055,
            name: 'MAKINDU',
            subcounty_id: 113,
            subcounty: 'MAKINDU',
            county_id: 17,
            county: 'MAKUENI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45011',
            },
            ward_id: 1060,
            name: 'NGUUMO',
            subcounty_id: 113,
            subcounty: 'MAKINDU',
            county_id: 17,
            county: 'MAKUENI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45012',
            },
            ward_id: 275,
            name: 'KATHONZWENI',
            subcounty_id: 114,
            subcounty: 'MAKUENI',
            county_id: 17,
            county: 'MAKUENI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45013',
            },
            ward_id: 1410,
            name: 'Kee',
            subcounty_id: 114,
            subcounty: 'MAKUENI',
            county_id: 17,
            county: 'MAKUENI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45014',
            },
            ward_id: 274,
            name: 'KITISE/KITHUKI',
            subcounty_id: 114,
            subcounty: 'MAKUENI',
            county_id: 17,
            county: 'MAKUENI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45015',
            },
            ward_id: 273,
            name: 'MAVINDINI',
            subcounty_id: 114,
            subcounty: 'MAKUENI',
            county_id: 17,
            county: 'MAKUENI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45016',
            },
            ward_id: 277,
            name: 'MBITINI',
            subcounty_id: 114,
            subcounty: 'MAKUENI',
            county_id: 17,
            county: 'MAKUENI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45017',
            },
            ward_id: 272,
            name: 'MUVAU/KIKUMINI',
            subcounty_id: 114,
            subcounty: 'MAKUENI',
            county_id: 17,
            county: 'MAKUENI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45018',
            },
            ward_id: 276,
            name: 'NZAUI/KILILI/KALAMBA',
            subcounty_id: 114,
            subcounty: 'MAKUENI',
            county_id: 17,
            county: 'MAKUENI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45019',
            },
            ward_id: 1409,
            name: 'Ukia',
            subcounty_id: 114,
            subcounty: 'MAKUENI',
            county_id: 17,
            county: 'MAKUENI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4501a',
            },
            ward_id: 271,
            name: 'WOTE',
            subcounty_id: 114,
            subcounty: 'MAKUENI',
            county_id: 17,
            county: 'MAKUENI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4501b',
            },
            ward_id: 1340,
            name: 'Kalawa',
            subcounty_id: 115,
            subcounty: 'MBOONI EAST',
            county_id: 17,
            county: 'MAKUENI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4501c',
            },
            ward_id: 1338,
            name: 'Kisau/Kiteta',
            subcounty_id: 115,
            subcounty: 'MBOONI EAST',
            county_id: 17,
            county: 'MAKUENI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4501d',
            },
            ward_id: 1339,
            name: 'Waia/Kako',
            subcounty_id: 115,
            subcounty: 'MBOONI EAST',
            county_id: 17,
            county: 'MAKUENI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4501e',
            },
            ward_id: 1343,
            name: 'Kithungo/Kitundu',
            subcounty_id: 116,
            subcounty: 'MBOONI WEST',
            county_id: 17,
            county: 'MAKUENI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4501f',
            },
            ward_id: 1342,
            name: 'Mbooni',
            subcounty_id: 116,
            subcounty: 'MBOONI WEST',
            county_id: 17,
            county: 'MAKUENI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45020',
            },
            ward_id: 1341,
            name: 'Tulimani',
            subcounty_id: 116,
            subcounty: 'MBOONI WEST',
            county_id: 17,
            county: 'MAKUENI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45021',
            },
            ward_id: 1344,
            name: 'Kasikeu',
            subcounty_id: 117,
            subcounty: 'MUKAA',
            county_id: 17,
            county: 'MAKUENI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45022',
            },
            ward_id: 1346,
            name: 'Kiima Kiu/Kalanzoni',
            subcounty_id: 117,
            subcounty: 'MUKAA',
            county_id: 17,
            county: 'MAKUENI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45023',
            },
            ward_id: 1345,
            name: 'Mukaa',
            subcounty_id: 117,
            subcounty: 'MUKAA',
            county_id: 17,
            county: 'MAKUENI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45024',
            },
            ward_id: 1052,
            name: 'EMALI/MULALA',
            subcounty_id: 118,
            subcounty: 'NZAUI',
            county_id: 17,
            county: 'MAKUENI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45025',
            },
            ward_id: 1348,
            name: 'Mbitini',
            subcounty_id: 118,
            subcounty: 'NZAUI',
            county_id: 17,
            county: 'MAKUENI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45026',
            },
            ward_id: 1059,
            name: 'NGUU/MASUMBA',
            subcounty_id: 118,
            subcounty: 'NZAUI',
            county_id: 17,
            county: 'MAKUENI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45027',
            },
            ward_id: 1347,
            name: 'Nzaui/Kilili/Kalamba',
            subcounty_id: 118,
            subcounty: 'NZAUI',
            county_id: 17,
            county: 'MAKUENI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45028',
            },
            ward_id: 949,
            name: 'DANDU',
            subcounty_id: 45,
            subcounty: 'MANDERA WEST',
            county_id: 9,
            county: 'MANDERA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45029',
            },
            ward_id: 950,
            name: 'GITHER',
            subcounty_id: 45,
            subcounty: 'MANDERA WEST',
            county_id: 9,
            county: 'MANDERA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4502a',
            },
            ward_id: 762,
            name: 'LAGHSURE',
            subcounty_id: 45,
            subcounty: 'MANDERA WEST',
            county_id: 9,
            county: 'MANDERA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4502b',
            },
            ward_id: 288,
            name: 'TAKABA',
            subcounty_id: 45,
            subcounty: 'MANDERA WEST',
            county_id: 9,
            county: 'MANDERA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4502c',
            },
            ward_id: 287,
            name: 'TAKABA SOUTH',
            subcounty_id: 45,
            subcounty: 'MANDERA WEST',
            county_id: 9,
            county: 'MANDERA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4502d',
            },
            ward_id: 1349,
            name: 'Banisa',
            subcounty_id: 46,
            subcounty: 'BANISA',
            county_id: 9,
            county: 'MANDERA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4502e',
            },
            ward_id: 1350,
            name: 'Derkhale',
            subcounty_id: 46,
            subcounty: 'BANISA',
            county_id: 9,
            county: 'MANDERA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4502f',
            },
            ward_id: 1351,
            name: 'Guba',
            subcounty_id: 46,
            subcounty: 'BANISA',
            county_id: 9,
            county: 'MANDERA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45030',
            },
            ward_id: 1353,
            name: 'Kiliwehiri',
            subcounty_id: 46,
            subcounty: 'BANISA',
            county_id: 9,
            county: 'MANDERA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45031',
            },
            ward_id: 1352,
            name: 'Malkamari',
            subcounty_id: 46,
            subcounty: 'BANISA',
            county_id: 9,
            county: 'MANDERA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45032',
            },
            ward_id: 1354,
            name: 'Kutulo',
            subcounty_id: 47,
            subcounty: 'KUTULO',
            county_id: 9,
            county: 'MANDERA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45033',
            },
            ward_id: 773,
            name: 'ALANGO GOF',
            subcounty_id: 48,
            subcounty: 'LAFEY',
            county_id: 9,
            county: 'MANDERA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45034',
            },
            ward_id: 770,
            name: 'FINO',
            subcounty_id: 48,
            subcounty: 'LAFEY',
            county_id: 9,
            county: 'MANDERA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45035',
            },
            ward_id: 771,
            name: 'LAFEY',
            subcounty_id: 48,
            subcounty: 'LAFEY',
            county_id: 9,
            county: 'MANDERA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45036',
            },
            ward_id: 769,
            name: 'LIBEHIA',
            subcounty_id: 48,
            subcounty: 'LAFEY',
            county_id: 9,
            county: 'MANDERA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45037',
            },
            ward_id: 772,
            name: 'WARANKARA',
            subcounty_id: 48,
            subcounty: 'LAFEY',
            county_id: 9,
            county: 'MANDERA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45038',
            },
            ward_id: 1357,
            name: 'Elwak North',
            subcounty_id: 49,
            subcounty: 'MANDERA CENTRAL',
            county_id: 9,
            county: 'MANDERA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45039',
            },
            ward_id: 1356,
            name: 'Elwak South',
            subcounty_id: 49,
            subcounty: 'MANDERA CENTRAL',
            county_id: 9,
            county: 'MANDERA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4503a',
            },
            ward_id: 1358,
            name: 'Shimbir Fatuma',
            subcounty_id: 49,
            subcounty: 'MANDERA CENTRAL',
            county_id: 9,
            county: 'MANDERA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4503b',
            },
            ward_id: 1355,
            name: 'Wargadud',
            subcounty_id: 49,
            subcounty: 'MANDERA CENTRAL',
            county_id: 9,
            county: 'MANDERA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4503c',
            },
            ward_id: 203,
            name: 'ARABIA',
            subcounty_id: 50,
            subcounty: 'MANDERA EAST',
            county_id: 9,
            county: 'MANDERA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4503d',
            },
            ward_id: 765,
            name: 'BULLA MPYA',
            subcounty_id: 50,
            subcounty: 'MANDERA EAST',
            county_id: 9,
            county: 'MANDERA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4503e',
            },
            ward_id: 766,
            name: 'KHALALIO',
            subcounty_id: 50,
            subcounty: 'MANDERA EAST',
            county_id: 9,
            county: 'MANDERA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4503f',
            },
            ward_id: 767,
            name: 'NEBOI',
            subcounty_id: 50,
            subcounty: 'MANDERA EAST',
            county_id: 9,
            county: 'MANDERA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45040',
            },
            ward_id: 768,
            name: 'TOWNSHIP',
            subcounty_id: 50,
            subcounty: 'MANDERA EAST',
            county_id: 9,
            county: 'MANDERA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45041',
            },
            ward_id: 763,
            name: 'ASHABITO',
            subcounty_id: 51,
            subcounty: 'MANDERA NORTH',
            county_id: 9,
            county: 'MANDERA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45042',
            },
            ward_id: 764,
            name: 'GUTICHA',
            subcounty_id: 51,
            subcounty: 'MANDERA NORTH',
            county_id: 9,
            county: 'MANDERA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45043',
            },
            ward_id: 200,
            name: 'MAROTHILE',
            subcounty_id: 51,
            subcounty: 'MANDERA NORTH',
            county_id: 9,
            county: 'MANDERA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45044',
            },
            ward_id: 201,
            name: 'RHAMU',
            subcounty_id: 51,
            subcounty: 'MANDERA NORTH',
            county_id: 9,
            county: 'MANDERA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45045',
            },
            ward_id: 202,
            name: 'RHAMU DIMTU',
            subcounty_id: 51,
            subcounty: 'MANDERA NORTH',
            county_id: 9,
            county: 'MANDERA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45046',
            },
            ward_id: 1363,
            name: 'Central',
            subcounty_id: 53,
            subcounty: 'Saku',
            county_id: 10,
            county: 'MARSABIT',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45047',
            },
            ward_id: 1362,
            name: 'Karare',
            subcounty_id: 53,
            subcounty: 'Saku',
            county_id: 10,
            county: 'MARSABIT',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45048',
            },
            ward_id: 1361,
            name: 'Sagante/Jaldesa',
            subcounty_id: 53,
            subcounty: 'Saku',
            county_id: 10,
            county: 'MARSABIT',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45049',
            },
            ward_id: 1429,
            name: 'Kargi/South Horr',
            subcounty_id: 55,
            subcounty: 'LAISAMIS',
            county_id: 10,
            county: 'MARSABIT',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4504a',
            },
            ward_id: 1366,
            name: 'Korr/Ngurunit',
            subcounty_id: 55,
            subcounty: 'LAISAMIS',
            county_id: 10,
            county: 'MARSABIT',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4504b',
            },
            ward_id: 1368,
            name: 'Laisamis',
            subcounty_id: 55,
            subcounty: 'LAISAMIS',
            county_id: 10,
            county: 'MARSABIT',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4504c',
            },
            ward_id: 1367,
            name: 'Log logo',
            subcounty_id: 55,
            subcounty: 'LAISAMIS',
            county_id: 10,
            county: 'MARSABIT',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4504d',
            },
            ward_id: 1430,
            name: 'Loiyangalani',
            subcounty_id: 55,
            subcounty: 'LAISAMIS',
            county_id: 10,
            county: 'MARSABIT',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4504e',
            },
            ward_id: 204,
            name: 'BUTIYE',
            subcounty_id: 56,
            subcounty: 'MOYALE',
            county_id: 10,
            county: 'MARSABIT',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4504f',
            },
            ward_id: 207,
            name: 'GOLBO',
            subcounty_id: 56,
            subcounty: 'MOYALE',
            county_id: 10,
            county: 'MARSABIT',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45050',
            },
            ward_id: 206,
            name: 'HEILLU/MANYATTA',
            subcounty_id: 56,
            subcounty: 'MOYALE',
            county_id: 10,
            county: 'MARSABIT',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45051',
            },
            ward_id: 315,
            name: 'MOYALE TOWNSHIP',
            subcounty_id: 56,
            subcounty: 'MOYALE',
            county_id: 10,
            county: 'MARSABIT',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45052',
            },
            ward_id: 1428,
            name: 'Obbu',
            subcounty_id: 56,
            subcounty: 'MOYALE',
            county_id: 10,
            county: 'MARSABIT',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45053',
            },
            ward_id: 1427,
            name: 'Sololo',
            subcounty_id: 56,
            subcounty: 'MOYALE',
            county_id: 10,
            county: 'MARSABIT',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45054',
            },
            ward_id: 1431,
            name: 'Uran',
            subcounty_id: 56,
            subcounty: 'MOYALE',
            county_id: 10,
            county: 'MARSABIT',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45055',
            },
            ward_id: 318,
            name: 'DUKANA',
            subcounty_id: 57,
            subcounty: 'NORTH HORR',
            county_id: 10,
            county: 'MARSABIT',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45056',
            },
            ward_id: 209,
            name: 'ILLERET',
            subcounty_id: 57,
            subcounty: 'NORTH HORR',
            county_id: 10,
            county: 'MARSABIT',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45057',
            },
            ward_id: 1433,
            name: 'MAIKONA',
            subcounty_id: 57,
            subcounty: 'NORTH HORR',
            county_id: 10,
            county: 'MARSABIT',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45058',
            },
            ward_id: 208,
            name: 'NORTH HORR',
            subcounty_id: 57,
            subcounty: 'NORTH HORR',
            county_id: 10,
            county: 'MARSABIT',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45059',
            },
            ward_id: 1432,
            name: 'TURBI',
            subcounty_id: 57,
            subcounty: 'NORTH HORR',
            county_id: 10,
            county: 'MARSABIT',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4505a',
            },
            ward_id: 317,
            name: 'OBBU',
            subcounty_id: 58,
            subcounty: '002',
            county_id: 10,
            county: 'MARSABIT',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4505b',
            },
            ward_id: 205,
            name: 'SOLOLO',
            subcounty_id: 58,
            subcounty: '002',
            county_id: 10,
            county: 'MARSABIT',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4505c',
            },
            ward_id: 316,
            name: 'URAN',
            subcounty_id: 58,
            subcounty: '002',
            county_id: 10,
            county: 'MARSABIT',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4505d',
            },
            ward_id: 1372,
            name: 'Kibirichia',
            subcounty_id: 62,
            subcounty: 'BUURI EAST',
            county_id: 12,
            county: 'MERU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4505e',
            },
            ward_id: 1074,
            name: 'Kiirua/Naari',
            subcounty_id: 62,
            subcounty: 'BUURI EAST',
            county_id: 12,
            county: 'MERU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4505f',
            },
            ward_id: 1075,
            name: 'Ruiri/Rwarera',
            subcounty_id: 62,
            subcounty: 'BUURI EAST',
            county_id: 12,
            county: 'MERU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45060',
            },
            ward_id: 1078,
            name: 'Kisima',
            subcounty_id: 63,
            subcounty: 'BUURI WEST',
            county_id: 12,
            county: 'MERU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45061',
            },
            ward_id: 1077,
            name: 'Timau',
            subcounty_id: 63,
            subcounty: 'BUURI WEST',
            county_id: 12,
            county: 'MERU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45062',
            },
            ward_id: 215,
            name: "AKIRANG'ONDU",
            subcounty_id: 64,
            subcounty: 'IGEMBE CENTRAL',
            county_id: 12,
            county: 'MERU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45063',
            },
            ward_id: 216,
            name: 'ATHIRU RUUJINE',
            subcounty_id: 64,
            subcounty: 'IGEMBE CENTRAL',
            county_id: 12,
            county: 'MERU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45064',
            },
            ward_id: 219,
            name: 'KANGETA',
            subcounty_id: 64,
            subcounty: 'IGEMBE CENTRAL',
            county_id: 12,
            county: 'MERU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45065',
            },
            ward_id: 217,
            name: 'KIENGU/IGEMBE EAST',
            subcounty_id: 64,
            subcounty: 'IGEMBE CENTRAL',
            county_id: 12,
            county: 'MERU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45066',
            },
            ward_id: 218,
            name: 'NJIA',
            subcounty_id: 64,
            subcounty: 'IGEMBE CENTRAL',
            county_id: 12,
            county: 'MERU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45067',
            },
            ward_id: 224,
            name: 'AMWATHI',
            subcounty_id: 65,
            subcounty: 'IGEMBE NORTH',
            county_id: 12,
            county: 'MERU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45068',
            },
            ward_id: 220,
            name: 'ANTUAMBUI',
            subcounty_id: 65,
            subcounty: 'IGEMBE NORTH',
            county_id: 12,
            county: 'MERU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45069',
            },
            ward_id: 222,
            name: 'ANTUBETWE KIONGO',
            subcounty_id: 65,
            subcounty: 'IGEMBE NORTH',
            county_id: 12,
            county: 'MERU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4506a',
            },
            ward_id: 223,
            name: 'NAATHU',
            subcounty_id: 65,
            subcounty: 'IGEMBE NORTH',
            county_id: 12,
            county: 'MERU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4506b',
            },
            ward_id: 221,
            name: 'NTUNENE',
            subcounty_id: 65,
            subcounty: 'IGEMBE NORTH',
            county_id: 12,
            county: 'MERU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4506c',
            },
            ward_id: 213,
            name: 'AKACHIU',
            subcounty_id: 66,
            subcounty: 'IGEMBE SOUTH',
            county_id: 12,
            county: 'MERU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4506d',
            },
            ward_id: 212,
            name: 'ATHIRU GAITI',
            subcounty_id: 66,
            subcounty: 'IGEMBE SOUTH',
            county_id: 12,
            county: 'MERU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4506e',
            },
            ward_id: 214,
            name: 'KANUNI',
            subcounty_id: 66,
            subcounty: 'IGEMBE SOUTH',
            county_id: 12,
            county: 'MERU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4506f',
            },
            ward_id: 211,
            name: 'KIEGOI/ANTUBOCHIU',
            subcounty_id: 66,
            subcounty: 'IGEMBE SOUTH',
            county_id: 12,
            county: 'MERU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45070',
            },
            ward_id: 210,
            name: 'MAUA',
            subcounty_id: 66,
            subcounty: 'IGEMBE SOUTH',
            county_id: 12,
            county: 'MERU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45071',
            },
            ward_id: 235,
            name: 'MUNICIPALITY',
            subcounty_id: 67,
            subcounty: 'IMENTI NORTH',
            county_id: 12,
            county: 'MERU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45072',
            },
            ward_id: 236,
            name: 'NTIMA EAST',
            subcounty_id: 67,
            subcounty: 'IMENTI NORTH',
            county_id: 12,
            county: 'MERU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45073',
            },
            ward_id: 237,
            name: 'NTIMA WEST',
            subcounty_id: 67,
            subcounty: 'IMENTI NORTH',
            county_id: 12,
            county: 'MERU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45074',
            },
            ward_id: 239,
            name: 'NYAKI EAST',
            subcounty_id: 67,
            subcounty: 'IMENTI NORTH',
            county_id: 12,
            county: 'MERU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45075',
            },
            ward_id: 238,
            name: 'NYAKI WEST',
            subcounty_id: 67,
            subcounty: 'IMENTI NORTH',
            county_id: 12,
            county: 'MERU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45076',
            },
            ward_id: 243,
            name: 'ABOGETA EAST',
            subcounty_id: 68,
            subcounty: 'IMENTI SOUTH',
            county_id: 12,
            county: 'MERU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45077',
            },
            ward_id: 244,
            name: 'ABOGETA WEST',
            subcounty_id: 68,
            subcounty: 'IMENTI SOUTH',
            county_id: 12,
            county: 'MERU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45078',
            },
            ward_id: 241,
            name: 'IGOJI EAST',
            subcounty_id: 68,
            subcounty: 'IMENTI SOUTH',
            county_id: 12,
            county: 'MERU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45079',
            },
            ward_id: 242,
            name: 'IGOJI WEST',
            subcounty_id: 68,
            subcounty: 'IMENTI SOUTH',
            county_id: 12,
            county: 'MERU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4507a',
            },
            ward_id: 240,
            name: 'MITUNGUU',
            subcounty_id: 68,
            subcounty: 'IMENTI SOUTH',
            county_id: 12,
            county: 'MERU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4507b',
            },
            ward_id: 245,
            name: 'NKUENE',
            subcounty_id: 68,
            subcounty: 'IMENTI SOUTH',
            county_id: 12,
            county: 'MERU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4507c',
            },
            ward_id: 1369,
            name: 'Abothuguchi Central',
            subcounty_id: 69,
            subcounty: 'MERU CENTRAL',
            county_id: 12,
            county: 'MERU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4507d',
            },
            ward_id: 1370,
            name: 'Abothuguchi West',
            subcounty_id: 69,
            subcounty: 'MERU CENTRAL',
            county_id: 12,
            county: 'MERU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4507e',
            },
            ward_id: 1371,
            name: 'Kiagu',
            subcounty_id: 69,
            subcounty: 'MERU CENTRAL',
            county_id: 12,
            county: 'MERU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4507f',
            },
            ward_id: 1076,
            name: 'Mwanganthia',
            subcounty_id: 69,
            subcounty: 'MERU CENTRAL',
            county_id: 12,
            county: 'MERU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45080',
            },
            ward_id: 1375,
            name: 'Kiguchwa',
            subcounty_id: 70,
            subcounty: 'TIGANIA CENTRAL',
            county_id: 12,
            county: 'MERU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45081',
            },
            ward_id: 1374,
            name: 'Mikinduri',
            subcounty_id: 70,
            subcounty: 'TIGANIA CENTRAL',
            county_id: 12,
            county: 'MERU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45082',
            },
            ward_id: 1373,
            name: 'Thangatha',
            subcounty_id: 70,
            subcounty: 'TIGANIA CENTRAL',
            county_id: 12,
            county: 'MERU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45083',
            },
            ward_id: 234,
            name: 'KARAMA',
            subcounty_id: 71,
            subcounty: 'TIGANIA EAST',
            county_id: 12,
            county: 'MERU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45084',
            },
            ward_id: 233,
            name: 'MUTHARA',
            subcounty_id: 71,
            subcounty: 'TIGANIA EAST',
            county_id: 12,
            county: 'MERU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45085',
            },
            ward_id: 226,
            name: 'AKITHII',
            subcounty_id: 72,
            subcounty: 'TIGANIA WEST',
            county_id: 12,
            county: 'MERU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45086',
            },
            ward_id: 225,
            name: 'ATHWANA',
            subcounty_id: 72,
            subcounty: 'TIGANIA WEST',
            county_id: 12,
            county: 'MERU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45087',
            },
            ward_id: 227,
            name: 'KIANJAI',
            subcounty_id: 72,
            subcounty: 'TIGANIA WEST',
            county_id: 12,
            county: 'MERU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45088',
            },
            ward_id: 229,
            name: 'MBEU',
            subcounty_id: 72,
            subcounty: 'TIGANIA WEST',
            county_id: 12,
            county: 'MERU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45089',
            },
            ward_id: 228,
            name: 'NKOMO',
            subcounty_id: 72,
            subcounty: 'TIGANIA WEST',
            county_id: 12,
            county: 'MERU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4508a',
            },
            ward_id: 8,
            name: 'CENTRAL SAKWA',
            subcounty_id: 300,
            subcounty: 'AWENDO',
            county_id: 44,
            county: 'MIGORI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4508b',
            },
            ward_id: 5,
            name: 'NORTH SAKWA',
            subcounty_id: 300,
            subcounty: 'AWENDO',
            county_id: 44,
            county: 'MIGORI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4508c',
            },
            ward_id: 6,
            name: 'SOUTH SAKWA',
            subcounty_id: 300,
            subcounty: 'AWENDO',
            county_id: 44,
            county: 'MIGORI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4508d',
            },
            ward_id: 7,
            name: 'WEST SAKWA',
            subcounty_id: 300,
            subcounty: 'AWENDO',
            county_id: 44,
            county: 'MIGORI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4508e',
            },
            ward_id: 1408,
            name: 'GOKEHARAKA/GETAMBWEGA',
            subcounty_id: 301,
            subcounty: 'KURIA EAST',
            county_id: 44,
            county: 'MIGORI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4508f',
            },
            ward_id: 123,
            name: 'NTIMARU EAST',
            subcounty_id: 301,
            subcounty: 'KURIA EAST',
            county_id: 44,
            county: 'MIGORI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45090',
            },
            ward_id: 24,
            name: 'NTIMARU WEST',
            subcounty_id: 301,
            subcounty: 'KURIA EAST',
            county_id: 44,
            county: 'MIGORI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45091',
            },
            ward_id: 124,
            name: 'NYABASI EAST',
            subcounty_id: 301,
            subcounty: 'KURIA EAST',
            county_id: 44,
            county: 'MIGORI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45092',
            },
            ward_id: 125,
            name: 'NYABASI WEST',
            subcounty_id: 301,
            subcounty: 'KURIA EAST',
            county_id: 44,
            county: 'MIGORI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45093',
            },
            ward_id: 101,
            name: 'BUKIRA CENTRAL/IKEREGE',
            subcounty_id: 302,
            subcounty: 'KURIA WEST',
            county_id: 44,
            county: 'MIGORI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45094',
            },
            ward_id: 100,
            name: 'BUKIRA EAST',
            subcounty_id: 302,
            subcounty: 'KURIA WEST',
            county_id: 44,
            county: 'MIGORI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45095',
            },
            ward_id: 102,
            name: 'ISIBANIA',
            subcounty_id: 302,
            subcounty: 'KURIA WEST',
            county_id: 44,
            county: 'MIGORI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45096',
            },
            ward_id: 118,
            name: 'MAKERERO',
            subcounty_id: 302,
            subcounty: 'KURIA WEST',
            county_id: 44,
            county: 'MIGORI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45097',
            },
            ward_id: 23,
            name: 'MASABA',
            subcounty_id: 302,
            subcounty: 'KURIA WEST',
            county_id: 44,
            county: 'MIGORI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45098',
            },
            ward_id: 121,
            name: 'NYAMOSENSE/KOMOSOKO',
            subcounty_id: 302,
            subcounty: 'KURIA WEST',
            county_id: 44,
            county: 'MIGORI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45099',
            },
            ward_id: 120,
            name: 'TAGARE',
            subcounty_id: 302,
            subcounty: 'KURIA WEST',
            county_id: 44,
            county: 'MIGORI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4509a',
            },
            ward_id: 98,
            name: 'GOT KACHOLA',
            subcounty_id: 303,
            subcounty: 'NYATIKE',
            county_id: 44,
            county: 'MIGORI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4509b',
            },
            ward_id: 22,
            name: "KACHIENG'",
            subcounty_id: 303,
            subcounty: 'NYATIKE',
            county_id: 44,
            county: 'MIGORI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4509c',
            },
            ward_id: 97,
            name: 'KALER',
            subcounty_id: 303,
            subcounty: 'NYATIKE',
            county_id: 44,
            county: 'MIGORI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4509d',
            },
            ward_id: 94,
            name: 'KANYASA',
            subcounty_id: 303,
            subcounty: 'NYATIKE',
            county_id: 44,
            county: 'MIGORI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4509e',
            },
            ward_id: 96,
            name: 'MACALDER/KANYARWANDA',
            subcounty_id: 303,
            subcounty: 'NYATIKE',
            county_id: 44,
            county: 'MIGORI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4509f',
            },
            ward_id: 99,
            name: 'MUHURU',
            subcounty_id: 303,
            subcounty: 'NYATIKE',
            county_id: 44,
            county: 'MIGORI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f450a0',
            },
            ward_id: 95,
            name: 'NORTH KADEM',
            subcounty_id: 303,
            subcounty: 'NYATIKE',
            county_id: 44,
            county: 'MIGORI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f450a1',
            },
            ward_id: 3,
            name: 'CENTRAL KAMAGAMBO',
            subcounty_id: 304,
            subcounty: 'RONGO',
            county_id: 44,
            county: 'MIGORI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f450a2',
            },
            ward_id: 126,
            name: 'EAST KAMAGAMBO',
            subcounty_id: 304,
            subcounty: 'RONGO',
            county_id: 44,
            county: 'MIGORI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f450a3',
            },
            ward_id: 2,
            name: 'NORTH KAMAGAMBO',
            subcounty_id: 304,
            subcounty: 'RONGO',
            county_id: 44,
            county: 'MIGORI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f450a4',
            },
            ward_id: 4,
            name: 'SOUTH KAMAGAMBO',
            subcounty_id: 304,
            subcounty: 'RONGO',
            county_id: 44,
            county: 'MIGORI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f450a5',
            },
            ward_id: 9,
            name: 'GOD JOPE',
            subcounty_id: 305,
            subcounty: 'SUNA EAST',
            county_id: 44,
            county: 'MIGORI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f450a6',
            },
            ward_id: 11,
            name: 'KAKRAO',
            subcounty_id: 305,
            subcounty: 'SUNA EAST',
            county_id: 44,
            county: 'MIGORI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f450a7',
            },
            ward_id: 12,
            name: 'KWA',
            subcounty_id: 305,
            subcounty: 'SUNA EAST',
            county_id: 44,
            county: 'MIGORI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f450a8',
            },
            ward_id: 10,
            name: 'SUNA CENTRAL',
            subcounty_id: 305,
            subcounty: 'SUNA EAST',
            county_id: 44,
            county: 'MIGORI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f450a9',
            },
            ward_id: 15,
            name: 'RAGANA-ORUBA',
            subcounty_id: 306,
            subcounty: 'SUNA WEST',
            county_id: 44,
            county: 'MIGORI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f450aa',
            },
            ward_id: 16,
            name: 'WASIMBETE',
            subcounty_id: 306,
            subcounty: 'SUNA WEST',
            county_id: 44,
            county: 'MIGORI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f450ab',
            },
            ward_id: 14,
            name: 'WASWETA II',
            subcounty_id: 306,
            subcounty: 'SUNA WEST',
            county_id: 44,
            county: 'MIGORI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f450ac',
            },
            ward_id: 13,
            name: 'WIGA',
            subcounty_id: 306,
            subcounty: 'SUNA WEST',
            county_id: 44,
            county: 'MIGORI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f450ad',
            },
            ward_id: 19,
            name: 'CENTRAL KANYAMKAGO',
            subcounty_id: 307,
            subcounty: 'URIRI',
            county_id: 44,
            county: 'MIGORI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f450ae',
            },
            ward_id: 21,
            name: 'EAST KANYAMKAGO',
            subcounty_id: 307,
            subcounty: 'URIRI',
            county_id: 44,
            county: 'MIGORI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f450af',
            },
            ward_id: 18,
            name: 'NORTH KANYAMKAGO',
            subcounty_id: 307,
            subcounty: 'URIRI',
            county_id: 44,
            county: 'MIGORI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f450b0',
            },
            ward_id: 20,
            name: 'SOUTH KANYAMKAGO',
            subcounty_id: 307,
            subcounty: 'URIRI',
            county_id: 44,
            county: 'MIGORI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f450b1',
            },
            ward_id: 17,
            name: 'WEST KANYAMKAGO',
            subcounty_id: 307,
            subcounty: 'URIRI',
            county_id: 44,
            county: 'MIGORI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f450b2',
            },
            ward_id: 103,
            name: 'AIRPORT',
            subcounty_id: 1,
            subcounty: 'CHANGAMWE',
            county_id: 1,
            county: 'MOMBASA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f450b3',
            },
            ward_id: 611,
            name: 'CHAANI',
            subcounty_id: 1,
            subcounty: 'CHANGAMWE',
            county_id: 1,
            county: 'MOMBASA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f450b4',
            },
            ward_id: 165,
            name: 'CHANGAMWE',
            subcounty_id: 1,
            subcounty: 'CHANGAMWE',
            county_id: 1,
            county: 'MOMBASA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f450b5',
            },
            ward_id: 93,
            name: 'KIPEVU',
            subcounty_id: 1,
            subcounty: 'CHANGAMWE',
            county_id: 1,
            county: 'MOMBASA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f450b6',
            },
            ward_id: 634,
            name: 'PORT REITZ',
            subcounty_id: 1,
            subcounty: 'CHANGAMWE',
            county_id: 1,
            county: 'MOMBASA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f450b7',
            },
            ward_id: 191,
            name: 'JOMVU KUU',
            subcounty_id: 2,
            subcounty: 'JOMVU',
            county_id: 1,
            county: 'MOMBASA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f450b8',
            },
            ward_id: 789,
            name: 'MIKINDANI',
            subcounty_id: 2,
            subcounty: 'JOMVU',
            county_id: 1,
            county: 'MOMBASA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f450b9',
            },
            ward_id: 259,
            name: 'MIRITINI',
            subcounty_id: 2,
            subcounty: 'JOMVU',
            county_id: 1,
            county: 'MOMBASA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f450ba',
            },
            ward_id: 637,
            name: 'BAMBURI',
            subcounty_id: 3,
            subcounty: 'KISAUNI',
            county_id: 1,
            county: 'MOMBASA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f450bb',
            },
            ward_id: 636,
            name: 'JUNDA',
            subcounty_id: 3,
            subcounty: 'KISAUNI',
            county_id: 1,
            county: 'MOMBASA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f450bc',
            },
            ward_id: 537,
            name: 'MAGOGONI',
            subcounty_id: 3,
            subcounty: 'KISAUNI',
            county_id: 1,
            county: 'MOMBASA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f450bd',
            },
            ward_id: 493,
            name: 'MJAMBERE',
            subcounty_id: 3,
            subcounty: 'KISAUNI',
            county_id: 1,
            county: 'MOMBASA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f450be',
            },
            ward_id: 639,
            name: 'MTOPANGA',
            subcounty_id: 3,
            subcounty: 'KISAUNI',
            county_id: 1,
            county: 'MOMBASA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f450bf',
            },
            ward_id: 638,
            name: 'MWAKIRUNGE',
            subcounty_id: 3,
            subcounty: 'KISAUNI',
            county_id: 1,
            county: 'MOMBASA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f450c0',
            },
            ward_id: 641,
            name: 'SHANZU',
            subcounty_id: 3,
            subcounty: 'KISAUNI',
            county_id: 1,
            county: 'MOMBASA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f450c1',
            },
            ward_id: 646,
            name: 'BOFU',
            subcounty_id: 4,
            subcounty: 'LIKONI',
            county_id: 1,
            county: 'MOMBASA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f450c2',
            },
            ward_id: 689,
            name: 'LIKONI',
            subcounty_id: 4,
            subcounty: 'LIKONI',
            county_id: 1,
            county: 'MOMBASA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f450c3',
            },
            ward_id: 644,
            name: 'MTONGWE',
            subcounty_id: 4,
            subcounty: 'LIKONI',
            county_id: 1,
            county: 'MOMBASA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f450c4',
            },
            ward_id: 635,
            name: 'SHIKA ADABU',
            subcounty_id: 4,
            subcounty: 'LIKONI',
            county_id: 1,
            county: 'MOMBASA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f450c5',
            },
            ward_id: 696,
            name: 'TIMBWANI',
            subcounty_id: 4,
            subcounty: 'LIKONI',
            county_id: 1,
            county: 'MOMBASA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f450c6',
            },
            ward_id: 792,
            name: 'GANJONI -SHIMANZI',
            subcounty_id: 5,
            subcounty: 'MVITA',
            county_id: 1,
            county: 'MOMBASA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f450c7',
            },
            ward_id: 793,
            name: 'MAJENGO',
            subcounty_id: 5,
            subcounty: 'MVITA',
            county_id: 1,
            county: 'MOMBASA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f450c8',
            },
            ward_id: 790,
            name: 'MAKADARA -MJI WA KALE',
            subcounty_id: 5,
            subcounty: 'MVITA',
            county_id: 1,
            county: 'MOMBASA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f450c9',
            },
            ward_id: 791,
            name: 'TONONOKA',
            subcounty_id: 5,
            subcounty: 'MVITA',
            county_id: 1,
            county: 'MOMBASA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f450ca',
            },
            ward_id: 606,
            name: 'TUDOR',
            subcounty_id: 5,
            subcounty: 'MVITA',
            county_id: 1,
            county: 'MOMBASA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f450cb',
            },
            ward_id: 586,
            name: 'FRERE TOWN',
            subcounty_id: 6,
            subcounty: 'NYALI',
            county_id: 1,
            county: 'MOMBASA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f450cc',
            },
            ward_id: 632,
            name: 'KADZANDANI',
            subcounty_id: 6,
            subcounty: 'NYALI',
            county_id: 1,
            county: 'MOMBASA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f450cd',
            },
            ward_id: 598,
            name: 'KONGOWEA',
            subcounty_id: 6,
            subcounty: 'NYALI',
            county_id: 1,
            county: 'MOMBASA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f450ce',
            },
            ward_id: 643,
            name: 'MKOMANI',
            subcounty_id: 6,
            subcounty: 'NYALI',
            county_id: 1,
            county: 'MOMBASA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f450cf',
            },
            ward_id: 642,
            name: "ZIWA LA NG'OMBE",
            subcounty_id: 6,
            subcounty: 'NYALI',
            county_id: 1,
            county: 'MOMBASA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f450d0',
            },
            ward_id: 1169,
            name: 'Gaturi',
            subcounty_id: 139,
            subcounty: "MURANG'A EAST",
            county_id: 21,
            county: 'MURANGA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f450d1',
            },
            ward_id: 1167,
            name: 'Mbiri',
            subcounty_id: 139,
            subcounty: "MURANG'A EAST",
            county_id: 21,
            county: 'MURANGA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f450d2',
            },
            ward_id: 1168,
            name: 'Township',
            subcounty_id: 139,
            subcounty: "MURANG'A EAST",
            county_id: 21,
            county: 'MURANGA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f450d3',
            },
            ward_id: 882,
            name: 'KANYENYA-INI',
            subcounty_id: 140,
            subcounty: 'KANGEMA',
            county_id: 21,
            county: 'MURANGA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f450d4',
            },
            ward_id: 883,
            name: 'MUGURU',
            subcounty_id: 140,
            subcounty: 'KANGEMA',
            county_id: 21,
            county: 'MURANGA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f450d5',
            },
            ward_id: 884,
            name: 'RWATHIA',
            subcounty_id: 140,
            subcounty: 'KANGEMA',
            county_id: 21,
            county: 'MURANGA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f450d6',
            },
            ward_id: 885,
            name: 'GITUGI',
            subcounty_id: 141,
            subcounty: 'MATHIOYA',
            county_id: 21,
            county: 'MURANGA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f450d7',
            },
            ward_id: 343,
            name: 'KAMACHARIA',
            subcounty_id: 141,
            subcounty: 'MATHIOYA',
            county_id: 21,
            county: 'MURANGA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f450d8',
            },
            ward_id: 342,
            name: 'KIRU',
            subcounty_id: 141,
            subcounty: 'MATHIOYA',
            county_id: 21,
            county: 'MURANGA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f450d9',
            },
            ward_id: 1172,
            name: 'Mugoiri',
            subcounty_id: 142,
            subcounty: 'KAHURO',
            county_id: 21,
            county: 'MURANGA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f450da',
            },
            ward_id: 1170,
            name: 'Murarandia',
            subcounty_id: 142,
            subcounty: 'KAHURO',
            county_id: 21,
            county: 'MURANGA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f450db',
            },
            ward_id: 1171,
            name: 'Wangu',
            subcounty_id: 142,
            subcounty: 'KAHURO',
            county_id: 21,
            county: 'MURANGA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f450dc',
            },
            ward_id: 1177,
            name: 'Ichagaki',
            subcounty_id: 143,
            subcounty: "MURANG'A SOUTH",
            county_id: 21,
            county: 'MURANGA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f450dd',
            },
            ward_id: 1176,
            name: 'Kamahuha',
            subcounty_id: 143,
            subcounty: "MURANG'A SOUTH",
            county_id: 21,
            county: 'MURANGA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f450de',
            },
            ward_id: 1175,
            name: 'Kambiti',
            subcounty_id: 143,
            subcounty: "MURANG'A SOUTH",
            county_id: 21,
            county: 'MURANGA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f450df',
            },
            ward_id: 1173,
            name: 'Kimorori/Wempa',
            subcounty_id: 143,
            subcounty: "MURANG'A SOUTH",
            county_id: 21,
            county: 'MURANGA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f450e0',
            },
            ward_id: 1174,
            name: 'Makuyu',
            subcounty_id: 143,
            subcounty: "MURANG'A SOUTH",
            county_id: 21,
            county: 'MURANGA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f450e1',
            },
            ward_id: 1178,
            name: 'Nginda',
            subcounty_id: 143,
            subcounty: "MURANG'A SOUTH",
            county_id: 21,
            county: 'MURANGA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f450e2',
            },
            ward_id: 375,
            name: 'GATANGA',
            subcounty_id: 144,
            subcounty: 'GATANGA',
            county_id: 21,
            county: 'MURANGA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f450e3',
            },
            ward_id: 367,
            name: 'ITHANGA',
            subcounty_id: 144,
            subcounty: 'GATANGA',
            county_id: 21,
            county: 'MURANGA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f450e4',
            },
            ward_id: 368,
            name: 'KAKUZI/MITUBIRI',
            subcounty_id: 144,
            subcounty: 'GATANGA',
            county_id: 21,
            county: 'MURANGA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f450e5',
            },
            ward_id: 376,
            name: 'KARIARA',
            subcounty_id: 144,
            subcounty: 'GATANGA',
            county_id: 21,
            county: 'MURANGA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f450e6',
            },
            ward_id: 374,
            name: 'KIHUMBU-INI',
            subcounty_id: 144,
            subcounty: 'GATANGA',
            county_id: 21,
            county: 'MURANGA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f450e7',
            },
            ward_id: 373,
            name: 'MUGUMO-INI',
            subcounty_id: 144,
            subcounty: 'GATANGA',
            county_id: 21,
            county: 'MURANGA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f450e8',
            },
            ward_id: 348,
            name: 'KAHUMBU',
            subcounty_id: 145,
            subcounty: 'KIGUMO',
            county_id: 21,
            county: 'MURANGA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f450e9',
            },
            ward_id: 359,
            name: 'KANGARI',
            subcounty_id: 145,
            subcounty: 'KIGUMO',
            county_id: 21,
            county: 'MURANGA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f450ea',
            },
            ward_id: 358,
            name: 'KIGUMO',
            subcounty_id: 145,
            subcounty: 'KIGUMO',
            county_id: 21,
            county: 'MURANGA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f450eb',
            },
            ward_id: 360,
            name: 'KINYONA',
            subcounty_id: 145,
            subcounty: 'KIGUMO',
            county_id: 21,
            county: 'MURANGA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f450ec',
            },
            ward_id: 357,
            name: 'MUTHITHI',
            subcounty_id: 145,
            subcounty: 'KIGUMO',
            county_id: 21,
            county: 'MURANGA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f450ed',
            },
            ward_id: 364,
            name: 'GAICHANJIRU',
            subcounty_id: 146,
            subcounty: 'KANDARA',
            county_id: 21,
            county: 'MURANGA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f450ee',
            },
            ward_id: 365,
            name: 'ITHIRU',
            subcounty_id: 146,
            subcounty: 'KANDARA',
            county_id: 21,
            county: 'MURANGA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f450ef',
            },
            ward_id: 363,
            name: 'KAGUNDU-INI',
            subcounty_id: 146,
            subcounty: 'KANDARA',
            county_id: 21,
            county: 'MURANGA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f450f0',
            },
            ward_id: 362,
            name: 'MURUKA',
            subcounty_id: 146,
            subcounty: 'KANDARA',
            county_id: 21,
            county: 'MURANGA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f450f1',
            },
            ward_id: 361,
            name: "NG'ARARIA",
            subcounty_id: 146,
            subcounty: 'KANDARA',
            county_id: 21,
            county: 'MURANGA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f450f2',
            },
            ward_id: 366,
            name: 'RUCHU',
            subcounty_id: 146,
            subcounty: 'KANDARA',
            county_id: 21,
            county: 'MURANGA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f450f3',
            },
            ward_id: 864,
            name: 'AIRBASE',
            subcounty_id: 326,
            subcounty: 'KAMUKUNJI',
            county_id: 47,
            county: 'NAIROBI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f450f4',
            },
            ward_id: 862,
            name: 'CALIFORNIA',
            subcounty_id: 326,
            subcounty: 'KAMUKUNJI',
            county_id: 47,
            county: 'NAIROBI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f450f5',
            },
            ward_id: 859,
            name: 'EASTLEIGH NORTH',
            subcounty_id: 326,
            subcounty: 'KAMUKUNJI',
            county_id: 47,
            county: 'NAIROBI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f450f6',
            },
            ward_id: 736,
            name: 'EASTLEIGH SOUTH',
            subcounty_id: 326,
            subcounty: 'KAMUKUNJI',
            county_id: 47,
            county: 'NAIROBI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f450f7',
            },
            ward_id: 863,
            name: 'PUMWANI',
            subcounty_id: 326,
            subcounty: 'KAMUKUNJI',
            county_id: 47,
            county: 'NAIROBI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f450f8',
            },
            ward_id: 855,
            name: 'CLAY CITY',
            subcounty_id: 327,
            subcounty: 'KASARANI',
            county_id: 47,
            county: 'NAIROBI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f450f9',
            },
            ward_id: 691,
            name: 'KASARANI',
            subcounty_id: 327,
            subcounty: 'KASARANI',
            county_id: 47,
            county: 'NAIROBI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f450fa',
            },
            ward_id: 690,
            name: 'MWIKI',
            subcounty_id: 327,
            subcounty: 'KASARANI',
            county_id: 47,
            county: 'NAIROBI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f450fb',
            },
            ward_id: 856,
            name: 'NJIRU',
            subcounty_id: 327,
            subcounty: 'KASARANI',
            county_id: 47,
            county: 'NAIROBI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f450fc',
            },
            ward_id: 857,
            name: 'RUAI',
            subcounty_id: 327,
            subcounty: 'KASARANI',
            county_id: 47,
            county: 'NAIROBI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f450fd',
            },
            ward_id: 846,
            name: 'LAINI SABA',
            subcounty_id: 328,
            subcounty: 'KIBRA',
            county_id: 47,
            county: 'NAIROBI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f450fe',
            },
            ward_id: 852,
            name: 'LINDI',
            subcounty_id: 328,
            subcounty: 'KIBRA',
            county_id: 47,
            county: 'NAIROBI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f450ff',
            },
            ward_id: 853,
            name: 'MAKINA',
            subcounty_id: 328,
            subcounty: 'KIBRA',
            county_id: 47,
            county: 'NAIROBI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45100',
            },
            ward_id: 854,
            name: "SARANG'OMBE",
            subcounty_id: 328,
            subcounty: 'KIBRA',
            county_id: 47,
            county: 'NAIROBI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45101',
            },
            ward_id: 688,
            name: 'WOODLEY/KENYATTA GOLF COURSE',
            subcounty_id: 328,
            subcounty: 'KIBRA',
            county_id: 47,
            county: 'NAIROBI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45102',
            },
            ward_id: 735,
            name: 'HARAMBEE',
            subcounty_id: 330,
            subcounty: 'MAKADARA',
            county_id: 47,
            county: 'NAIROBI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45103',
            },
            ward_id: 858,
            name: 'MAKONGENI',
            subcounty_id: 330,
            subcounty: 'MAKADARA',
            county_id: 47,
            county: 'NAIROBI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45104',
            },
            ward_id: 860,
            name: 'MARINGO/HAMZA',
            subcounty_id: 330,
            subcounty: 'MAKADARA',
            county_id: 47,
            county: 'NAIROBI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45105',
            },
            ward_id: 734,
            name: 'VIWANDANI',
            subcounty_id: 330,
            subcounty: 'MAKADARA',
            county_id: 47,
            county: 'NAIROBI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45106',
            },
            ward_id: 876,
            name: 'HOSPITAL',
            subcounty_id: 331,
            subcounty: 'MATHARE',
            county_id: 47,
            county: 'NAIROBI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45107',
            },
            ward_id: 744,
            name: 'HURUMA',
            subcounty_id: 331,
            subcounty: 'MATHARE',
            county_id: 47,
            county: 'NAIROBI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45108',
            },
            ward_id: 880,
            name: 'KIAMAIKO',
            subcounty_id: 331,
            subcounty: 'MATHARE',
            county_id: 47,
            county: 'NAIROBI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45109',
            },
            ward_id: 877,
            name: 'MABATINI',
            subcounty_id: 331,
            subcounty: 'MATHARE',
            county_id: 47,
            county: 'NAIROBI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4510a',
            },
            ward_id: 879,
            name: 'MLANGO KUBWA',
            subcounty_id: 331,
            subcounty: 'MATHARE',
            county_id: 47,
            county: 'NAIROBI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4510b',
            },
            ward_id: 878,
            name: 'NGEI',
            subcounty_id: 331,
            subcounty: 'MATHARE',
            county_id: 47,
            county: 'NAIROBI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4510c',
            },
            ward_id: 742,
            name: 'LANDIMAWE',
            subcounty_id: 333,
            subcounty: 'STAREHE',
            county_id: 47,
            county: 'NAIROBI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4510d',
            },
            ward_id: 866,
            name: 'NAIROBI CENTRAL',
            subcounty_id: 333,
            subcounty: 'STAREHE',
            county_id: 47,
            county: 'NAIROBI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4510e',
            },
            ward_id: 743,
            name: 'NAIROBI SOUTH',
            subcounty_id: 333,
            subcounty: 'STAREHE',
            county_id: 47,
            county: 'NAIROBI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4510f',
            },
            ward_id: 873,
            name: 'NGARA',
            subcounty_id: 333,
            subcounty: 'STAREHE',
            county_id: 47,
            county: 'NAIROBI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45110',
            },
            ward_id: 874,
            name: 'PANGANI',
            subcounty_id: 333,
            subcounty: 'STAREHE',
            county_id: 47,
            county: 'NAIROBI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45111',
            },
            ward_id: 875,
            name: 'ZIWANI/KARIOKOR',
            subcounty_id: 333,
            subcounty: 'STAREHE',
            county_id: 47,
            county: 'NAIROBI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45112',
            },
            ward_id: 831,
            name: 'KANGEMI',
            subcounty_id: 334,
            subcounty: 'WESTLANDS',
            county_id: 47,
            county: 'NAIROBI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45113',
            },
            ward_id: 830,
            name: 'KARURA',
            subcounty_id: 334,
            subcounty: 'WESTLANDS',
            county_id: 47,
            county: 'NAIROBI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45114',
            },
            ward_id: 881,
            name: 'KITISURU',
            subcounty_id: 334,
            subcounty: 'WESTLANDS',
            county_id: 47,
            county: 'NAIROBI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45115',
            },
            ward_id: 832,
            name: 'MOUNTAIN VIEW',
            subcounty_id: 334,
            subcounty: 'WESTLANDS',
            county_id: 47,
            county: 'NAIROBI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45116',
            },
            ward_id: 676,
            name: 'PARKLANDS/HIGHRIDGE',
            subcounty_id: 334,
            subcounty: 'WESTLANDS',
            county_id: 47,
            county: 'NAIROBI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45117',
            },
            ward_id: 439,
            name: 'ELEMENTAITA',
            subcounty_id: 209,
            subcounty: 'GILGIL',
            county_id: 32,
            county: 'NAKURU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45118',
            },
            ward_id: 438,
            name: 'GILGIL',
            subcounty_id: 209,
            subcounty: 'GILGIL',
            county_id: 32,
            county: 'NAKURU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45119',
            },
            ward_id: 441,
            name: 'MALEWA WEST',
            subcounty_id: 209,
            subcounty: 'GILGIL',
            county_id: 32,
            county: 'NAKURU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4511a',
            },
            ward_id: 440,
            name: 'MBARUK/EBURU',
            subcounty_id: 209,
            subcounty: 'GILGIL',
            county_id: 32,
            county: 'NAKURU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4511b',
            },
            ward_id: 442,
            name: 'MURINDAT',
            subcounty_id: 209,
            subcounty: 'GILGIL',
            county_id: 32,
            county: 'NAKURU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4511c',
            },
            ward_id: 551,
            name: 'KAMARA',
            subcounty_id: 210,
            subcounty: 'KURESOI NORTH',
            county_id: 32,
            county: 'NAKURU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4511d',
            },
            ward_id: 504,
            name: 'KIPTORORO',
            subcounty_id: 210,
            subcounty: 'KURESOI NORTH',
            county_id: 32,
            county: 'NAKURU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4511e',
            },
            ward_id: 505,
            name: 'NYOTA',
            subcounty_id: 210,
            subcounty: 'KURESOI NORTH',
            county_id: 32,
            county: 'NAKURU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4511f',
            },
            ward_id: 506,
            name: 'SIRIKWA',
            subcounty_id: 210,
            subcounty: 'KURESOI NORTH',
            county_id: 32,
            county: 'NAKURU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45120',
            },
            ward_id: 349,
            name: 'AMALO',
            subcounty_id: 211,
            subcounty: 'KURESOI SOUTH',
            county_id: 32,
            county: 'NAKURU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45121',
            },
            ward_id: 350,
            name: 'KERINGET',
            subcounty_id: 211,
            subcounty: 'KURESOI SOUTH',
            county_id: 32,
            county: 'NAKURU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45122',
            },
            ward_id: 351,
            name: 'KIPTAGICH',
            subcounty_id: 211,
            subcounty: 'KURESOI SOUTH',
            county_id: 32,
            county: 'NAKURU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45123',
            },
            ward_id: 352,
            name: 'TINET',
            subcounty_id: 211,
            subcounty: 'KURESOI SOUTH',
            county_id: 32,
            county: 'NAKURU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45124',
            },
            ward_id: 344,
            name: 'ELBURGON',
            subcounty_id: 212,
            subcounty: 'MOLO',
            county_id: 32,
            county: 'NAKURU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45125',
            },
            ward_id: 424,
            name: 'MARIASHONI',
            subcounty_id: 212,
            subcounty: 'MOLO',
            county_id: 32,
            county: 'NAKURU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45126',
            },
            ward_id: 426,
            name: 'MOLO',
            subcounty_id: 212,
            subcounty: 'MOLO',
            county_id: 32,
            county: 'NAKURU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45127',
            },
            ward_id: 425,
            name: 'TURI',
            subcounty_id: 212,
            subcounty: 'MOLO',
            county_id: 32,
            county: 'NAKURU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45128',
            },
            ward_id: 346,
            name: 'BIASHARA',
            subcounty_id: 213,
            subcounty: 'NAIVASHA',
            county_id: 32,
            county: 'NAKURU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45129',
            },
            ward_id: 347,
            name: 'HELLS GATE',
            subcounty_id: 213,
            subcounty: 'NAIVASHA',
            county_id: 32,
            county: 'NAKURU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4512a',
            },
            ward_id: 432,
            name: 'LAKE VIEW',
            subcounty_id: 213,
            subcounty: 'NAIVASHA',
            county_id: 32,
            county: 'NAKURU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4512b',
            },
            ward_id: 434,
            name: 'MAEILLA',
            subcounty_id: 213,
            subcounty: 'NAIVASHA',
            county_id: 32,
            county: 'NAKURU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4512c',
            },
            ward_id: 433,
            name: 'MAI MAHIU',
            subcounty_id: 213,
            subcounty: 'NAIVASHA',
            county_id: 32,
            county: 'NAKURU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4512d',
            },
            ward_id: 436,
            name: 'NAIVASHA EAST',
            subcounty_id: 213,
            subcounty: 'NAIVASHA',
            county_id: 32,
            county: 'NAKURU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4512e',
            },
            ward_id: 435,
            name: 'OLKARIA',
            subcounty_id: 213,
            subcounty: 'NAIVASHA',
            county_id: 32,
            county: 'NAKURU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4512f',
            },
            ward_id: 437,
            name: 'VIWANDANI',
            subcounty_id: 213,
            subcounty: 'NAIVASHA',
            county_id: 32,
            county: 'NAKURU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45130',
            },
            ward_id: 594,
            name: 'BIASHARA',
            subcounty_id: 214,
            subcounty: 'NAKURU EAST',
            county_id: 32,
            county: 'NAKURU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45131',
            },
            ward_id: 596,
            name: 'FLAMINGO',
            subcounty_id: 214,
            subcounty: 'NAKURU EAST',
            county_id: 32,
            county: 'NAKURU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45132',
            },
            ward_id: 595,
            name: 'KIVUMBINI',
            subcounty_id: 214,
            subcounty: 'NAKURU EAST',
            county_id: 32,
            county: 'NAKURU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45133',
            },
            ward_id: 597,
            name: 'MENENGAI',
            subcounty_id: 214,
            subcounty: 'NAKURU EAST',
            county_id: 32,
            county: 'NAKURU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45134',
            },
            ward_id: 633,
            name: 'NAKURU EAST',
            subcounty_id: 214,
            subcounty: 'NAKURU EAST',
            county_id: 32,
            county: 'NAKURU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45135',
            },
            ward_id: 582,
            name: 'BAHATI',
            subcounty_id: 215,
            subcounty: 'Bahati',
            county_id: 32,
            county: 'NAKURU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45136',
            },
            ward_id: 535,
            name: 'DUNDORI',
            subcounty_id: 215,
            subcounty: 'Bahati',
            county_id: 32,
            county: 'NAKURU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45137',
            },
            ward_id: 548,
            name: 'KABATINI',
            subcounty_id: 215,
            subcounty: 'Bahati',
            county_id: 32,
            county: 'NAKURU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45138',
            },
            ward_id: 563,
            name: 'KIAMAINA',
            subcounty_id: 215,
            subcounty: 'Bahati',
            county_id: 32,
            county: 'NAKURU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45139',
            },
            ward_id: 581,
            name: 'LANET/UMOJA',
            subcounty_id: 215,
            subcounty: 'Bahati',
            county_id: 32,
            county: 'NAKURU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4513a',
            },
            ward_id: 609,
            name: 'BARUT',
            subcounty_id: 216,
            subcounty: 'NAKURU WEST',
            county_id: 32,
            county: 'NAKURU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4513b',
            },
            ward_id: 588,
            name: 'KAPKURES',
            subcounty_id: 216,
            subcounty: 'NAKURU WEST',
            county_id: 32,
            county: 'NAKURU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4513c',
            },
            ward_id: 583,
            name: 'KAPTEMBWO',
            subcounty_id: 216,
            subcounty: 'NAKURU WEST',
            county_id: 32,
            county: 'NAKURU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4513d',
            },
            ward_id: 610,
            name: 'LONDON',
            subcounty_id: 216,
            subcounty: 'NAKURU WEST',
            county_id: 32,
            county: 'NAKURU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4513e',
            },
            ward_id: 590,
            name: 'RHODA',
            subcounty_id: 216,
            subcounty: 'NAKURU WEST',
            county_id: 32,
            county: 'NAKURU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4513f',
            },
            ward_id: 591,
            name: 'SHAABAB',
            subcounty_id: 216,
            subcounty: 'NAKURU WEST',
            county_id: 32,
            county: 'NAKURU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45140',
            },
            ward_id: 429,
            name: 'KIHINGO',
            subcounty_id: 217,
            subcounty: 'NJORO',
            county_id: 32,
            county: 'NAKURU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45141',
            },
            ward_id: 431,
            name: 'LARE',
            subcounty_id: 217,
            subcounty: 'NJORO',
            county_id: 32,
            county: 'NAKURU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45142',
            },
            ward_id: 427,
            name: 'MAU NAROK',
            subcounty_id: 217,
            subcounty: 'NJORO',
            county_id: 32,
            county: 'NAKURU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45143',
            },
            ward_id: 428,
            name: 'MAUCHE',
            subcounty_id: 217,
            subcounty: 'NJORO',
            county_id: 32,
            county: 'NAKURU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45144',
            },
            ward_id: 430,
            name: 'NESSUIT',
            subcounty_id: 217,
            subcounty: 'NJORO',
            county_id: 32,
            county: 'NAKURU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45145',
            },
            ward_id: 345,
            name: 'NJORO',
            subcounty_id: 217,
            subcounty: 'NJORO',
            county_id: 32,
            county: 'NAKURU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45146',
            },
            ward_id: 516,
            name: 'MENENGAI WEST',
            subcounty_id: 218,
            subcounty: 'RONGAI',
            county_id: 32,
            county: 'NAKURU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45147',
            },
            ward_id: 607,
            name: 'MOSOP',
            subcounty_id: 218,
            subcounty: 'RONGAI',
            county_id: 32,
            county: 'NAKURU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45148',
            },
            ward_id: 571,
            name: 'SOIN',
            subcounty_id: 218,
            subcounty: 'RONGAI',
            county_id: 32,
            county: 'NAKURU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45149',
            },
            ward_id: 608,
            name: 'SOLAI',
            subcounty_id: 218,
            subcounty: 'RONGAI',
            county_id: 32,
            county: 'NAKURU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4514a',
            },
            ward_id: 531,
            name: 'VISOI',
            subcounty_id: 218,
            subcounty: 'RONGAI',
            county_id: 32,
            county: 'NAKURU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4514b',
            },
            ward_id: 555,
            name: 'KABAZI',
            subcounty_id: 219,
            subcounty: 'SUBUKIA',
            county_id: 32,
            county: 'NAKURU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4514c',
            },
            ward_id: 514,
            name: 'SUBUKIA',
            subcounty_id: 219,
            subcounty: 'SUBUKIA',
            county_id: 32,
            county: 'NAKURU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4514d',
            },
            ward_id: 554,
            name: 'WASEGES',
            subcounty_id: 219,
            subcounty: 'SUBUKIA',
            county_id: 32,
            county: 'NAKURU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4514e',
            },
            ward_id: 741,
            name: "CHEMUNDU/KAPNG'ETUNYI",
            subcounty_id: 190,
            subcounty: 'CHESUMEI',
            county_id: 29,
            county: 'NANDI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4514f',
            },
            ward_id: 1024,
            name: 'KAPTEL/KAMOIYWO',
            subcounty_id: 190,
            subcounty: 'CHESUMEI',
            county_id: 29,
            county: 'NANDI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45150',
            },
            ward_id: 1025,
            name: 'KIPTUIYA',
            subcounty_id: 190,
            subcounty: 'CHESUMEI',
            county_id: 29,
            county: 'NANDI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45151',
            },
            ward_id: 1023,
            name: 'KOSIRAI',
            subcounty_id: 190,
            subcounty: 'CHESUMEI',
            county_id: 29,
            county: 'NANDI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45152',
            },
            ward_id: 576,
            name: 'LELMOKO/NGECHEK',
            subcounty_id: 190,
            subcounty: 'CHESUMEI',
            county_id: 29,
            county: 'NANDI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45153',
            },
            ward_id: 1390,
            name: 'Chepkumia',
            subcounty_id: 191,
            subcounty: 'EMGWEN',
            county_id: 29,
            county: 'NANDI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45154',
            },
            ward_id: 1391,
            name: 'Kapkangani',
            subcounty_id: 191,
            subcounty: 'EMGWEN',
            county_id: 29,
            county: 'NANDI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45155',
            },
            ward_id: 1392,
            name: 'Kapsabet',
            subcounty_id: 191,
            subcounty: 'EMGWEN',
            county_id: 29,
            county: 'NANDI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45156',
            },
            ward_id: 1393,
            name: 'Kilibwoni',
            subcounty_id: 191,
            subcounty: 'EMGWEN',
            county_id: 29,
            county: 'NANDI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45157',
            },
            ward_id: 573,
            name: 'CHEPKUNYUK',
            subcounty_id: 192,
            subcounty: 'NANDI HILLS',
            county_id: 29,
            county: 'NANDI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45158',
            },
            ward_id: 1022,
            name: 'KAPCHORUA',
            subcounty_id: 192,
            subcounty: 'NANDI HILLS',
            county_id: 29,
            county: 'NANDI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45159',
            },
            ward_id: 572,
            name: 'NANDI HILLS',
            subcounty_id: 192,
            subcounty: 'NANDI HILLS',
            county_id: 29,
            county: 'NANDI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4515a',
            },
            ward_id: 1021,
            name: "OL'LESSOS",
            subcounty_id: 192,
            subcounty: 'NANDI HILLS',
            county_id: 29,
            county: 'NANDI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4515b',
            },
            ward_id: 1383,
            name: 'Chepterwai',
            subcounty_id: 193,
            subcounty: 'MOSOP',
            county_id: 29,
            county: 'NANDI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4515c',
            },
            ward_id: 1044,
            name: 'KABISAGA',
            subcounty_id: 193,
            subcounty: 'MOSOP',
            county_id: 29,
            county: 'NANDI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4515d',
            },
            ward_id: 1387,
            name: 'Kabiyet',
            subcounty_id: 193,
            subcounty: 'MOSOP',
            county_id: 29,
            county: 'NANDI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4515e',
            },
            ward_id: 1384,
            name: 'Kipkaren',
            subcounty_id: 193,
            subcounty: 'MOSOP',
            county_id: 29,
            county: 'NANDI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4515f',
            },
            ward_id: 1386,
            name: 'Kurgung/Surungai',
            subcounty_id: 193,
            subcounty: 'MOSOP',
            county_id: 29,
            county: 'NANDI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45160',
            },
            ward_id: 1388,
            name: 'Ndalat',
            subcounty_id: 193,
            subcounty: 'MOSOP',
            county_id: 29,
            county: 'NANDI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45161',
            },
            ward_id: 1389,
            name: 'Sangalo/Kebulonik',
            subcounty_id: 193,
            subcounty: 'MOSOP',
            county_id: 29,
            county: 'NANDI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45162',
            },
            ward_id: 1377,
            name: 'Kabwareng',
            subcounty_id: 194,
            subcounty: 'ALDAI',
            county_id: 29,
            county: 'NANDI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45163',
            },
            ward_id: 1381,
            name: 'Kaptumo-Kaboi',
            subcounty_id: 194,
            subcounty: 'ALDAI',
            county_id: 29,
            county: 'NANDI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45164',
            },
            ward_id: 1379,
            name: 'Kemeloi-Maraba',
            subcounty_id: 194,
            subcounty: 'ALDAI',
            county_id: 29,
            county: 'NANDI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45165',
            },
            ward_id: 1380,
            name: 'Kobujoi',
            subcounty_id: 194,
            subcounty: 'ALDAI',
            county_id: 29,
            county: 'NANDI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45166',
            },
            ward_id: 1382,
            name: 'Koyo-Ndurio',
            subcounty_id: 194,
            subcounty: 'ALDAI',
            county_id: 29,
            county: 'NANDI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45167',
            },
            ward_id: 1378,
            name: 'Terik',
            subcounty_id: 194,
            subcounty: 'ALDAI',
            county_id: 29,
            county: 'NANDI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45168',
            },
            ward_id: 1019,
            name: 'CHEMELIL/CHEMASE',
            subcounty_id: 195,
            subcounty: 'TINDERET',
            county_id: 29,
            county: 'NANDI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45169',
            },
            ward_id: 1020,
            name: 'KAPSIMOTWO',
            subcounty_id: 195,
            subcounty: 'TINDERET',
            county_id: 29,
            county: 'NANDI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4516a',
            },
            ward_id: 1017,
            name: 'SONGHOR/SOBA',
            subcounty_id: 195,
            subcounty: 'TINDERET',
            county_id: 29,
            county: 'NANDI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4516b',
            },
            ward_id: 1018,
            name: 'TINDERET',
            subcounty_id: 195,
            subcounty: 'TINDERET',
            county_id: 29,
            county: 'NANDI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4516c',
            },
            ward_id: 463,
            name: 'ILDAMAT',
            subcounty_id: 220,
            subcounty: 'NAROK EAST',
            county_id: 33,
            county: 'NAROK',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4516d',
            },
            ward_id: 464,
            name: 'KEEKONYOKIE',
            subcounty_id: 220,
            subcounty: 'NAROK EAST',
            county_id: 33,
            county: 'NAROK',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4516e',
            },
            ward_id: 462,
            name: 'MOSIRO',
            subcounty_id: 220,
            subcounty: 'NAROK EAST',
            county_id: 33,
            county: 'NAROK',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4516f',
            },
            ward_id: 465,
            name: 'SUSWA',
            subcounty_id: 220,
            subcounty: 'NAROK EAST',
            county_id: 33,
            county: 'NAROK',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45170',
            },
            ward_id: 461,
            name: 'MELILI',
            subcounty_id: 221,
            subcounty: 'NAROK NORTH',
            county_id: 33,
            county: 'NAROK',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45171',
            },
            ward_id: 897,
            name: 'NAROK TOWN',
            subcounty_id: 221,
            subcounty: 'NAROK NORTH',
            county_id: 33,
            county: 'NAROK',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45172',
            },
            ward_id: 898,
            name: 'NKARETA',
            subcounty_id: 221,
            subcounty: 'NAROK NORTH',
            county_id: 33,
            county: 'NAROK',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45173',
            },
            ward_id: 896,
            name: 'OLOKURTO',
            subcounty_id: 221,
            subcounty: 'NAROK NORTH',
            county_id: 33,
            county: 'NAROK',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45174',
            },
            ward_id: 460,
            name: 'OLORROPIL',
            subcounty_id: 221,
            subcounty: 'NAROK NORTH',
            county_id: 33,
            county: 'NAROK',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45175',
            },
            ward_id: 895,
            name: 'OLPOSIMORU',
            subcounty_id: 221,
            subcounty: 'NAROK NORTH',
            county_id: 33,
            county: 'NAROK',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45176',
            },
            ward_id: 469,
            name: 'LOITA',
            subcounty_id: 222,
            subcounty: 'NAROK SOUTH',
            county_id: 33,
            county: 'NAROK',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45177',
            },
            ward_id: 466,
            name: 'MAJI MOTO/NAROOSURA',
            subcounty_id: 222,
            subcounty: 'NAROK SOUTH',
            county_id: 33,
            county: 'NAROK',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45178',
            },
            ward_id: 468,
            name: 'MELELO',
            subcounty_id: 222,
            subcounty: 'NAROK SOUTH',
            county_id: 33,
            county: 'NAROK',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45179',
            },
            ward_id: 467,
            name: "OLOLULUNG'A",
            subcounty_id: 222,
            subcounty: 'NAROK SOUTH',
            county_id: 33,
            county: 'NAROK',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4517a',
            },
            ward_id: 471,
            name: 'SAGAMIAN',
            subcounty_id: 222,
            subcounty: 'NAROK SOUTH',
            county_id: 33,
            county: 'NAROK',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4517b',
            },
            ward_id: 470,
            name: 'SOGOO',
            subcounty_id: 222,
            subcounty: 'NAROK SOUTH',
            county_id: 33,
            county: 'NAROK',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4517c',
            },
            ward_id: 472,
            name: 'ILMOTIOOK',
            subcounty_id: 223,
            subcounty: 'NAROK WEST',
            county_id: 33,
            county: 'NAROK',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4517d',
            },
            ward_id: 473,
            name: 'MARA',
            subcounty_id: 223,
            subcounty: 'NAROK WEST',
            county_id: 33,
            county: 'NAROK',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4517e',
            },
            ward_id: 494,
            name: 'NAIKARRA',
            subcounty_id: 223,
            subcounty: 'NAROK WEST',
            county_id: 33,
            county: 'NAROK',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4517f',
            },
            ward_id: 474,
            name: 'SIANA',
            subcounty_id: 223,
            subcounty: 'NAROK WEST',
            county_id: 33,
            county: 'NAROK',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45180',
            },
            ward_id: 1085,
            name: 'Ilkerin',
            subcounty_id: 224,
            subcounty: 'TRANS MARA EAST',
            county_id: 33,
            county: 'NAROK',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45181',
            },
            ward_id: 1088,
            name: 'Kapsasian',
            subcounty_id: 224,
            subcounty: 'TRANS MARA EAST',
            county_id: 33,
            county: 'NAROK',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45182',
            },
            ward_id: 1087,
            name: 'Mogondo',
            subcounty_id: 224,
            subcounty: 'TRANS MARA EAST',
            county_id: 33,
            county: 'NAROK',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45183',
            },
            ward_id: 1086,
            name: 'Ololmasani',
            subcounty_id: 224,
            subcounty: 'TRANS MARA EAST',
            county_id: 33,
            county: 'NAROK',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45184',
            },
            ward_id: 1081,
            name: 'Angata Barrikoi',
            subcounty_id: 225,
            subcounty: 'TRANS MARA WEST',
            county_id: 33,
            county: 'NAROK',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45185',
            },
            ward_id: 1080,
            name: 'Keyian',
            subcounty_id: 225,
            subcounty: 'TRANS MARA WEST',
            county_id: 33,
            county: 'NAROK',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45186',
            },
            ward_id: 1079,
            name: 'Kilgoris Central',
            subcounty_id: 225,
            subcounty: 'TRANS MARA WEST',
            county_id: 33,
            county: 'NAROK',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45187',
            },
            ward_id: 1083,
            name: 'Kimintet',
            subcounty_id: 225,
            subcounty: 'TRANS MARA WEST',
            county_id: 33,
            county: 'NAROK',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45188',
            },
            ward_id: 1084,
            name: 'Lolgorian',
            subcounty_id: 225,
            subcounty: 'TRANS MARA WEST',
            county_id: 33,
            county: 'NAROK',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45189',
            },
            ward_id: 1082,
            name: 'Shankoe',
            subcounty_id: 225,
            subcounty: 'TRANS MARA WEST',
            county_id: 33,
            county: 'NAROK',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4518a',
            },
            ward_id: 731,
            name: 'ESISE',
            subcounty_id: 319,
            subcounty: 'BORABU',
            county_id: 46,
            county: 'NYAMIRA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4518b',
            },
            ward_id: 729,
            name: 'KIABONYORU',
            subcounty_id: 319,
            subcounty: 'BORABU',
            county_id: 46,
            county: 'NYAMIRA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4518c',
            },
            ward_id: 728,
            name: 'MEKENENE',
            subcounty_id: 319,
            subcounty: 'BORABU',
            county_id: 46,
            county: 'NYAMIRA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4518d',
            },
            ward_id: 730,
            name: 'NYANSIONGO',
            subcounty_id: 319,
            subcounty: 'BORABU',
            county_id: 46,
            county: 'NYAMIRA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4518e',
            },
            ward_id: 719,
            name: 'KEMERA',
            subcounty_id: 320,
            subcounty: 'MANGA',
            county_id: 46,
            county: 'NYAMIRA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4518f',
            },
            ward_id: 720,
            name: 'MAGOMBO',
            subcounty_id: 320,
            subcounty: 'MANGA',
            county_id: 46,
            county: 'NYAMIRA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45190',
            },
            ward_id: 721,
            name: 'MANGA',
            subcounty_id: 320,
            subcounty: 'MANGA',
            county_id: 46,
            county: 'NYAMIRA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45191',
            },
            ward_id: 718,
            name: 'GACHUBA',
            subcounty_id: 321,
            subcounty: 'MASABA NORTH',
            county_id: 46,
            county: 'NYAMIRA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45192',
            },
            ward_id: 722,
            name: 'GESIMA',
            subcounty_id: 321,
            subcounty: 'MASABA NORTH',
            county_id: 46,
            county: 'NYAMIRA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45193',
            },
            ward_id: 717,
            name: 'RIGOMA',
            subcounty_id: 321,
            subcounty: 'MASABA NORTH',
            county_id: 46,
            county: 'NYAMIRA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45194',
            },
            ward_id: 725,
            name: 'BOKEIRA',
            subcounty_id: 322,
            subcounty: 'NYAMIRA NORTH',
            county_id: 46,
            county: 'NYAMIRA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45195',
            },
            ward_id: 724,
            name: 'BOMWAGAMO',
            subcounty_id: 322,
            subcounty: 'NYAMIRA NORTH',
            county_id: 46,
            county: 'NYAMIRA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45196',
            },
            ward_id: 727,
            name: 'EKERENYO',
            subcounty_id: 322,
            subcounty: 'NYAMIRA NORTH',
            county_id: 46,
            county: 'NYAMIRA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45197',
            },
            ward_id: 723,
            name: 'ITIBO',
            subcounty_id: 322,
            subcounty: 'NYAMIRA NORTH',
            county_id: 46,
            county: 'NYAMIRA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45198',
            },
            ward_id: 726,
            name: 'MAGWAGWA',
            subcounty_id: 322,
            subcounty: 'NYAMIRA NORTH',
            county_id: 46,
            county: 'NYAMIRA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45199',
            },
            ward_id: 1435,
            name: 'Bogichora',
            subcounty_id: 323,
            subcounty: 'NYAMIRA SOUTH',
            county_id: 46,
            county: 'NYAMIRA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4519a',
            },
            ward_id: 1437,
            name: 'Bonyamatuta',
            subcounty_id: 323,
            subcounty: 'NYAMIRA SOUTH',
            county_id: 46,
            county: 'NYAMIRA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4519b',
            },
            ward_id: 1436,
            name: 'Bosamaro',
            subcounty_id: 323,
            subcounty: 'NYAMIRA SOUTH',
            county_id: 46,
            county: 'NYAMIRA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4519c',
            },
            ward_id: 1434,
            name: 'Nyamaiya',
            subcounty_id: 323,
            subcounty: 'NYAMIRA SOUTH',
            county_id: 46,
            county: 'NYAMIRA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4519d',
            },
            ward_id: 1438,
            name: 'Township',
            subcounty_id: 323,
            subcounty: 'NYAMIRA SOUTH',
            county_id: 46,
            county: 'NYAMIRA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4519e',
            },
            ward_id: 396,
            name: 'ENGINEER',
            subcounty_id: 119,
            subcounty: 'KINANGOP',
            county_id: 18,
            county: 'NYANDARUA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4519f',
            },
            ward_id: 397,
            name: 'GATHAARA',
            subcounty_id: 119,
            subcounty: 'KINANGOP',
            county_id: 18,
            county: 'NYANDARUA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f451a0',
            },
            ward_id: 970,
            name: 'GITHABAI',
            subcounty_id: 119,
            subcounty: 'KINANGOP',
            county_id: 18,
            county: 'NYANDARUA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f451a1',
            },
            ward_id: 971,
            name: 'MAGUMU',
            subcounty_id: 119,
            subcounty: 'KINANGOP',
            county_id: 18,
            county: 'NYANDARUA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f451a2',
            },
            ward_id: 399,
            name: 'MURUNGARU',
            subcounty_id: 119,
            subcounty: 'KINANGOP',
            county_id: 18,
            county: 'NYANDARUA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f451a3',
            },
            ward_id: 774,
            name: 'NJAMBINI',
            subcounty_id: 119,
            subcounty: 'KINANGOP',
            county_id: 18,
            county: 'NYANDARUA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f451a4',
            },
            ward_id: 398,
            name: 'NORTH KINANGOP',
            subcounty_id: 119,
            subcounty: 'KINANGOP',
            county_id: 18,
            county: 'NYANDARUA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f451a5',
            },
            ward_id: 969,
            name: 'NYAKIO',
            subcounty_id: 119,
            subcounty: 'KINANGOP',
            county_id: 18,
            county: 'NYANDARUA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f451a6',
            },
            ward_id: 1039,
            name: 'KAIMBAGA',
            subcounty_id: 121,
            subcounty: 'OLKALOU',
            county_id: 18,
            county: 'NYANDARUA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f451a7',
            },
            ward_id: 1040,
            name: 'KANJUIRI',
            subcounty_id: 121,
            subcounty: 'OLKALOU',
            county_id: 18,
            county: 'NYANDARUA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f451a8',
            },
            ward_id: 1041,
            name: 'KARAU',
            subcounty_id: 121,
            subcounty: 'OLKALOU',
            county_id: 18,
            county: 'NYANDARUA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f451a9',
            },
            ward_id: 1042,
            name: 'MIRANGINE',
            subcounty_id: 121,
            subcounty: 'OLKALOU',
            county_id: 18,
            county: 'NYANDARUA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f451aa',
            },
            ward_id: 1043,
            name: 'RURII',
            subcounty_id: 121,
            subcounty: 'OLKALOU',
            county_id: 18,
            county: 'NYANDARUA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f451ab',
            },
            ward_id: 972,
            name: 'GETA',
            subcounty_id: 122,
            subcounty: 'KIPIPIRI',
            county_id: 18,
            county: 'NYANDARUA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f451ac',
            },
            ward_id: 313,
            name: 'GITHIORO',
            subcounty_id: 122,
            subcounty: 'KIPIPIRI',
            county_id: 18,
            county: 'NYANDARUA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f451ad',
            },
            ward_id: 401,
            name: 'KIPIPIRI',
            subcounty_id: 122,
            subcounty: 'KIPIPIRI',
            county_id: 18,
            county: 'NYANDARUA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f451ae',
            },
            ward_id: 400,
            name: 'WANJOHI',
            subcounty_id: 122,
            subcounty: 'KIPIPIRI',
            county_id: 18,
            county: 'NYANDARUA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f451af',
            },
            ward_id: 1035,
            name: 'CHARAGITA',
            subcounty_id: 124,
            subcounty: 'OLJOROROK',
            county_id: 18,
            county: 'NYANDARUA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f451b0',
            },
            ward_id: 1036,
            name: 'GATHANJI',
            subcounty_id: 124,
            subcounty: 'OLJOROROK',
            county_id: 18,
            county: 'NYANDARUA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f451b1',
            },
            ward_id: 1037,
            name: 'GATIMU',
            subcounty_id: 124,
            subcounty: 'OLJOROROK',
            county_id: 18,
            county: 'NYANDARUA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f451b2',
            },
            ward_id: 1038,
            name: 'WERU',
            subcounty_id: 124,
            subcounty: 'OLJOROROK',
            county_id: 18,
            county: 'NYANDARUA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f451b3',
            },
            ward_id: 1031,
            name: 'CENTRAL',
            subcounty_id: 125,
            subcounty: 'NDARAGWA',
            county_id: 18,
            county: 'NYANDARUA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f451b4',
            },
            ward_id: 1032,
            name: 'KIRIITA',
            subcounty_id: 125,
            subcounty: 'NDARAGWA',
            county_id: 18,
            county: 'NYANDARUA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f451b5',
            },
            ward_id: 1033,
            name: 'LESHAU PONDO',
            subcounty_id: 125,
            subcounty: 'NDARAGWA',
            county_id: 18,
            county: 'NYANDARUA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f451b6',
            },
            ward_id: 1034,
            name: 'SHAMATA ',
            subcounty_id: 125,
            subcounty: 'NDARAGWA',
            county_id: 18,
            county: 'NYANDARUA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f451b7',
            },
            ward_id: 1413,
            name: 'Charagita',
            subcounty_id: 1802,
            subcounty: 'Mirangine',
            county_id: 18,
            county: 'NYANDARUA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f451b8',
            },
            ward_id: 1411,
            name: 'Kanjuiri Ridge',
            subcounty_id: 1802,
            subcounty: 'Mirangine',
            county_id: 18,
            county: 'NYANDARUA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f451b9',
            },
            ward_id: 1412,
            name: 'Mirangine',
            subcounty_id: 1802,
            subcounty: 'Mirangine',
            county_id: 18,
            county: 'NYANDARUA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f451ba',
            },
            ward_id: 1415,
            name: 'Kaimbaga',
            subcounty_id: 1805,
            subcounty: 'Nyandarua Central',
            county_id: 18,
            county: 'NYANDARUA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f451bb',
            },
            ward_id: 1414,
            name: 'Karau',
            subcounty_id: 1805,
            subcounty: 'Nyandarua Central',
            county_id: 18,
            county: 'NYANDARUA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f451bc',
            },
            ward_id: 1416,
            name: 'Rurii',
            subcounty_id: 1805,
            subcounty: 'Nyandarua Central',
            county_id: 18,
            county: 'NYANDARUA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f451bd',
            },
            ward_id: 975,
            name: 'AGUTHI-GAAKI',
            subcounty_id: 126,
            subcounty: 'TETU',
            county_id: 19,
            county: 'NYERI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f451be',
            },
            ward_id: 973,
            name: 'DEDAN KIMATHI',
            subcounty_id: 126,
            subcounty: 'TETU',
            county_id: 19,
            county: 'NYERI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f451bf',
            },
            ward_id: 974,
            name: 'WAMAGANA',
            subcounty_id: 126,
            subcounty: 'TETU',
            county_id: 19,
            county: 'NYERI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f451c0',
            },
            ward_id: 983,
            name: 'GAKAWA',
            subcounty_id: 127,
            subcounty: 'KIENI EAST',
            county_id: 19,
            county: 'NYERI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f451c1',
            },
            ward_id: 982,
            name: 'KABARU',
            subcounty_id: 127,
            subcounty: 'KIENI EAST',
            county_id: 19,
            county: 'NYERI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f451c2',
            },
            ward_id: 977,
            name: 'NAROMORU/KIAMATHAGA',
            subcounty_id: 127,
            subcounty: 'KIENI EAST',
            county_id: 19,
            county: 'NYERI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f451c3',
            },
            ward_id: 981,
            name: 'THEGU RIVER',
            subcounty_id: 127,
            subcounty: 'KIENI EAST',
            county_id: 19,
            county: 'NYERI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f451c4',
            },
            ward_id: 980,
            name: 'GATARAKWA',
            subcounty_id: 128,
            subcounty: 'KIENI WEST',
            county_id: 19,
            county: 'NYERI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f451c5',
            },
            ward_id: 979,
            name: 'MUGUNDA',
            subcounty_id: 128,
            subcounty: 'KIENI WEST',
            county_id: 19,
            county: 'NYERI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f451c6',
            },
            ward_id: 976,
            name: 'MWEIGA',
            subcounty_id: 128,
            subcounty: 'KIENI WEST',
            county_id: 19,
            county: 'NYERI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f451c7',
            },
            ward_id: 978,
            name: 'MWIYOGO/ENDARASHA',
            subcounty_id: 128,
            subcounty: 'KIENI WEST',
            county_id: 19,
            county: 'NYERI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f451c8',
            },
            ward_id: 584,
            name: 'IRIAINI',
            subcounty_id: 129,
            subcounty: 'MATHIRA EAST',
            county_id: 19,
            county: 'NYERI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f451c9',
            },
            ward_id: 394,
            name: 'KARATINA TOWN',
            subcounty_id: 129,
            subcounty: 'MATHIRA EAST',
            county_id: 19,
            county: 'NYERI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f451ca',
            },
            ward_id: 585,
            name: 'KONYU',
            subcounty_id: 129,
            subcounty: 'MATHIRA EAST',
            county_id: 19,
            county: 'NYERI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f451cb',
            },
            ward_id: 985,
            name: 'MAGUTU',
            subcounty_id: 129,
            subcounty: 'MATHIRA EAST',
            county_id: 19,
            county: 'NYERI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f451cc',
            },
            ward_id: 587,
            name: 'KIRIMUKUYU',
            subcounty_id: 130,
            subcounty: 'MATHIRA WEST',
            county_id: 19,
            county: 'NYERI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f451cd',
            },
            ward_id: 984,
            name: 'RUGURU',
            subcounty_id: 130,
            subcounty: 'MATHIRA WEST',
            county_id: 19,
            county: 'NYERI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f451ce',
            },
            ward_id: 248,
            name: 'CHINGA',
            subcounty_id: 131,
            subcounty: 'NYERI SOUTH',
            county_id: 19,
            county: 'NYERI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f451cf',
            },
            ward_id: 247,
            name: 'IRIA-INI',
            subcounty_id: 131,
            subcounty: 'NYERI SOUTH',
            county_id: 19,
            county: 'NYERI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f451d0',
            },
            ward_id: 321,
            name: 'KARIMA',
            subcounty_id: 131,
            subcounty: 'NYERI SOUTH',
            county_id: 19,
            county: 'NYERI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f451d1',
            },
            ward_id: 395,
            name: 'MAHIGA',
            subcounty_id: 131,
            subcounty: 'NYERI SOUTH',
            county_id: 19,
            county: 'NYERI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f451d2',
            },
            ward_id: 1240,
            name: 'Gikondi',
            subcounty_id: 132,
            subcounty: 'MUKURWE-INI',
            county_id: 19,
            county: 'NYERI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f451d3',
            },
            ward_id: 1243,
            name: 'Mukurwe-Ini Central',
            subcounty_id: 132,
            subcounty: 'MUKURWE-INI',
            county_id: 19,
            county: 'NYERI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f451d4',
            },
            ward_id: 1242,
            name: 'Mukurwe-Ini West',
            subcounty_id: 132,
            subcounty: 'MUKURWE-INI',
            county_id: 19,
            county: 'NYERI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f451d5',
            },
            ward_id: 1241,
            name: 'Rugi',
            subcounty_id: 132,
            subcounty: 'MUKURWE-INI',
            county_id: 19,
            county: 'NYERI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f451d6',
            },
            ward_id: 324,
            name: 'GATITU/MURUGURU',
            subcounty_id: 133,
            subcounty: 'NYERI CENTRAL',
            county_id: 19,
            county: 'NYERI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f451d7',
            },
            ward_id: 326,
            name: 'KAMAKWA/MUKARO',
            subcounty_id: 133,
            subcounty: 'NYERI CENTRAL',
            county_id: 19,
            county: 'NYERI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f451d8',
            },
            ward_id: 322,
            name: 'KIGANJO/MATHARI',
            subcounty_id: 133,
            subcounty: 'NYERI CENTRAL',
            county_id: 19,
            county: 'NYERI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f451d9',
            },
            ward_id: 325,
            name: "RURING'U / KARIA",
            subcounty_id: 133,
            subcounty: 'NYERI CENTRAL',
            county_id: 19,
            county: 'NYERI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f451da',
            },
            ward_id: 323,
            name: 'RWARE',
            subcounty_id: 133,
            subcounty: 'NYERI CENTRAL',
            county_id: 19,
            county: 'NYERI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f451db',
            },
            ward_id: 481,
            name: 'ANGATA NAYOKIE',
            subcounty_id: 172,
            subcounty: 'SAMBURU CENTRAL',
            county_id: 25,
            county: 'SAMBURU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f451dc',
            },
            ward_id: 482,
            name: 'BAAWA',
            subcounty_id: 172,
            subcounty: 'SAMBURU CENTRAL',
            county_id: 25,
            county: 'SAMBURU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f451dd',
            },
            ward_id: 1001,
            name: 'LODOKEJEK',
            subcounty_id: 172,
            subcounty: 'SAMBURU CENTRAL',
            county_id: 25,
            county: 'SAMBURU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f451de',
            },
            ward_id: 475,
            name: 'LOOSUK',
            subcounty_id: 172,
            subcounty: 'SAMBURU CENTRAL',
            county_id: 25,
            county: 'SAMBURU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f451df',
            },
            ward_id: 263,
            name: 'MARALAL',
            subcounty_id: 172,
            subcounty: 'SAMBURU CENTRAL',
            county_id: 25,
            county: 'SAMBURU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f451e0',
            },
            ward_id: 476,
            name: 'PORRO',
            subcounty_id: 172,
            subcounty: 'SAMBURU CENTRAL',
            county_id: 25,
            county: 'SAMBURU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f451e1',
            },
            ward_id: 589,
            name: 'SUGUTA MARMAR',
            subcounty_id: 172,
            subcounty: 'SAMBURU CENTRAL',
            county_id: 25,
            county: 'SAMBURU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f451e2',
            },
            ward_id: 485,
            name: 'WAMBA EAST',
            subcounty_id: 173,
            subcounty: 'SAMBURU EAST',
            county_id: 25,
            county: 'SAMBURU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f451e3',
            },
            ward_id: 486,
            name: 'WAMBA NORTH',
            subcounty_id: 173,
            subcounty: 'SAMBURU EAST',
            county_id: 25,
            county: 'SAMBURU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f451e4',
            },
            ward_id: 484,
            name: 'WAMBA WEST',
            subcounty_id: 173,
            subcounty: 'SAMBURU EAST',
            county_id: 25,
            county: 'SAMBURU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f451e5',
            },
            ward_id: 483,
            name: 'WASO',
            subcounty_id: 173,
            subcounty: 'SAMBURU EAST',
            county_id: 25,
            county: 'SAMBURU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f451e6',
            },
            ward_id: 477,
            name: 'EL-BARTA',
            subcounty_id: 174,
            subcounty: 'SAMBURU NORTH',
            county_id: 25,
            county: 'SAMBURU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f451e7',
            },
            ward_id: 478,
            name: 'NACHOLA',
            subcounty_id: 174,
            subcounty: 'SAMBURU NORTH',
            county_id: 25,
            county: 'SAMBURU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f451e8',
            },
            ward_id: 479,
            name: 'NDOTO',
            subcounty_id: 174,
            subcounty: 'SAMBURU NORTH',
            county_id: 25,
            county: 'SAMBURU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f451e9',
            },
            ward_id: 480,
            name: 'NYIRO',
            subcounty_id: 174,
            subcounty: 'SAMBURU NORTH',
            county_id: 25,
            county: 'SAMBURU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f451ea',
            },
            ward_id: 1455,
            name: 'Central Alego',
            subcounty_id: 279,
            subcounty: 'Alego Usonga',
            county_id: 41,
            county: 'SIAYA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f451eb',
            },
            ward_id: 1457,
            name: 'North Alego',
            subcounty_id: 279,
            subcounty: 'Alego Usonga',
            county_id: 41,
            county: 'SIAYA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f451ec',
            },
            ward_id: 1456,
            name: 'Siaya Township',
            subcounty_id: 279,
            subcounty: 'Alego Usonga',
            county_id: 41,
            county: 'SIAYA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f451ed',
            },
            ward_id: 1458,
            name: 'South East Alego',
            subcounty_id: 279,
            subcounty: 'Alego Usonga',
            county_id: 41,
            county: 'SIAYA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f451ee',
            },
            ward_id: 1453,
            name: 'Usonga',
            subcounty_id: 279,
            subcounty: 'Alego Usonga',
            county_id: 41,
            county: 'SIAYA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f451ef',
            },
            ward_id: 1454,
            name: 'West Alego',
            subcounty_id: 279,
            subcounty: 'Alego Usonga',
            county_id: 41,
            county: 'SIAYA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f451f0',
            },
            ward_id: 808,
            name: 'CENTRAL GEM',
            subcounty_id: 280,
            subcounty: 'GEM',
            county_id: 41,
            county: 'SIAYA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f451f1',
            },
            ward_id: 810,
            name: 'EAST GEM',
            subcounty_id: 280,
            subcounty: 'GEM',
            county_id: 41,
            county: 'SIAYA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f451f2',
            },
            ward_id: 806,
            name: 'NORTH GEM',
            subcounty_id: 280,
            subcounty: 'GEM',
            county_id: 41,
            county: 'SIAYA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f451f3',
            },
            ward_id: 811,
            name: 'SOUTH GEM',
            subcounty_id: 280,
            subcounty: 'GEM',
            county_id: 41,
            county: 'SIAYA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f451f4',
            },
            ward_id: 807,
            name: 'WEST GEM',
            subcounty_id: 280,
            subcounty: 'GEM',
            county_id: 41,
            county: 'SIAYA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f451f5',
            },
            ward_id: 809,
            name: 'YALA TOWNSHIP',
            subcounty_id: 280,
            subcounty: 'GEM',
            county_id: 41,
            county: 'SIAYA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f451f6',
            },
            ward_id: 669,
            name: 'EAST UGENYA',
            subcounty_id: 281,
            subcounty: 'UGENYA',
            county_id: 41,
            county: 'SIAYA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f451f7',
            },
            ward_id: 668,
            name: 'NORTH UGENYA',
            subcounty_id: 281,
            subcounty: 'UGENYA',
            county_id: 41,
            county: 'SIAYA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f451f8',
            },
            ward_id: 667,
            name: 'UKWALA',
            subcounty_id: 281,
            subcounty: 'UGENYA',
            county_id: 41,
            county: 'SIAYA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f451f9',
            },
            ward_id: 666,
            name: 'WEST UGENYA',
            subcounty_id: 281,
            subcounty: 'UGENYA',
            county_id: 41,
            county: 'SIAYA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f451fa',
            },
            ward_id: 670,
            name: 'SIDINDI',
            subcounty_id: 282,
            subcounty: 'UGUNJA',
            county_id: 41,
            county: 'SIAYA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f451fb',
            },
            ward_id: 671,
            name: 'SIGOMERE',
            subcounty_id: 282,
            subcounty: 'UGUNJA',
            county_id: 41,
            county: 'SIAYA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f451fc',
            },
            ward_id: 672,
            name: 'UGUNJA',
            subcounty_id: 282,
            subcounty: 'UGUNJA',
            county_id: 41,
            county: 'SIAYA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f451fd',
            },
            ward_id: 813,
            name: 'CENTRAL SAKWA',
            subcounty_id: 283,
            subcounty: 'BONDO',
            county_id: 41,
            county: 'SIAYA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f451fe',
            },
            ward_id: 817,
            name: 'NORTH SAKWA',
            subcounty_id: 283,
            subcounty: 'BONDO',
            county_id: 41,
            county: 'SIAYA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f451ff',
            },
            ward_id: 814,
            name: 'SOUTH SAKWA',
            subcounty_id: 283,
            subcounty: 'BONDO',
            county_id: 41,
            county: 'SIAYA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45200',
            },
            ward_id: 816,
            name: 'WEST SAKWA',
            subcounty_id: 283,
            subcounty: 'BONDO',
            county_id: 41,
            county: 'SIAYA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45201',
            },
            ward_id: 812,
            name: 'WEST YIMBO',
            subcounty_id: 283,
            subcounty: 'BONDO',
            county_id: 41,
            county: 'SIAYA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45202',
            },
            ward_id: 815,
            name: 'YIMBO EAST',
            subcounty_id: 283,
            subcounty: 'BONDO',
            county_id: 41,
            county: 'SIAYA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45203',
            },
            ward_id: 818,
            name: 'EAST ASEMBO',
            subcounty_id: 284,
            subcounty: 'RARIEDA',
            county_id: 41,
            county: 'SIAYA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45204',
            },
            ward_id: 538,
            name: 'NORTH UYOMA',
            subcounty_id: 284,
            subcounty: 'RARIEDA',
            county_id: 41,
            county: 'SIAYA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45205',
            },
            ward_id: 539,
            name: 'SOUTH UYOMA',
            subcounty_id: 284,
            subcounty: 'RARIEDA',
            county_id: 41,
            county: 'SIAYA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45206',
            },
            ward_id: 819,
            name: 'WEST ASEMBO',
            subcounty_id: 284,
            subcounty: 'RARIEDA',
            county_id: 41,
            county: 'SIAYA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45207',
            },
            ward_id: 540,
            name: 'WEST UYOMA',
            subcounty_id: 284,
            subcounty: 'RARIEDA',
            county_id: 41,
            county: 'SIAYA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45208',
            },
            ward_id: 189,
            name: 'BURA',
            subcounty_id: 26,
            subcounty: 'MWATATE',
            county_id: 6,
            county: 'TAITA TAVETA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45209',
            },
            ward_id: 795,
            name: 'CHAWIA',
            subcounty_id: 26,
            subcounty: 'MWATATE',
            county_id: 6,
            county: 'TAITA TAVETA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4520a',
            },
            ward_id: 577,
            name: 'MWATATE',
            subcounty_id: 26,
            subcounty: 'MWATATE',
            county_id: 6,
            county: 'TAITA TAVETA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4520b',
            },
            ward_id: 574,
            name: 'RONGE',
            subcounty_id: 26,
            subcounty: 'MWATATE',
            county_id: 6,
            county: 'TAITA TAVETA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4520c',
            },
            ward_id: 578,
            name: 'WUSI/KISHAMBA',
            subcounty_id: 26,
            subcounty: 'MWATATE',
            county_id: 6,
            county: 'TAITA TAVETA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4520d',
            },
            ward_id: 1239,
            name: 'Mwanda Mgange',
            subcounty_id: 27,
            subcounty: 'TAITA',
            county_id: 6,
            county: 'TAITA TAVETA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4520e',
            },
            ward_id: 1237,
            name: 'Werugha',
            subcounty_id: 27,
            subcounty: 'TAITA',
            county_id: 6,
            county: 'TAITA TAVETA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4520f',
            },
            ward_id: 1238,
            name: 'Wumingu Kishushe',
            subcounty_id: 27,
            subcounty: 'TAITA',
            county_id: 6,
            county: 'TAITA TAVETA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45210',
            },
            ward_id: 1236,
            name: 'Wundanyi Mbale',
            subcounty_id: 27,
            subcounty: 'TAITA',
            county_id: 6,
            county: 'TAITA TAVETA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45211',
            },
            ward_id: 280,
            name: 'BOMANI',
            subcounty_id: 28,
            subcounty: 'TAVETA',
            county_id: 6,
            county: 'TAITA TAVETA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45212',
            },
            ward_id: 117,
            name: 'CHALA',
            subcounty_id: 28,
            subcounty: 'TAVETA',
            county_id: 6,
            county: 'TAITA TAVETA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45213',
            },
            ward_id: 566,
            name: 'MAHOO',
            subcounty_id: 28,
            subcounty: 'TAVETA',
            county_id: 6,
            county: 'TAITA TAVETA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45214',
            },
            ward_id: 119,
            name: 'MATA',
            subcounty_id: 28,
            subcounty: 'TAVETA',
            county_id: 6,
            county: 'TAITA TAVETA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45215',
            },
            ward_id: 281,
            name: 'MBOGHONI',
            subcounty_id: 28,
            subcounty: 'TAVETA',
            county_id: 6,
            county: 'TAITA TAVETA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45216',
            },
            ward_id: 824,
            name: 'KALOLENI',
            subcounty_id: 29,
            subcounty: 'VOI',
            county_id: 6,
            county: 'TAITA TAVETA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45217',
            },
            ward_id: 282,
            name: 'KASIGAU',
            subcounty_id: 29,
            subcounty: 'VOI',
            county_id: 6,
            county: 'TAITA TAVETA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45218',
            },
            ward_id: 732,
            name: 'MARUNGU',
            subcounty_id: 29,
            subcounty: 'VOI',
            county_id: 6,
            county: 'TAITA TAVETA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45219',
            },
            ward_id: 645,
            name: 'MBOLOLO',
            subcounty_id: 29,
            subcounty: 'VOI',
            county_id: 6,
            county: 'TAITA TAVETA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4521a',
            },
            ward_id: 733,
            name: 'NGOLIA',
            subcounty_id: 29,
            subcounty: 'VOI',
            county_id: 6,
            county: 'TAITA TAVETA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4521b',
            },
            ward_id: 674,
            name: 'SAGALA',
            subcounty_id: 29,
            subcounty: 'VOI',
            county_id: 6,
            county: 'TAITA TAVETA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4521c',
            },
            ward_id: 1441,
            name: 'Garsen Central',
            subcounty_id: 21,
            subcounty: 'TANA DELTA',
            county_id: 4,
            county: 'TANA RIVER',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4521d',
            },
            ward_id: 1443,
            name: 'Garsen North',
            subcounty_id: 21,
            subcounty: 'TANA DELTA',
            county_id: 4,
            county: 'TANA RIVER',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4521e',
            },
            ward_id: 1439,
            name: 'Garsen South',
            subcounty_id: 21,
            subcounty: 'TANA DELTA',
            county_id: 4,
            county: 'TANA RIVER',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4521f',
            },
            ward_id: 1442,
            name: 'Garsen West',
            subcounty_id: 21,
            subcounty: 'TANA DELTA',
            county_id: 4,
            county: 'TANA RIVER',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45220',
            },
            ward_id: 1073,
            name: 'Kipini East',
            subcounty_id: 21,
            subcounty: 'TANA DELTA',
            county_id: 4,
            county: 'TANA RIVER',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45221',
            },
            ward_id: 1440,
            name: 'Kipini West',
            subcounty_id: 21,
            subcounty: 'TANA DELTA',
            county_id: 4,
            county: 'TANA RIVER',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45222',
            },
            ward_id: 1450,
            name: 'Bangale',
            subcounty_id: 22,
            subcounty: 'TANA NORTH',
            county_id: 4,
            county: 'TANA RIVER',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45223',
            },
            ward_id: 1448,
            name: 'Chewele',
            subcounty_id: 22,
            subcounty: 'TANA NORTH',
            county_id: 4,
            county: 'TANA RIVER',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45224',
            },
            ward_id: 1449,
            name: 'Hirimani ',
            subcounty_id: 22,
            subcounty: 'TANA NORTH',
            county_id: 4,
            county: 'TANA RIVER',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45225',
            },
            ward_id: 1452,
            name: 'Madogo',
            subcounty_id: 22,
            subcounty: 'TANA NORTH',
            county_id: 4,
            county: 'TANA RIVER',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45226',
            },
            ward_id: 1451,
            name: 'Sala',
            subcounty_id: 22,
            subcounty: 'TANA NORTH',
            county_id: 4,
            county: 'TANA RIVER',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45227',
            },
            ward_id: 1446,
            name: 'Chewani',
            subcounty_id: 23,
            subcounty: 'TANA RIVER',
            county_id: 4,
            county: 'TANA RIVER',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45228',
            },
            ward_id: 1444,
            name: 'Kinakomba',
            subcounty_id: 23,
            subcounty: 'TANA RIVER',
            county_id: 4,
            county: 'TANA RIVER',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45229',
            },
            ward_id: 1445,
            name: 'Mikinduni',
            subcounty_id: 23,
            subcounty: 'TANA RIVER',
            county_id: 4,
            county: 'TANA RIVER',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4522a',
            },
            ward_id: 1447,
            name: 'Wayu',
            subcounty_id: 23,
            subcounty: 'TANA RIVER',
            county_id: 4,
            county: 'TANA RIVER',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4522b',
            },
            ward_id: 575,
            name: 'IGAMBANG`OMBE',
            subcounty_id: 73,
            subcounty: "IGAMBANG'OMBE",
            county_id: 13,
            county: 'THARAKA-NITHI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4522c',
            },
            ward_id: 960,
            name: 'MARIANI',
            subcounty_id: 73,
            subcounty: "IGAMBANG'OMBE",
            county_id: 13,
            county: 'THARAKA-NITHI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4522d',
            },
            ward_id: 1467,
            name: 'Chogoria',
            subcounty_id: 74,
            subcounty: 'MAARA',
            county_id: 13,
            county: 'THARAKA-NITHI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4522e',
            },
            ward_id: 1466,
            name: 'Ganga',
            subcounty_id: 74,
            subcounty: 'MAARA',
            county_id: 13,
            county: 'THARAKA-NITHI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4522f',
            },
            ward_id: 1463,
            name: 'Mitheru',
            subcounty_id: 74,
            subcounty: 'MAARA',
            county_id: 13,
            county: 'THARAKA-NITHI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45230',
            },
            ward_id: 1464,
            name: 'Muthambi',
            subcounty_id: 74,
            subcounty: 'MAARA',
            county_id: 13,
            county: 'THARAKA-NITHI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45231',
            },
            ward_id: 1465,
            name: 'Mwimbi',
            subcounty_id: 74,
            subcounty: 'MAARA',
            county_id: 13,
            county: 'THARAKA-NITHI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45232',
            },
            ward_id: 1468,
            name: 'Karingani',
            subcounty_id: 75,
            subcounty: 'MERU SOUTH',
            county_id: 13,
            county: 'THARAKA-NITHI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45233',
            },
            ward_id: 1469,
            name: 'Magumoni',
            subcounty_id: 75,
            subcounty: 'MERU SOUTH',
            county_id: 13,
            county: 'THARAKA-NITHI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45234',
            },
            ward_id: 1470,
            name: 'Mugwe',
            subcounty_id: 75,
            subcounty: 'MERU SOUTH',
            county_id: 13,
            county: 'THARAKA-NITHI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45235',
            },
            ward_id: 750,
            name: 'GATUNGA',
            subcounty_id: 76,
            subcounty: 'THARAKA NORTH',
            county_id: 13,
            county: 'THARAKA-NITHI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45236',
            },
            ward_id: 751,
            name: 'MUKOTHIMA',
            subcounty_id: 76,
            subcounty: 'THARAKA NORTH',
            county_id: 13,
            county: 'THARAKA-NITHI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45237',
            },
            ward_id: 918,
            name: 'CHIAKARIGA',
            subcounty_id: 77,
            subcounty: 'THARAKA SOUTH',
            county_id: 13,
            county: 'THARAKA-NITHI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45238',
            },
            ward_id: 919,
            name: 'MARIMANTI',
            subcounty_id: 77,
            subcounty: 'THARAKA SOUTH',
            county_id: 13,
            county: 'THARAKA-NITHI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45239',
            },
            ward_id: 917,
            name: 'NKONDI',
            subcounty_id: 77,
            subcounty: 'THARAKA SOUTH',
            county_id: 13,
            county: 'THARAKA-NITHI',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4523a',
            },
            ward_id: 1394,
            name: 'Kinyoro',
            subcounty_id: 175,
            subcounty: 'TRANS NZOIA WEST',
            county_id: 26,
            county: 'TRANSZOIA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4523b',
            },
            ward_id: 1397,
            name: 'Machewa',
            subcounty_id: 175,
            subcounty: 'TRANS NZOIA WEST',
            county_id: 26,
            county: 'TRANSZOIA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4523c',
            },
            ward_id: 1395,
            name: 'Matisi',
            subcounty_id: 175,
            subcounty: 'TRANS NZOIA WEST',
            county_id: 26,
            county: 'TRANSZOIA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4523d',
            },
            ward_id: 1045,
            name: 'Saboti',
            subcounty_id: 175,
            subcounty: 'TRANS NZOIA WEST',
            county_id: 26,
            county: 'TRANSZOIA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4523e',
            },
            ward_id: 1396,
            name: 'Tuwani',
            subcounty_id: 175,
            subcounty: 'TRANS NZOIA WEST',
            county_id: 26,
            county: 'TRANSZOIA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4523f',
            },
            ward_id: 1404,
            name: 'Chepsiro/Kiptoror',
            subcounty_id: 176,
            subcounty: 'TRANS NZOIA EAST',
            county_id: 26,
            county: 'TRANSZOIA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45240',
            },
            ward_id: 1403,
            name: 'Cherangany/Suwerwa',
            subcounty_id: 176,
            subcounty: 'TRANS NZOIA EAST',
            county_id: 26,
            county: 'TRANSZOIA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45241',
            },
            ward_id: 1401,
            name: 'Kaplamai',
            subcounty_id: 176,
            subcounty: 'TRANS NZOIA EAST',
            county_id: 26,
            county: 'TRANSZOIA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45242',
            },
            ward_id: 1399,
            name: 'Makutano',
            subcounty_id: 176,
            subcounty: 'TRANS NZOIA EAST',
            county_id: 26,
            county: 'TRANSZOIA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45243',
            },
            ward_id: 1402,
            name: 'Motosiet',
            subcounty_id: 176,
            subcounty: 'TRANS NZOIA EAST',
            county_id: 26,
            county: 'TRANSZOIA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45244',
            },
            ward_id: 1398,
            name: 'Sinyerere',
            subcounty_id: 176,
            subcounty: 'TRANS NZOIA EAST',
            county_id: 26,
            county: 'TRANSZOIA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45245',
            },
            ward_id: 1405,
            name: 'Sitatunga',
            subcounty_id: 176,
            subcounty: 'TRANS NZOIA EAST',
            county_id: 26,
            county: 'TRANSZOIA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45246',
            },
            ward_id: 1002,
            name: 'BIDII',
            subcounty_id: 177,
            subcounty: 'KWANZA',
            county_id: 26,
            county: 'TRANSZOIA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45247',
            },
            ward_id: 487,
            name: 'KAPOMBOI',
            subcounty_id: 177,
            subcounty: 'KWANZA',
            county_id: 26,
            county: 'TRANSZOIA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45248',
            },
            ward_id: 833,
            name: 'KEIYO',
            subcounty_id: 177,
            subcounty: 'KWANZA',
            county_id: 26,
            county: 'TRANSZOIA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45249',
            },
            ward_id: 488,
            name: 'KWANZA',
            subcounty_id: 177,
            subcounty: 'KWANZA',
            county_id: 26,
            county: 'TRANSZOIA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4524a',
            },
            ward_id: 490,
            name: 'CHEPCHOINA',
            subcounty_id: 178,
            subcounty: 'ENDEBESS',
            county_id: 26,
            county: 'TRANSZOIA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4524b',
            },
            ward_id: 491,
            name: 'ENDEBESS',
            subcounty_id: 178,
            subcounty: 'ENDEBESS',
            county_id: 26,
            county: 'TRANSZOIA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4524c',
            },
            ward_id: 492,
            name: 'MATUMBEI',
            subcounty_id: 178,
            subcounty: 'ENDEBESS',
            county_id: 26,
            county: 'TRANSZOIA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4524d',
            },
            ward_id: 1003,
            name: 'HOSPITAL',
            subcounty_id: 179,
            subcounty: 'KIMININI',
            county_id: 26,
            county: 'TRANSZOIA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4524e',
            },
            ward_id: 511,
            name: 'KIMININI',
            subcounty_id: 179,
            subcounty: 'KIMININI',
            county_id: 26,
            county: 'TRANSZOIA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4524f',
            },
            ward_id: 861,
            name: 'NABISWA',
            subcounty_id: 179,
            subcounty: 'KIMININI',
            county_id: 26,
            county: 'TRANSZOIA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45250',
            },
            ward_id: 1004,
            name: 'SIKHENDU',
            subcounty_id: 179,
            subcounty: 'KIMININI',
            county_id: 26,
            county: 'TRANSZOIA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45251',
            },
            ward_id: 513,
            name: 'SIRENDE',
            subcounty_id: 179,
            subcounty: 'KIMININI',
            county_id: 26,
            county: 'TRANSZOIA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45252',
            },
            ward_id: 512,
            name: 'WAITALUK',
            subcounty_id: 179,
            subcounty: 'KIMININI',
            county_id: 26,
            county: 'TRANSZOIA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45253',
            },
            ward_id: 356,
            name: 'KAALENG/KAIKOR',
            subcounty_id: 160,
            subcounty: 'KIBISH',
            county_id: 23,
            county: 'TURKANA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45254',
            },
            ward_id: 443,
            name: 'KIBISH',
            subcounty_id: 160,
            subcounty: 'KIBISH',
            county_id: 23,
            county: 'TURKANA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45255',
            },
            ward_id: 1460,
            name: 'Lapur',
            subcounty_id: 160,
            subcounty: 'KIBISH',
            county_id: 23,
            county: 'TURKANA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45256',
            },
            ward_id: 991,
            name: 'KOTARUK/LOBEI',
            subcounty_id: 161,
            subcounty: 'LOIMA',
            county_id: 23,
            county: 'TURKANA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45257',
            },
            ward_id: 992,
            name: 'LOIMA',
            subcounty_id: 161,
            subcounty: 'LOIMA',
            county_id: 23,
            county: 'TURKANA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45258',
            },
            ward_id: 446,
            name: 'LOKIRIAMA/LORENGIPPI',
            subcounty_id: 161,
            subcounty: 'LOIMA',
            county_id: 23,
            county: 'TURKANA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45259',
            },
            ward_id: 445,
            name: 'TURKWEL',
            subcounty_id: 161,
            subcounty: 'LOIMA',
            county_id: 23,
            county: 'TURKANA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4525a',
            },
            ward_id: 408,
            name: 'KALOKOL',
            subcounty_id: 162,
            subcounty: 'TURKANA CENTRAL',
            county_id: 23,
            county: 'TURKANA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4525b',
            },
            ward_id: 990,
            name: 'KANAMKEMER',
            subcounty_id: 162,
            subcounty: 'TURKANA CENTRAL',
            county_id: 23,
            county: 'TURKANA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4525c',
            },
            ward_id: 407,
            name: "KANG'ATOTHA",
            subcounty_id: 162,
            subcounty: 'TURKANA CENTRAL',
            county_id: 23,
            county: 'TURKANA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4525d',
            },
            ward_id: 406,
            name: 'KERIO DELTA',
            subcounty_id: 162,
            subcounty: 'TURKANA CENTRAL',
            county_id: 23,
            county: 'TURKANA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4525e',
            },
            ward_id: 989,
            name: 'LODWAR TOWNSHIP',
            subcounty_id: 162,
            subcounty: 'TURKANA CENTRAL',
            county_id: 23,
            county: 'TURKANA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4525f',
            },
            ward_id: 776,
            name: 'KAPEDO/NAPEITOM',
            subcounty_id: 163,
            subcounty: 'TURKANA EAST',
            county_id: 23,
            county: 'TURKANA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45260',
            },
            ward_id: 994,
            name: 'KATILIA',
            subcounty_id: 163,
            subcounty: 'TURKANA EAST',
            county_id: 23,
            county: 'TURKANA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45261',
            },
            ward_id: 995,
            name: 'LOKORI/KOCHODIN',
            subcounty_id: 163,
            subcounty: 'TURKANA EAST',
            county_id: 23,
            county: 'TURKANA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45262',
            },
            ward_id: 353,
            name: 'KAERIS',
            subcounty_id: 164,
            subcounty: 'TURKANA NORTH',
            county_id: 23,
            county: 'TURKANA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45263',
            },
            ward_id: 354,
            name: 'LAKEZONE',
            subcounty_id: 164,
            subcounty: 'TURKANA NORTH',
            county_id: 23,
            county: 'TURKANA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45264',
            },
            ward_id: 355,
            name: 'LAPUR',
            subcounty_id: 164,
            subcounty: 'TURKANA NORTH',
            county_id: 23,
            county: 'TURKANA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45265',
            },
            ward_id: 449,
            name: 'KALAPATA',
            subcounty_id: 165,
            subcounty: 'TURKANA SOUTH',
            county_id: 23,
            county: 'TURKANA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45266',
            },
            ward_id: 447,
            name: 'KAPUTIR',
            subcounty_id: 165,
            subcounty: 'TURKANA SOUTH',
            county_id: 23,
            county: 'TURKANA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45267',
            },
            ward_id: 993,
            name: 'KATILU',
            subcounty_id: 165,
            subcounty: 'TURKANA SOUTH',
            county_id: 23,
            county: 'TURKANA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45268',
            },
            ward_id: 448,
            name: 'LOBOKAT',
            subcounty_id: 165,
            subcounty: 'TURKANA SOUTH',
            county_id: 23,
            county: 'TURKANA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45269',
            },
            ward_id: 775,
            name: 'LOKICHAR',
            subcounty_id: 165,
            subcounty: 'TURKANA SOUTH',
            county_id: 23,
            county: 'TURKANA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4526a',
            },
            ward_id: 986,
            name: 'KAKUMA',
            subcounty_id: 166,
            subcounty: 'TURKANA WEST',
            county_id: 23,
            county: 'TURKANA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4526b',
            },
            ward_id: 987,
            name: 'KALOBEYEI',
            subcounty_id: 166,
            subcounty: 'TURKANA WEST',
            county_id: 23,
            county: 'TURKANA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4526c',
            },
            ward_id: 371,
            name: 'LETEA',
            subcounty_id: 166,
            subcounty: 'TURKANA WEST',
            county_id: 23,
            county: 'TURKANA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4526d',
            },
            ward_id: 444,
            name: 'LOKICHOGGIO',
            subcounty_id: 166,
            subcounty: 'TURKANA WEST',
            county_id: 23,
            county: 'TURKANA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4526e',
            },
            ward_id: 370,
            name: 'LOPUR',
            subcounty_id: 166,
            subcounty: 'TURKANA WEST',
            county_id: 23,
            county: 'TURKANA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4526f',
            },
            ward_id: 249,
            name: 'NAKALALE',
            subcounty_id: 166,
            subcounty: 'TURKANA WEST',
            county_id: 23,
            county: 'TURKANA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45270',
            },
            ward_id: 988,
            name: 'NANAAM',
            subcounty_id: 166,
            subcounty: 'TURKANA WEST',
            county_id: 23,
            county: 'TURKANA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45271',
            },
            ward_id: 372,
            name: 'SONGOT',
            subcounty_id: 166,
            subcounty: 'TURKANA WEST',
            county_id: 23,
            county: 'TURKANA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45272',
            },
            ward_id: 418,
            name: 'AINABKOI/OLARE',
            subcounty_id: 180,
            subcounty: 'AINABKOI',
            county_id: 27,
            county: 'UASIN GISHU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45273',
            },
            ward_id: 416,
            name: 'KAPSOYA',
            subcounty_id: 180,
            subcounty: 'AINABKOI',
            county_id: 27,
            county: 'UASIN GISHU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45274',
            },
            ward_id: 417,
            name: 'KAPTAGAT',
            subcounty_id: 180,
            subcounty: 'AINABKOI',
            county_id: 27,
            county: 'UASIN GISHU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45275',
            },
            ward_id: 420,
            name: 'KIPKENYO',
            subcounty_id: 181,
            subcounty: 'KAPSERET',
            county_id: 27,
            county: 'UASIN GISHU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45276',
            },
            ward_id: 888,
            name: 'LANGAS',
            subcounty_id: 181,
            subcounty: 'KAPSERET',
            county_id: 27,
            county: 'UASIN GISHU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45277',
            },
            ward_id: 747,
            name: 'MEGUN',
            subcounty_id: 181,
            subcounty: 'KAPSERET',
            county_id: 27,
            county: 'UASIN GISHU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45278',
            },
            ward_id: 887,
            name: 'NGERIA',
            subcounty_id: 181,
            subcounty: 'KAPSERET',
            county_id: 27,
            county: 'UASIN GISHU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45279',
            },
            ward_id: 419,
            name: 'SIMAT/ KAPSERET',
            subcounty_id: 181,
            subcounty: 'KAPSERET',
            county_id: 27,
            county: 'UASIN GISHU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4527a',
            },
            ward_id: 891,
            name: 'CHEPTIRET/KIPCHAMO',
            subcounty_id: 182,
            subcounty: 'KESSES',
            county_id: 27,
            county: 'UASIN GISHU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4527b',
            },
            ward_id: 890,
            name: 'RACECOURSE',
            subcounty_id: 182,
            subcounty: 'KESSES',
            county_id: 27,
            county: 'UASIN GISHU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4527c',
            },
            ward_id: 893,
            name: 'TARAKWA',
            subcounty_id: 182,
            subcounty: 'KESSES',
            county_id: 27,
            county: 'UASIN GISHU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4527d',
            },
            ward_id: 892,
            name: 'TULWET/CHIYAT',
            subcounty_id: 182,
            subcounty: 'KESSES',
            county_id: 27,
            county: 'UASIN GISHU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4527e',
            },
            ward_id: 413,
            name: 'KARUNA/MEIBEKI',
            subcounty_id: 183,
            subcounty: 'MOIBEN',
            county_id: 27,
            county: 'UASIN GISHU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4527f',
            },
            ward_id: 415,
            name: 'KIMUMU',
            subcounty_id: 183,
            subcounty: 'MOIBEN',
            county_id: 27,
            county: 'UASIN GISHU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45280',
            },
            ward_id: 414,
            name: 'MOIBEN',
            subcounty_id: 183,
            subcounty: 'MOIBEN',
            county_id: 27,
            county: 'UASIN GISHU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45281',
            },
            ward_id: 412,
            name: 'SERGOIT',
            subcounty_id: 183,
            subcounty: 'MOIBEN',
            county_id: 27,
            county: 'UASIN GISHU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45282',
            },
            ward_id: 411,
            name: 'TEMBELIO',
            subcounty_id: 183,
            subcounty: 'MOIBEN',
            county_id: 27,
            county: 'UASIN GISHU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45283',
            },
            ward_id: 379,
            name: 'KAPKURES',
            subcounty_id: 184,
            subcounty: 'SOY',
            county_id: 27,
            county: 'UASIN GISHU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45284',
            },
            ward_id: 746,
            name: 'KIPSOMBA',
            subcounty_id: 184,
            subcounty: 'SOY',
            county_id: 27,
            county: 'UASIN GISHU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45285',
            },
            ward_id: 382,
            name: 'KUINET/KAPSUSWA',
            subcounty_id: 184,
            subcounty: 'SOY',
            county_id: 27,
            county: 'UASIN GISHU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45286',
            },
            ward_id: 377,
            name: "MOI'S BRIDGE",
            subcounty_id: 184,
            subcounty: 'SOY',
            county_id: 27,
            county: 'UASIN GISHU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45287',
            },
            ward_id: 745,
            name: 'SEGEROI/BARSOMBE',
            subcounty_id: 184,
            subcounty: 'SOY',
            county_id: 27,
            county: 'UASIN GISHU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45288',
            },
            ward_id: 381,
            name: 'SOY',
            subcounty_id: 184,
            subcounty: 'SOY',
            county_id: 27,
            county: 'UASIN GISHU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45289',
            },
            ward_id: 380,
            name: 'ZIWA',
            subcounty_id: 184,
            subcounty: 'SOY',
            county_id: 27,
            county: 'UASIN GISHU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4528a',
            },
            ward_id: 388,
            name: 'HURUMA',
            subcounty_id: 185,
            subcounty: 'TURBO',
            county_id: 27,
            county: 'UASIN GISHU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4528b',
            },
            ward_id: 385,
            name: 'KAMAGUT',
            subcounty_id: 185,
            subcounty: 'TURBO',
            county_id: 27,
            county: 'UASIN GISHU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4528c',
            },
            ward_id: 387,
            name: 'KAPSAOS',
            subcounty_id: 185,
            subcounty: 'TURBO',
            county_id: 27,
            county: 'UASIN GISHU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4528d',
            },
            ward_id: 386,
            name: 'KIPLOMBE',
            subcounty_id: 185,
            subcounty: 'TURBO',
            county_id: 27,
            county: 'UASIN GISHU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4528e',
            },
            ward_id: 383,
            name: 'NGENYILEL',
            subcounty_id: 185,
            subcounty: 'TURBO',
            county_id: 27,
            county: 'UASIN GISHU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4528f',
            },
            ward_id: 384,
            name: 'TAPSAGOI',
            subcounty_id: 185,
            subcounty: 'TURBO',
            county_id: 27,
            county: 'UASIN GISHU',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45290',
            },
            ward_id: 182,
            name: 'CENTRAL BUNYORE',
            subcounty_id: 256,
            subcounty: 'EMUHAYA',
            county_id: 38,
            county: 'VIHIGA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45291',
            },
            ward_id: 56,
            name: 'NORTH EAST BUNYORE',
            subcounty_id: 256,
            subcounty: 'EMUHAYA',
            county_id: 38,
            county: 'VIHIGA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45292',
            },
            ward_id: 183,
            name: 'WEST BUNYORE',
            subcounty_id: 256,
            subcounty: 'EMUHAYA',
            county_id: 38,
            county: 'VIHIGA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45293',
            },
            ward_id: 167,
            name: 'CENTRAL MARAGOLI',
            subcounty_id: 257,
            subcounty: 'VIHIGA',
            county_id: 38,
            county: 'VIHIGA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45294',
            },
            ward_id: 166,
            name: 'LUGAGA-WAMULUMA',
            subcounty_id: 257,
            subcounty: 'VIHIGA',
            county_id: 38,
            county: 'VIHIGA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45295',
            },
            ward_id: 192,
            name: 'MUNGOMA',
            subcounty_id: 257,
            subcounty: 'VIHIGA',
            county_id: 38,
            county: 'VIHIGA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45296',
            },
            ward_id: 58,
            name: 'SOUTH MARAGOLI',
            subcounty_id: 257,
            subcounty: 'VIHIGA',
            county_id: 38,
            county: 'VIHIGA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45297',
            },
            ward_id: 49,
            name: 'BUSALI',
            subcounty_id: 258,
            subcounty: 'SABATIA',
            county_id: 38,
            county: 'VIHIGA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45298',
            },
            ward_id: 48,
            name: 'CHAVAKALI',
            subcounty_id: 258,
            subcounty: 'SABATIA',
            county_id: 38,
            county: 'VIHIGA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f45299',
            },
            ward_id: 168,
            name: 'LYADUYWA/IZAVA',
            subcounty_id: 258,
            subcounty: 'SABATIA',
            county_id: 38,
            county: 'VIHIGA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4529a',
            },
            ward_id: 173,
            name: 'NORTH MARAGOLI',
            subcounty_id: 258,
            subcounty: 'SABATIA',
            county_id: 38,
            county: 'VIHIGA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4529b',
            },
            ward_id: 169,
            name: 'WEST SABATIA',
            subcounty_id: 258,
            subcounty: 'SABATIA',
            county_id: 38,
            county: 'VIHIGA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4529c',
            },
            ward_id: 174,
            name: 'WODANGA',
            subcounty_id: 258,
            subcounty: 'SABATIA',
            county_id: 38,
            county: 'VIHIGA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4529d',
            },
            ward_id: 180,
            name: 'EMABUNGO',
            subcounty_id: 259,
            subcounty: 'LUANDA',
            county_id: 38,
            county: 'VIHIGA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4529e',
            },
            ward_id: 55,
            name: 'LUANDA SOUTH',
            subcounty_id: 259,
            subcounty: 'LUANDA',
            county_id: 38,
            county: 'VIHIGA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f4529f',
            },
            ward_id: 175,
            name: 'LUANDA TOWNSHIP',
            subcounty_id: 259,
            subcounty: 'LUANDA',
            county_id: 38,
            county: 'VIHIGA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f452a0',
            },
            ward_id: 177,
            name: 'MWIBONA',
            subcounty_id: 259,
            subcounty: 'LUANDA',
            county_id: 38,
            county: 'VIHIGA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f452a1',
            },
            ward_id: 176,
            name: 'WEMILABI',
            subcounty_id: 259,
            subcounty: 'LUANDA',
            county_id: 38,
            county: 'VIHIGA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f452a2',
            },
            ward_id: 57,
            name: 'BANJA',
            subcounty_id: 260,
            subcounty: 'HAMISI',
            county_id: 38,
            county: 'VIHIGA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f452a3',
            },
            ward_id: 51,
            name: 'GISAMBAI',
            subcounty_id: 260,
            subcounty: 'HAMISI',
            county_id: 38,
            county: 'VIHIGA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f452a4',
            },
            ward_id: 54,
            name: 'JEPKOYAI',
            subcounty_id: 260,
            subcounty: 'HAMISI',
            county_id: 38,
            county: 'VIHIGA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f452a5',
            },
            ward_id: 52,
            name: 'MUHUDU',
            subcounty_id: 260,
            subcounty: 'HAMISI',
            county_id: 38,
            county: 'VIHIGA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f452a6',
            },
            ward_id: 59,
            name: 'SHAMAKHOKHO',
            subcounty_id: 260,
            subcounty: 'HAMISI',
            county_id: 38,
            county: 'VIHIGA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f452a7',
            },
            ward_id: 50,
            name: 'SHIRU',
            subcounty_id: 260,
            subcounty: 'HAMISI',
            county_id: 38,
            county: 'VIHIGA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f452a8',
            },
            ward_id: 53,
            name: 'TAMBUA',
            subcounty_id: 260,
            subcounty: 'HAMISI',
            county_id: 38,
            county: 'VIHIGA',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f452a9',
            },
            ward_id: 899,
            name: 'DELLA',
            subcounty_id: 38,
            subcounty: 'ELDAS',
            county_id: 8,
            county: 'WAJIR',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f452aa',
            },
            ward_id: 889,
            name: 'ELDAS',
            subcounty_id: 38,
            subcounty: 'ELDAS',
            county_id: 8,
            county: 'WAJIR',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f452ab',
            },
            ward_id: 286,
            name: 'ELNUR/TULA TULA',
            subcounty_id: 38,
            subcounty: 'ELDAS',
            county_id: 8,
            county: 'WAJIR',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f452ac',
            },
            ward_id: 959,
            name: 'LAKOLEY SOUTH/BASIR',
            subcounty_id: 38,
            subcounty: 'ELDAS',
            county_id: 8,
            county: 'WAJIR',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f452ad',
            },
            ward_id: 185,
            name: 'ELBEN',
            subcounty_id: 40,
            subcounty: 'TARBAJ',
            county_id: 8,
            county: 'WAJIR',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f452ae',
            },
            ward_id: 186,
            name: 'SARMAN',
            subcounty_id: 40,
            subcounty: 'TARBAJ',
            county_id: 8,
            county: 'WAJIR',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f452af',
            },
            ward_id: 187,
            name: 'TARBAJ',
            subcounty_id: 40,
            subcounty: 'TARBAJ',
            county_id: 8,
            county: 'WAJIR',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f452b0',
            },
            ward_id: 188,
            name: 'WARGADUD',
            subcounty_id: 40,
            subcounty: 'TARBAJ',
            county_id: 8,
            county: 'WAJIR',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f452b1',
            },
            ward_id: 955,
            name: 'BARWAQO',
            subcounty_id: 41,
            subcounty: 'WAJIR EAST',
            county_id: 8,
            county: 'WAJIR',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f452b2',
            },
            ward_id: 184,
            name: 'KHOROF/HARAR',
            subcounty_id: 41,
            subcounty: 'WAJIR EAST',
            county_id: 8,
            county: 'WAJIR',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f452b3',
            },
            ward_id: 954,
            name: 'TOWNSHIP',
            subcounty_id: 41,
            subcounty: 'WAJIR EAST',
            county_id: 8,
            county: 'WAJIR',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f452b4',
            },
            ward_id: 886,
            name: 'WAGBERI',
            subcounty_id: 41,
            subcounty: 'WAJIR EAST',
            county_id: 8,
            county: 'WAJIR',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f452b5',
            },
            ward_id: 179,
            name: 'BATALU',
            subcounty_id: 42,
            subcounty: 'WAJIR NORTH',
            county_id: 8,
            county: 'WAJIR',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f452b6',
            },
            ward_id: 264,
            name: 'BUTE',
            subcounty_id: 42,
            subcounty: 'WAJIR NORTH',
            county_id: 8,
            county: 'WAJIR',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f452b7',
            },
            ward_id: 457,
            name: 'DANABA',
            subcounty_id: 42,
            subcounty: 'WAJIR NORTH',
            county_id: 8,
            county: 'WAJIR',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f452b8',
            },
            ward_id: 181,
            name: 'GODOMA',
            subcounty_id: 42,
            subcounty: 'WAJIR NORTH',
            county_id: 8,
            county: 'WAJIR',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f452b9',
            },
            ward_id: 389,
            name: 'GURAR',
            subcounty_id: 42,
            subcounty: 'WAJIR NORTH',
            county_id: 8,
            county: 'WAJIR',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f452ba',
            },
            ward_id: 285,
            name: 'KORONDILE',
            subcounty_id: 42,
            subcounty: 'WAJIR NORTH',
            county_id: 8,
            county: 'WAJIR',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f452bb',
            },
            ward_id: 178,
            name: 'MALKAGUFU',
            subcounty_id: 42,
            subcounty: 'WAJIR NORTH',
            county_id: 8,
            county: 'WAJIR',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f452bc',
            },
            ward_id: 289,
            name: 'BENANE',
            subcounty_id: 43,
            subcounty: 'WAJIR SOUTH',
            county_id: 8,
            county: 'WAJIR',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f452bd',
            },
            ward_id: 290,
            name: 'BURDER',
            subcounty_id: 43,
            subcounty: 'WAJIR SOUTH',
            county_id: 8,
            county: 'WAJIR',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f452be',
            },
            ward_id: 900,
            name: 'DADAJA BULLA',
            subcounty_id: 43,
            subcounty: 'WAJIR SOUTH',
            county_id: 8,
            county: 'WAJIR',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f452bf',
            },
            ward_id: 915,
            name: 'DIIF',
            subcounty_id: 43,
            subcounty: 'WAJIR SOUTH',
            county_id: 8,
            county: 'WAJIR',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f452c0',
            },
            ward_id: 901,
            name: 'HABASSWEIN',
            subcounty_id: 43,
            subcounty: 'WAJIR SOUTH',
            county_id: 8,
            county: 'WAJIR',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f452c1',
            },
            ward_id: 515,
            name: 'IBRAHIM URE',
            subcounty_id: 43,
            subcounty: 'WAJIR SOUTH',
            county_id: 8,
            county: 'WAJIR',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f452c2',
            },
            ward_id: 902,
            name: 'LAGBOGHOI SOUTH',
            subcounty_id: 43,
            subcounty: 'WAJIR SOUTH',
            county_id: 8,
            county: 'WAJIR',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f452c3',
            },
            ward_id: 957,
            name: 'ADEMASAJIDE',
            subcounty_id: 44,
            subcounty: 'WAJIR WEST',
            county_id: 8,
            county: 'WAJIR',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f452c4',
            },
            ward_id: 956,
            name: 'ARBAJAHAN',
            subcounty_id: 44,
            subcounty: 'WAJIR WEST',
            county_id: 8,
            county: 'WAJIR',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f452c5',
            },
            ward_id: 958,
            name: 'GANYURE WAGALLA',
            subcounty_id: 44,
            subcounty: 'WAJIR WEST',
            county_id: 8,
            county: 'WAJIR',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f452c6',
            },
            ward_id: 190,
            name: 'HADADO ATHIBOHOL',
            subcounty_id: 44,
            subcounty: 'WAJIR WEST',
            county_id: 8,
            county: 'WAJIR',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f452c7',
            },
            ward_id: 998,
            name: 'BATEI',
            subcounty_id: 167,
            subcounty: 'KIPKOMO',
            county_id: 24,
            county: 'WEST POKOT',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f452c8',
            },
            ward_id: 997,
            name: 'CHEPARERIA',
            subcounty_id: 167,
            subcounty: 'KIPKOMO',
            county_id: 24,
            county: 'WEST POKOT',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f452c9',
            },
            ward_id: 458,
            name: 'LOMUT',
            subcounty_id: 168,
            subcounty: 'POKOT CENTRAL',
            county_id: 24,
            county: 'WEST POKOT',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f452ca',
            },
            ward_id: 456,
            name: 'MASOOL',
            subcounty_id: 168,
            subcounty: 'POKOT CENTRAL',
            county_id: 24,
            county: 'WEST POKOT',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f452cb',
            },
            ward_id: 455,
            name: 'SEKERR',
            subcounty_id: 168,
            subcounty: 'POKOT CENTRAL',
            county_id: 24,
            county: 'WEST POKOT',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f452cc',
            },
            ward_id: 459,
            name: 'WEI WEI',
            subcounty_id: 168,
            subcounty: 'POKOT CENTRAL',
            county_id: 24,
            county: 'WEST POKOT',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f452cd',
            },
            ward_id: 996,
            name: 'ALALE',
            subcounty_id: 169,
            subcounty: 'POKOT NORTH',
            county_id: 24,
            county: 'WEST POKOT',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f452ce',
            },
            ward_id: 257,
            name: 'KAPCHOK',
            subcounty_id: 169,
            subcounty: 'POKOT NORTH',
            county_id: 24,
            county: 'WEST POKOT',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f452cf',
            },
            ward_id: 256,
            name: 'KASEI',
            subcounty_id: 169,
            subcounty: 'POKOT NORTH',
            county_id: 24,
            county: 'WEST POKOT',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f452d0',
            },
            ward_id: 258,
            name: 'KIWAWA',
            subcounty_id: 169,
            subcounty: 'POKOT NORTH',
            county_id: 24,
            county: 'WEST POKOT',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f452d1',
            },
            ward_id: 255,
            name: 'KODICH',
            subcounty_id: 169,
            subcounty: 'POKOT NORTH',
            county_id: 24,
            county: 'WEST POKOT',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f452d2',
            },
            ward_id: 254,
            name: 'SUAM',
            subcounty_id: 169,
            subcounty: 'POKOT NORTH',
            county_id: 24,
            county: 'WEST POKOT',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f452d3',
            },
            ward_id: 999,
            name: 'LELAN',
            subcounty_id: 170,
            subcounty: 'POKOT SOUTH',
            county_id: 24,
            county: 'WEST POKOT',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f452d4',
            },
            ward_id: 1000,
            name: 'TAPACH',
            subcounty_id: 170,
            subcounty: 'POKOT SOUTH',
            county_id: 24,
            county: 'WEST POKOT',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f452d5',
            },
            ward_id: 453,
            name: 'ENDUGH',
            subcounty_id: 171,
            subcounty: 'WEST POKOT',
            county_id: 24,
            county: 'WEST POKOT',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f452d6',
            },
            ward_id: 450,
            name: 'KAPENGURIA',
            subcounty_id: 171,
            subcounty: 'WEST POKOT',
            county_id: 24,
            county: 'WEST POKOT',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f452d7',
            },
            ward_id: 451,
            name: 'MNAGEI',
            subcounty_id: 171,
            subcounty: 'WEST POKOT',
            county_id: 24,
            county: 'WEST POKOT',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f452d8',
            },
            ward_id: 253,
            name: 'RIWO',
            subcounty_id: 171,
            subcounty: 'WEST POKOT',
            county_id: 24,
            county: 'WEST POKOT',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f452d9',
            },
            ward_id: 452,
            name: 'SIYOI',
            subcounty_id: 171,
            subcounty: 'WEST POKOT',
            county_id: 24,
            county: 'WEST POKOT',
          },
          {
            _id: {
              $oid: '6734b1215b3e453357f452da',
            },
            ward_id: 454,
            name: 'SOOK',
            subcounty_id: 171,
            subcounty: 'WEST POKOT',
            county_id: 24,
            county: 'WEST POKOT',
          },
        ],
      },
      {
        type: 'multi_select',
        selected:[],
        required:true,
        label:
          "Select the land use categories using the codes below for each parcel",
        options: [
          {
            name: 'Area under crops production',
            value: 'Area under crops production',
            code: 'A',
            disabled: false,
            questions:[
              {
                option_code:'A',
                type: 'text',
                parcel_name: null,
                required: true,
                name: 'area_under_crops',
                label: 'Area under crops production (in acres)',
                keyboardType: 'decimal-pad',
                value:"",
              },
            ]
          },
          {
            name: 'Area under planted pasture and fodder',
            value: 'Area under planted pasture and fodder',
            code: 'B',
            disabled: false,
            questions:[
              {
                option_code:'B',
                value:"",
                type: 'text',
                parcel_name: null,
                required: true,
                name: 'area_pasture_fodder',
                label: 'Area under planted pasture and fodder  (in acres)',
                keyboardType: 'decimal-pad',
              },
            ]
          },
          {
            name: 'Area under tree farming',
            value: 'Area under tree farming',
            code: 'C',
            disabled: false,
            questions:[
              {
                option_code:'C',
                value:"",
                type: 'text',
                parcel_name: null,
                required: true,
                name: 'area_tree_farming',
                label: 'Area under tree farming  (in acres)',
                keyboardType: 'decimal-pad',
              },
            ]
          },
          {
            name: 'Area under Aquaculture',
            value: 'Area under Aquaculture',
            code: 'D',
            disabled: false,
            questions:[
              {
                option_code:'D',
                value:"",
                type: 'text',
                parcel_name: null,
                required: true,
                name: 'area_under_aquaculture',
                label: 'Area under Aquaculture  (in acres)',
                keyboardType: 'decimal-pad',
              },
            ]
          },
          {
            name: 'Area of land left fallow for the time being',
            value: 'Area of land left fallow for the time being',
            code: 'E',
            disabled: false,
            questions:[
              {
                option_code:'E',
                value:"",
                type: 'text',
                parcel_name: null,
                required: true,
                name: 'area_left_fallow',
                label: 'Area of land left fallow for the time being  (in acres)',
                keyboardType: 'decimal-pad',
              },
            ]
          },
          {
            name: 'Area left idle',
            value: 'Area left idle',
            code: 'F',
            disabled: false,
            questions:[
              { value:"",
                option_code:'F',
                type: 'text',
                parcel_name: null,
                required: true,
                name: 'area_left_idle',
                label: 'Area left idle  (in acres)',
                keyboardType: 'decimal-pad',
              },
            ]
          },
          {
            name: 'Area leased out',
            value: 'Area leased out',
            code: 'G',
            disabled: false,
            questions:[
              {
              option_code:'G',

                 value:"",
                type: 'text',
                parcel_name: null,
                required: true,
                name: 'area_leased_out',
                label: 'Area leased out  (in acres)',
                keyboardType: 'decimal-pad',
              },
            ]
          },
          {
            name: 'Area leased in',
            value: 'Area leased in',
            code: 'I',
            disabled: false,
            questions:[
              { 
              option_code:'I',
                
                value:"",
                type: 'text',
                parcel_name: null,
                required: true,
                name: 'area_leased_in',
                label: 'Area leased out  (in acres)',
                keyboardType: 'decimal-pad',
              },
            ]
          },
          // {
          //   name: 'Total Area of Holding for the farm (automate sum)',
          //   value: 'Total Area of Holding for the farm (automate sum)',
          //   code: 'H',
          //   disabled: false,
          // },
         
          // { name: "Total Area operated by HH", value: "Total Area operated by HH", code: "J",disabled:false  }
        ],
      },
      
     
      
     
     
     
      //   {
      //     type: 'text',
      //     parcel_name: null,
      //     required: true,
      //     name: 'area_leased_out',
      //     label: '7. Area leased out',
      //     keyboardType: 'numeric',
      //   },
      { value:"",
        type: 'text_calculated',
        parcel_name: null,
        // required: true,
        name: 'area_total',
        label: 'Area total',
        keyboardType: 'decimal-pad',
        disabled: true,
        calculated_fields: [
          'area_under_crops',
          'area_pasture_fodder',
          'area_tree_farming',
          'area_under_aquaculture',
          'area_left_fallow',
          'area_left_idle',
        ],
      },

      {
        type: 'gps',
        required:true,
        parcel_name: null,
        required: true,
        name: 'gps',
        label: 'GPS',
        keyboardType: 'numeric',
        value: null,
      },
      {
        type: 'select',
        name: 'ownership_status',
        label: 'What is the ownership status of each parcel ?',
        required:true,
        value:null,
        options: [
          {
            name: 'Owned by self',
            value: 'Owned by self',
          },
          {
            name: 'Owned by Family',
            value: 'Owned by Family',
          },
          {
            name: 'Owned by cooperative',
            value: 'Owned by cooperative',
          },
          {
            name: 'Owned by Government',
            value: 'Owned by Government',
          },
          {
            name: 'Leased from actual owner',
            value: 'Leased from actual owner',
          },
          {
            name: 'Does not Know',
            value: 'Does not Know',
          },
          {
            name: 'Other, specify',
            value: 'Other, specify',
          },
        ],
      },
      {
        type: 'select',
        required:true,
        label: 'What type of document is there for this parcel',
        value: null,
        // selected:[],
        name: 'document_type_for_parcel',
        required: true,
        options: [
          {name: 'TITLE DEED', value: 'TITLE DEED', code: 1, questions: []},
          {
            name: 'CERTIFICATE OF LEASE',
            value: 'CERTIFICATE OF LEASE',
            code: 2,
            questions: [],
          },
          {
            name: 'SHORT TERM LEASE',
            value: 'SHORT TERM LEASE',
            code: 3,
            questions: [],
          },
          {
            name: 'SECTIONAL TITLE',
            value: 'SECTIONAL TITLE',
            code: 4,
            questions: [],
          },
          {
            name: 'TRANSFER DEED',
            value: 'TRANSFER DEED',
            code: 5,
            questions: [],
          },
          {
            name: 'POWER OF ATTORNEY',
            value: 'POWER OF ATTORNEY',
            code: 6,
            questions: [],
          },
          {name: 'TRUST DEED', value: 'TRUST DEED', code: 7, questions: []},
          {
            name: 'SETTLEMENT SCHEME',
            value: 'SETTLEMENT SCHEME',
            code: 8,
            questions: [],
          },
          {
            name: 'CONFIRMATION OF GRANT',
            value: 'CONFIRMATION OF GRANT',
            code: 9,
            questions: [],
          },
          {
            name: 'SHARE CERTIFICATES',
            value: 'SHARE CERTIFICATES',
            code: 10,
            questions: [],
          },
          {
            name: 'ALLOTMENT LETTERS',
            value: 'ALLOTMENT LETTERS',
            code: 11,
            questions: [],
          },
          {
            name: 'SALE AGREEMENT',
            value: 'SALE AGREEMENT',
            code: 12,
            questions: [],
          },
          {
            name: 'RENTAL AGREEMENT',
            value: 'RENTAL AGREEMENT',
            code: 13,
            questions: [],
          },
          {name: 'NONE', value: 'NONE', code: 14, questions: []},
          {
            name: 'OTHER (SPECIFY)',
            value: 'OTHER (SPECIFY)',
            code: 96,
            questions: [
              {
                label: 'What is the other type of document for this parcel',
                name: 'other_document_type_for_parcel',
                value: '',
                type: 'text',
                required: true,
                questions: [],
              },
            ],
          },
          {name: "DON'T KNOW", value: "DON'T KNOW", code: 98, questions: []},
        ],
        related_questions: [],
      },
      // {
      //   type: 'text',
      //   parcel_name: null,
      //   required: true,
      //   name: 'lease_years',
      //   label:
      //     'What is the lease term in years for each of the  leased parcel ?',
      //   keyboardType: 'numeric',
      //   skip_logic: {
      //     name: 'ownership_status',
      //     value: ['Leased from actual owner'],
      //   },
      // },
      // {
      //   type: 'text',
      //   parcel_name: null,
      //   required: true,
      //   name: 'lease_years',
      //   label:
      //     'What is the lease term in years for each of the  leased parcel ?',
      //   keyboardType: 'numeric',
      //   skip_logic: {
      //     name: 'ownership_status',
      //     value: ['Owned by self','Owned by Family','Leased from actual owner'], //either of the options
      //   },
      // },

      // {
      //   type:"select",
      //   required: true,
      //   name: 'perenial_crop',
      //   value:null,
      //   label:
      //     'What is the main  Perennial/Permanent enterprise and  number of trees or plants in each farm in that County?	',
      //   options:[
      //       {
      //         "name": "Aloe",
      //         "value": "Aloe"
      //       },
      //       {
      //         "name": "Alstromeria",
      //         "value": "Alstromeria"
      //       },
      //       {
      //         "name": "Apples",
      //         "value": "Apples"
      //       },
      //       {
      //         "name": "Apricots",
      //         "value": "Apricots"
      //       },
      //       {
      //         "name": "Arrow root",
      //         "value": "Arrow root"
      //       },
      //       {
      //         "name": "Avocados",
      //         "value": "Avocados"
      //       },
      //       {
      //         "name": "Bamboo",
      //         "value": "Bamboo"
      //       },
      //       {
      //         "name": "Bananas",
      //         "value": "Bananas"
      //       },
      //       {
      //         "name": "Bixa",
      //         "value": "Bixa"
      //       },
      //       {
      //         "name": "Bracharia",
      //         "value": "Bracharia"
      //       },
      //       {
      //         "name": "Calliandra",
      //         "value": "Calliandra"
      //       },
      //       {
      //         "name": "Cashew nuts",
      //         "value": "Cashew nuts"
      //       },
      //       {
      //         "name": "Cassava",
      //         "value": "Cassava"
      //       },
      //       {
      //         "name": "Castor",
      //         "value": "Castor"
      //       },
      //       {
      //         "name": "Cloves",
      //         "value": "Cloves"
      //       },
      //       {
      //         "name": "Cocoa",
      //         "value": "Cocoa"
      //       },
      //       {
      //         "name": "Coconuts",
      //         "value": "Coconuts"
      //       },
      //       {
      //         "name": "Coffee",
      //         "value": "Coffee"
      //       },
      //       {
      //         "name": "Custard Apple",
      //         "value": "Custard Apple"
      //       },
      //       {
      //         "name": "Dates",
      //         "value": "Dates"
      //       },
      //       {
      //         "name": "Dragon fruit",
      //         "value": "Dragon fruit"
      //       },
      //       {
      //         "name": "Grapefruits",
      //         "value": "Grapefruits"
      //       },
      //       {
      //         "name": "Guatemala",
      //         "value": "Guatemala"
      //       },
      //       {
      //         "name": "Guavas",
      //         "value": "Guavas"
      //       },
      //       {
      //         "name": "Jack fruit",
      //         "value": "Jack fruit"
      //       },
      //       {
      //         "name": "Jatropha",
      //         "value": "Jatropha"
      //       },
      //       {
      //         "name": "Jojoba",
      //         "value": "Jojoba"
      //       },
      //       {
      //         "name": "Lemons",
      //         "value": "Lemons"
      //       },
      //       {
      //         "name": "Leucaena",
      //         "value": "Leucaena"
      //       },
      //       {
      //         "name": "Lime",
      //         "value": "Lime"
      //       },
      //       {
      //         "name": "Macadamia nuts",
      //         "value": "Macadamia nuts"
      //       },
      //       {
      //         "name": "Miraa",
      //         "value": "Miraa"
      //       },
      //       {
      //         "name": "Moringa",
      //         "value": "Moringa"
      //       },
      //       {
      //         "name": "Napier",
      //         "value": "Napier"
      //       },
      //       {
      //         "name": "Oil Palm",
      //         "value": "Oil Palm"
      //       },
      //       {
      //         "name": "Oranges",
      //         "value": "Oranges"
      //       },
      //       {
      //         "name": "Papyrus",
      //         "value": "Papyrus"
      //       },
      //       {
      //         "name": "Passion fruits",
      //         "value": "Passion fruits"
      //       },
      //       {
      //         "name": "Pawpaws",
      //         "value": "Pawpaws"
      //       },
      //       {
      //         "name": "Peaches",
      //         "value": "Peaches"
      //       },
      //       {
      //         "name": "Pears",
      //         "value": "Pears"
      //       },
      //       {
      //         "name": "Pennisetum",
      //         "value": "Pennisetum"
      //       },
      //       {
      //         "name": "Pineapples",
      //         "value": "Pineapples"
      //       },
      //       {
      //         "name": "Plantains",
      //         "value": "Plantains"
      //       },
      //       {
      //         "name": "Plums",
      //         "value": "Plums"
      //       },
      //       {
      //         "name": "Pyrethrum",
      //         "value": "Pyrethrum"
      //       },
      //       {
      //         "name": "Rhodes grass",
      //         "value": "Rhodes grass"
      //       },
      //       {
      //         "name": "Roses",
      //         "value": "Roses"
      //       },
      //       {
      //         "name": "Sisal",
      //         "value": "Sisal"
      //       },
      //       {
      //         "name": "Sugar Cane",
      //         "value": "Sugar Cane"
      //       },
      //       {
      //         "name": "Tangerines",
      //         "value": "Tangerines"
      //       },
      //       {
      //         "name": "Tea",
      //         "value": "Tea"
      //       },
      //       {
      //         "name": "White Sapote",
      //         "value": "White Sapote"
      //       },
      //       {
      //         "name": "Yams",
      //         "value": "Yams"
      //       },
      //       {
      //         "name": "Apiary area",
      //         "value": "Apiary area"
      //       },
      //       {
      //         "name": "Natural Pasture",
      //         "value": "Natural Pasture"
      //       },
      //       {
      //         "name": "Area under Aquacluture",
      //         "value": "Area under Aquacluture"
      //       },
      //       {
      //         "name": "Area under  established pastures",
      //         "value": "Area under  established pastures"
      //       },
      //       {
      //         "name": "Area under establised fodder and forages",
      //         "value": "Area under establised fodder and forages"
      //       }
      //     ]
      // }
      // {
      //   type: 'text',
      //   parcel_name: null,
      //   required: true,
      //   name: 'perenial_crop_acreage',
      //   keyboardType:"numeric",
      //   replace_bracket_value_in: 'perenial_crop',
      //   label:
      //     'Acreage of [replace_value] ?',
      //   keyboardType: 'numeric',

      // },
      // {
      //   type:"select",
      //   required: true,
      //   name: 'annual_crop',
      //   value:null,
      //   label:
      //     'What is the main Annual or temporary enterprise and operated acreage in each farm in that County?		',
      //   options:[
      //       {
      //         "name": "Amaranths",
      //         "value": "Amaranths"
      //       },
      //       {
      //         "name": "Anthurium",
      //         "value": "Anthurium"
      //       },
      //       {
      //         "name": "Arabicum",
      //         "value": "Arabicum"
      //       },
      //       {
      //         "name": "Artemisia",
      //         "value": "Artemisia"
      //       },
      //       {
      //         "name": "Artichoke",
      //         "value": "Artichoke"
      //       },
      //       {
      //         "name": "Asparagus",
      //         "value": "Asparagus"
      //       },
      //       {
      //         "name": "Baby Corn",
      //         "value": "Baby Corn"
      //       },
      //       {
      //         "name": "Bambara",
      //         "value": "Bambara"
      //       },
      //       {
      //         "name": "Barley",
      //         "value": "Barley"
      //       },
      //       {
      //         "name": "Basil",
      //         "value": "Basil"
      //       },
      //       {
      //         "name": "Beans- Common",
      //         "value": "Beans- Common"
      //       },
      //       {
      //         "name": "Beans- Lima",
      //         "value": "Beans- Lima"
      //       },
      //       {
      //         "name": "Beetroot",
      //         "value": "Beetroot"
      //       },
      //       {
      //         "name": "Begonia",
      //         "value": "Begonia"
      //       },
      //       {
      //         "name": "Black Nightshade",
      //         "value": "Black Nightshade"
      //       },
      //       {
      //         "name": "Broad Beans",
      //         "value": "Broad Beans"
      //       },
      //       {
      //         "name": "Broccoli",
      //         "value": "Broccoli"
      //       },
      //       {
      //         "name": "Bulb Onion",
      //         "value": "Bulb Onion"
      //       },
      //       {
      //         "name": "Butter Nut",
      //         "value": "Butter Nut"
      //       },
      //       {
      //         "name": "Cabbages",
      //         "value": "Cabbages"
      //       },
      //       {
      //         "name": "Canola",
      //         "value": "Canola"
      //       },
      //       {
      //         "name": "Capsicum",
      //         "value": "Capsicum"
      //       },
      //       {
      //         "name": "Carnations",
      //         "value": "Carnations"
      //       },
      //       {
      //         "name": "Carrots",
      //         "value": "Carrots"
      //       },
      //       {
      //         "name": "Carthamus",
      //         "value": "Carthamus"
      //       },
      //       {
      //         "name": "Cauliflower",
      //         "value": "Cauliflower"
      //       },
      //       {
      //         "name": "Celery",
      //         "value": "Celery"
      //       },
      //       {
      //         "name": "Chickpeas",
      //         "value": "Chickpeas"
      //       },
      //       {
      //         "name": "Chilies",
      //         "value": "Chilies"
      //       },
      //       {
      //         "name": "Chives",
      //         "value": "Chives"
      //       },
      //       {
      //         "name": "Cinnamon",
      //         "value": "Cinnamon"
      //       },
      //       {
      //         "name": "Clover",
      //         "value": "Clover"
      //       },
      //       {
      //         "name": "Corriander",
      //         "value": "Corriander"
      //       },
      //       {
      //         "name": "Cotton",
      //         "value": "Cotton"
      //       },
      //       {
      //         "name": "Courgettes",
      //         "value": "Courgettes"
      //       },
      //       {
      //         "name": "Cowpeas",
      //         "value": "Cowpeas"
      //       },
      //       {
      //         "name": "Cucumbers",
      //         "value": "Cucumbers"
      //       },
      //       {
      //         "name": "Desmodium",
      //         "value": "Desmodium"
      //       },
      //       {
      //         "name": "Dolichos",
      //         "value": "Dolichos"
      //       },
      //       {
      //         "name": "Dudhi",
      //         "value": "Dudhi"
      //       },
      //       {
      //         "name": "Easter Lilly",
      //         "value": "Easter Lilly"
      //       },
      //       {
      //         "name": "Eggplant",
      //         "value": "Eggplant"
      //       },
      //       {
      //         "name": "Erygium",
      //         "value": "Erygium"
      //       },
      //       {
      //         "name": "French Beans",
      //         "value": "French Beans"
      //       },
      //       {
      //         "name": "Garlic",
      //         "value": "Garlic"
      //       },
      //       {
      //         "name": "Ginger",
      //         "value": "Ginger"
      //       },
      //       {
      //         "name": "Gladiolus",
      //         "value": "Gladiolus"
      //       },
      //       {
      //         "name": "Gourd",
      //         "value": "Gourd"
      //       },
      //       {
      //         "name": "Grain Amaranthus",
      //         "value": "Grain Amaranthus"
      //       },
      //       {
      //         "name": "Green Grams",
      //         "value": "Green Grams"
      //       },
      //       {
      //         "name": "Groundnuts",
      //         "value": "Groundnuts"
      //       },
      //       {
      //         "name": "Gypsophilla",
      //         "value": "Gypsophilla"
      //       },
      //       {
      //         "name": "Hops",
      //         "value": "Hops"
      //       },
      //       {
      //         "name": "Jute plant",
      //         "value": "Jute plant"
      //       },
      //       {
      //         "name": "Kales",
      //         "value": "Kales"
      //       },
      //       {
      //         "name": "Karella",
      //         "value": "Karella"
      //       },
      //       {
      //         "name": "Kenaf",
      //         "value": "Kenaf"
      //       },
      //       {
      //         "name": "Kikuyu grass",
      //         "value": "Kikuyu grass"
      //       },
      //       {
      //         "name": "Lavender",
      //         "value": "Lavender"
      //       },
      //       {
      //         "name": "Leaf Amaranth",
      //         "value": "Leaf Amaranth"
      //       },
      //       {
      //         "name": "Leeks",
      //         "value": "Leeks"
      //       },
      //       {
      //         "name": "Lemon Grass",
      //         "value": "Lemon Grass"
      //       },
      //       {
      //         "name": "Lentils",
      //         "value": "Lentils"
      //       },
      //       {
      //         "name": "Lettuce",
      //         "value": "Lettuce"
      //       },
      //       {
      //         "name": "Linseed",
      //         "value": "Linseed"
      //       },
      //       {
      //         "name": "Love grass",
      //         "value": "Love grass"
      //       },
      //       {
      //         "name": "Lucerne",
      //         "value": "Lucerne"
      //       },
      //       {
      //         "name": "Lupins",
      //         "value": "Lupins"
      //       },
      //       {
      //         "name": "Maize",
      //         "value": "Maize"
      //       },
      //       {
      //         "name": "Millet",
      //         "value": "Millet"
      //       },
      //       {
      //         "name": "Mint",
      //         "value": "Mint"
      //       },
      //       {
      //         "name": "Mobydick",
      //         "value": "Mobydick"
      //       },
      //       {
      //         "name": "Moringa",
      //         "value": "Moringa"
      //       },
      //       {
      //         "name": "Mushroom",
      //         "value": "Mushroom"
      //       },
      //       {
      //         "name": "Oats",
      //         "value": "Oats"
      //       },
      //       {
      //         "name": "Oil Palm",
      //         "value": "Oil Palm"
      //       },
      //       {
      //         "name": "Okra",
      //         "value": "Okra"
      //       },
      //       {
      //         "name": "Olives",
      //         "value": "Olives"
      //       },
      //       {
      //         "name": "Onions",
      //         "value": "Onions"
      //       },
      //       {
      //         "name": "Orchids",
      //         "value": "Orchids"
      //       },
      //       {
      //         "name": "Parsley",
      //         "value": "Parsley"
      //       },
      //       {
      //         "name": "Peas",
      //         "value": "Peas"
      //       },
      //       {
      //         "name": "Pennisetum",
      //         "value": "Pennisetum"
      //       },
      //       {
      //         "name": "Peppers",
      //         "value": "Peppers"
      //       },
      //       {
      //         "name": "Pigeon Peas",
      //         "value": "Pigeon Peas"
      //       },
      //       {
      //         "name": "Potatoes",
      //         "value": "Potatoes"
      //       },
      //       {
      //         "name": "Pumpkins",
      //         "value": "Pumpkins"
      //       },
      //       {
      //         "name": "Pyrethrum",
      //         "value": "Pyrethrum"
      //       },
      //       {
      //         "name": "Radish",
      //         "value": "Radish"
      //       },
      //       {
      //         "name": "Rapeseed",
      //         "value": "Rapeseed"
      //       },
      //       {
      //         "name": "Rhodes grass",
      //         "value": "Rhodes grass"
      //       },
      //       {
      //         "name": "Rice",
      //         "value": "Rice"
      //       },
      //       {
      //         "name": "Rosemary",
      //         "value": "Rosemary"
      //       },
      //       {
      //         "name": "Roses",
      //         "value": "Roses"
      //       },
      //       {
      //         "name": "Rye",
      //         "value": "Rye"
      //       },
      //       {
      //         "name": "Scabiosa",
      //         "value": "Scabiosa"
      //       },
      //       {
      //         "name": "Sesbania",
      //         "value": "Sesbania"
      //       },
      //       {
      //         "name": "Setaria",
      //         "value": "Setaria"
      //       },
      //       {
      //         "name": "Simsim",
      //         "value": "Simsim"
      //       },
      //       {
      //         "name": "Slender Leaf",
      //         "value": "Slender Leaf"
      //       },
      //       {
      //         "name": "Sorghum",
      //         "value": "Sorghum"
      //       },
      //       {
      //         "name": "Soybeans",
      //         "value": "Soybeans"
      //       },
      //       {
      //         "name": "Spider plant",
      //         "value": "Spider plant"
      //       },
      //       {
      //         "name": "Spinach",
      //         "value": "Spinach"
      //       },
      //       {
      //         "name": "Spring Onion",
      //         "value": "Spring Onion"
      //       },
      //       {
      //         "name": "Star grass",
      //         "value": "Star grass"
      //       },
      //       {
      //         "name": "Stevia",
      //         "value": "Stevia"
      //       },
      //       {
      //         "name": "Stinging Nettle",
      //         "value": "Stinging Nettle"
      //       },
      //       {
      //         "name": "Strawberries",
      //         "value": "Strawberries"
      //       },
      //       {
      //         "name": "Sugar Beet",
      //         "value": "Sugar Beet"
      //       },
      //       {
      //         "name": "Sunflower",
      //         "value": "Sunflower"
      //       },
      //       {
      //         "name": "Sweet Potatoes",
      //         "value": "Sweet Potatoes"
      //       },
      //       {
      //         "name": "Sweet Sorghum",
      //         "value": "Sweet Sorghum"
      //       },
      //       {
      //         "name": "Themeda Grass",
      //         "value": "Themeda Grass"
      //       },
      //       {
      //         "name": "Tindori",
      //         "value": "Tindori"
      //       },
      //       {
      //         "name": "Tobacco",
      //         "value": "Tobacco"
      //       },
      //       {
      //         "name": "Tomatoes",
      //         "value": "Tomatoes"
      //       },
      //       {
      //         "name": "Tumeric",
      //         "value": "Tumeric"
      //       },
      //       {
      //         "name": "Tunguja",
      //         "value": "Tunguja"
      //       },
      //       {
      //         "name": "Turia",
      //         "value": "Turia"
      //       },
      //       {
      //         "name": "Turnip",
      //         "value": "Turnip"
      //       },
      //       {
      //         "name": "Valore",
      //         "value": "Valore"
      //       },
      //       {
      //         "name": "Vanilla",
      //         "value": "Vanilla"
      //       },
      //       {
      //         "name": "Veronica",
      //         "value": "Veronica"
      //       },
      //       {
      //         "name": "Vetches",
      //         "value": "Vetches"
      //       },
      //       {
      //         "name": "Water melon",
      //         "value": "Water melon"
      //       },
      //       {
      //         "name": "Wheat",
      //         "value": "Wheat"
      //       }
      //     ]
      // },
      // {
      //   type: 'text',
      //   parcel_name: null,
      //   required: true,
      //   name: 'annual_crop_acreage',
      //   keyboardType:"numeric",
      //   replace_bracket_value_in: 'annual_crop',
      //   label:
      //     'Acreage of [replace_value] ?',
      //   keyboardType: 'numeric',

      // },
      ,
    ],
    crops: [],
    coffee: [],
  },
];

export {SECTION_C_FORMS};
