import Button from "../shared/components/Button";
import Input from "../shared/components/Input";
import Logo from "../shared/components/Logo";

export default function LoginPage() {
    return (
	<div className="login">	
	    <h1>Login</h1>
	    <header className="header">
		<Logo />  
	    </header>
	    <main className="main">
		<div className="container">
		    <form className="login-form">
			<Input className="login-input" type="email" placeholder="Email" required={true} />
			<Input className="login-input" type="password" placeholder="Password" required={true} />
			<Button className="login-submit" type='submit'>Log in</Button>
		    </form>
		</div>
	    </main>
	</div>
    );
}
