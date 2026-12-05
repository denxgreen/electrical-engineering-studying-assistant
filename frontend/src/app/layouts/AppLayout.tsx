import { Outlet } from "react-router"
import Sidebar from "./Sidebar";

export default function AppLayout() {
    
    return (
	<div className="app">
	    <Sidebar />

	    <main>
		<Outlet />	    	
	    </main>
	</div>
    );
}
