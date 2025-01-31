export default function Title_block({title, type, discription}) {
    return (
        <section>
            <div className="title flex">
                <div className="title_text flex">
                    <h2  className="h2">
                       {title}
                    </h2>
                    {discription}
                </div>

                <p className="t20">{type}</p>
            </div>
        </section>
    );
}
