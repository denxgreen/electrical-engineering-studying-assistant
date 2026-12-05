import TopicsMenu from "./TopicsMenu"

export default function CourseItem({title} : {title:string}) {
    const topics = [
	{id: 1, title: "Basics"},
	{id: 2, title: "Circuits"}
    ];
    
    return (
	<li className="course-item">
	    <div className="course">
		<p className="course-name">{title}</p>
	    </div>
	    <div className="topics-menu">
		<TopicsMenu topics={topics} />	
	    </div>
	</li>
    );
}
