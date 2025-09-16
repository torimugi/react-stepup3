const UserIconWithName = (props: { image: string; name: string }) => {

    const { image, name } = props;
    
    return (
        <div>
            <div className="flex justify-center p-2">
            <img className="w-32 h-32 rounded-full object-cover" src={image}  />
            </div>
            <div className="flex justify-center text-2xl font-bold text-green-800">
            <p>{name}</p>
            </div>
        </div>
    )
};

export default UserIconWithName;