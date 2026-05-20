import "./post.scss"


export const Post = (props) => {
    return (
        <div className="single_post">
            <h2>{props.title}</h2>
            <p>{props.desc}</p>
            <img className="image" src={props.image} alt="my image" />
            <video className="video" src={props.video} controls></video>
        </div>
    )
}