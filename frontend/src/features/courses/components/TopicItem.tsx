
export default function TopicItem({title} : {title:string}) {
    
    return (
	<li className="topic-item">   
	    <p className="topic">{title}</p>
	</li>
    );
}
