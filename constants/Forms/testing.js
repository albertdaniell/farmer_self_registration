let data = [
    {
        section_name:"Parcel info",
        parcels:[
            {
                content:[
                    {
                        name:"name of the parcel"
                    }
                ],
                crops:[]
            }
        ]

    }
]


let addParcel = ()=>{
     let newdata = data[0]["parcels"].map((section,dataIndex)=>{
        
        crops:[...section.crops, {name:"Daniel"}]
    })

    console.log(newdata)

}

addParcel()