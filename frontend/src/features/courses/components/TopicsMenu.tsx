import type { Topic } from "../types";
import TopicItem from "./TopicItem"

export default function TopicsMenu({topics} : {topics:Array<Topic>}) {
    
    return (
	<ul className="topics-menu">
	    {topics.map((topic) => ( 
		<TopicItem title={topic.title} key={topic.id} />
	    ))}
	</ul>	
    );
}
