export function filtering(list, propertyType, listingType, minPrice, maxPrice, district)  {

    if(propertyType === 'all') {
        const propertyTypeFilter = list;
        return propertyTypeFilter;
    } else if(propertyType !== 'all') {
        const propertyTypeFilter = list.filter(item => item.propertyType === propertyType);
        return propertyTypeFilter;
    }

    if(listingType === 'all') {
        const listingTypeFilter = list;
        return listingTypeFilter;
    } else if(listingType !== 'all') {
        const listingTypeFilter = list.filter(item => item.listingType === listingType);
        return listingTypeFilter;
    }

    if(district === 'all') {
        const districtFilter = list;
        return districtFilter;
    } else if(district !== 'all') {
        const districtFilter = list.filter(item => item.district === district);
        return districtFilter;
    }
    
    const filteredList = list.filter(item =>
        propertyTypeFilter.includes(item) 
        && districtFilter.includes(item)
        && listingTypeFilter.includes(item)
        && item.price >= minPrice && item.price <= maxPrice);


    console.log('propertyType:', propertyType);
    console.log('listingType:', listingType);
    console.log('min price:', minPrice, ', max price:', maxPrice);
    
    return filteredList;
}

const Filter = () => {

    return(
      <div>
        <div>
            {/* fgg */}
        </div>
        <div>
            <div>
                <p> property type:
                    <select className="select-form" value={propertyTypeFilter} onChange={(e) => setPropertyTypeFilter(e.target.value)}>
                        <option value='all'>all</option>
                        <option value='apartment'>apartment</option>
                        <option value='office'>office</option>
                        <option value='comercial'>comercial</option>
                        <option value='demolition'>demolition</option>
                    </select>
                </p>
            </div>
            <div>
                <p> Client type:
                    <select className="select-form" value={clientTypeFilter} onChange={(e) => setClientTypeFilter(e.target.value)}>
                        <option value='seller'>seller</option>
                        <option value='all'>all</option>
                        <option value='buyer'>buyer</option>
                        <option value='tenant'>tenant</option>
                        <option value='landlord'>landlord</option>
                    </select>
                </p>
            </div>
            <div>
                <p>min: <input value={minPrice} type="number" onChange={(e) => setMinPrice(e.target.value)} />billion</p>
                <p>max: <input value={maxPrice} type="number" onChange={(e) => setMaxPrice(e.target.value)}/>billion</p>
            </div>
        </div>
        </div>
    )
}
