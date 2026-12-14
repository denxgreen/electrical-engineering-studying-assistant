import CoursesMenu from "../../features/courses/components/CoursesMenu";

export default function Sidebar() {
    const courses = [
	{id: 1, title: "Electrical Engineering", description: "", topics: [], teacher_id: ""},
	{id: 2, title: "Machine Learning", description: "", topics: [], teacher_id: ""}
    ];
    
    return (
	<aside className="sidebar">
	    <CoursesMenu courses={courses} />	
	</aside>
    );
}
