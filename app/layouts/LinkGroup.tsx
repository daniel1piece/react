const LinkGroup = ({linkList, text}:any) => {
    return (
        <div className="link-group">
            <h2 className="group-title">{text}</h2>
            <ul className="group-link-list">
                {linkList.map((Link: any) => 
                    <li className="group-link-element">
                        {Link}
                    </li>
                )}
            </ul>
        </div>
    );
};

export default LinkGroup;