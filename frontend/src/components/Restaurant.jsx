function Restaurant ({restaurant}){
    return (
        <div>
            <h1>{restaurant.companyName}</h1>
            <p>{restaurant.description}</p>
            <p>{restaurant.address}</p>
        </div>
    )
}

export default Restaurant;