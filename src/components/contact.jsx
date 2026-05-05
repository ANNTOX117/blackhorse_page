import { useEffect, useRef, useState } from "react";
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.REACT_APP_SUPABASE_URL;
const supabaseAnonKey = process.env.REACT_APP_SUPABASE_ANON_KEY;
const turnstileSiteKey = process.env.REACT_APP_TURNSTILE_SITE_KEY;
let supabase = null;
if (supabaseUrl && supabaseAnonKey) {
	supabase = createClient(supabaseUrl, supabaseAnonKey);
}

const initialState = {
	name: "",
	email: "",
	message: "",
};

const currentYear = new Date().getFullYear();
export const Contact = (props) => {
	const [{ name, email, message }, setState] = useState(initialState);
	const [captchaToken, setCaptchaToken] = useState("");
	const [submitStatus, setSubmitStatus] = useState("idle");
	const [submitMessage, setSubmitMessage] = useState("");
	const turnstileRef = useRef(null);
	const turnstileWidgetId = useRef(null);

	useEffect(() => {
		if (!turnstileSiteKey || !turnstileRef.current) {
			return;
		}

		const renderTurnstile = () => {
			if (!window.turnstile || turnstileWidgetId.current) {
				return;
			}

			turnstileWidgetId.current = window.turnstile.render(
				turnstileRef.current,
				{
					sitekey: turnstileSiteKey,
					callback: (token) => setCaptchaToken(token),
					"expired-callback": () => setCaptchaToken(""),
					"error-callback": () => setCaptchaToken(""),
				}
			);
		};

		if (document.querySelector('script[data-turnstile-script="true"]')) {
			renderTurnstile();
			return;
		}

		const script = document.createElement("script");
		script.src =
			"https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
		script.async = true;
		script.defer = true;
		script.dataset.turnstileScript = "true";
		script.onload = renderTurnstile;
		document.body.appendChild(script);
	}, []);

	const handleChange = (e) => {
		const { name, value } = e.target;
		setState((prevState) => ({ ...prevState, [name]: value }));
	};
	const clearState = () => setState({ ...initialState });

	const handleSubmit = async (e) => {
		e.preventDefault();
		// Guard: only submit when all required fields are filled.
		if (!name || !email || !message) {
			setSubmitStatus("error");
			setSubmitMessage("Completa todos los campos antes de enviar.");
			return;
		}
		// Guard: require captcha token before submit.
		if (!captchaToken) {
			setSubmitStatus("error");
			setSubmitMessage("Completa el captcha antes de enviar.");
			return;
		}
		if (!supabaseUrl || !supabaseAnonKey) {
<<<<<<< HEAD
			console.error("Missing Supabase env vars.");
			setSubmitStatus("error");
			setSubmitMessage("Faltan variables de entorno de Supabase.");
=======
			console.error("Missing Supabase env vars. El mensaje no se guardará en Supabase.");
			clearState();
			setCaptchaToken("");
			if (window.turnstile && turnstileWidgetId.current !== null) {
				window.turnstile.reset(turnstileWidgetId.current);
			}
>>>>>>> 0a5735f0786a0fb741741e86f396875d1a6bcb85
			return;
		}

		const { error } = await supabase.from("contact_messages").insert([
			{
				name,
				email,
				message,
			},
		]);

		if (error) {
			console.error(error.message);
			setSubmitStatus("error");
			setSubmitMessage("No se pudo enviar el mensaje. Intenta de nuevo.");
			return;
		}

		clearState();
		setSubmitStatus("success");
		setSubmitMessage("Mensaje enviado con éxito.");
		setCaptchaToken("");
		if (window.turnstile && turnstileWidgetId.current !== null) {
			window.turnstile.reset(turnstileWidgetId.current);
		}
	};
	return (
		<div>
			<div id="contact">
				<div className="container">
					<div className="col-md-8">
						<div className="row">
							<div className="section-title">
								<h2>Contactanos</h2>
								<p>
									Para que podamos contactar con usted lo
									antes posible, por favor, complete el
									formulario y nos pondremos en contacto con
									usted.
								</p>
							</div>
							<form
								name="sentMessage"
								validate
								onSubmit={handleSubmit}
							>
								<div className="row">
									<div className="col-md-6">
										<div className="form-group">
											<input
												type="text"
												id="name"
												name="name"
												className="form-control"
												placeholder="Nombre"
												required
												onChange={handleChange}
											/>
											<p className="help-block text-danger"></p>
										</div>
									</div>
									<div className="col-md-6">
										<div className="form-group">
											<input
												type="email"
												id="email"
												name="email"
												className="form-control"
												placeholder="Email"
												required
												onChange={handleChange}
											/>
											<p className="help-block text-danger"></p>
										</div>
									</div>
								</div>
								<div className="form-group">
									<textarea
										name="message"
										id="message"
										className="form-control"
										rows="4"
										placeholder="Mensaje"
										required
										onChange={handleChange}
									></textarea>
									<p className="help-block text-danger"></p>
								</div>
								{turnstileSiteKey ? (
									<div
										ref={turnstileRef}
										className="cf-turnstile"
									/>
								) : null}
								{submitStatus !== "idle" ? (
									<div
										className={`alert ${
											submitStatus === "success"
												? "alert-success"
												: "alert-danger"
										}`}
										role="alert"
									>
										{submitMessage}
									</div>
								) : null}
								<div id="success"></div>
								<button
									type="submit"
									className="btn btn-custom btn-lg"
								>
									Enviar Mensaje
								</button>
							</form>
						</div>
					</div>
					<div className="col-md-3 col-md-offset-1 contact-info">
						<div className="contact-item">
							<h3>Dirección de contacto</h3>
							<p>
								<span>
									<i className="fa fa-map-marker"></i>{" "}
									Dirección
								</span>
								{props.data ? props.data.address : "loading"}
							</p>
						</div>
						<div className="contact-item">
							<p>
								<span>
									<i className="fa fa-phone"></i> Telefono
								</span>
								{props.data ? props.data.phone : "loading"}
							</p>
						</div>
						<div className="contact-item">
							<p>
								<span>
									<i className="fa fa-envelope-o"></i> Email
								</span>{" "}
								{props.data ? props.data.email : "loading"}
							</p>
						</div>
					</div>
					<div className="col-md-12">
						<div className="row">
							{/* Social links disabled for now */}
							{/*
							<div className="social">
								<ul>
									<li>
										<a
											href={
												props.data
													? props.data.facebook
													: "/"
											}
										>
											<i className="fa fa-facebook"></i>
										</a>
									</li>
									<li>
										<a
											href={
												props.data
													? props.data.twitter
													: "/"
											}
										>
											<i className="fa fa-twitter"></i>
										</a>
									</li>
									<li>
										<a
											href={
												props.data
													? props.data.youtube
													: "/"
											}
										>
											<i className="fa fa-youtube"></i>
										</a>
									</li>
								</ul>
							</div>
							*/}
							<div className="social">
								<ul>
									<li>
										<a
											href={
												props.data
													? props.data.linkedin
													: "/"
											}
										>
											<i className="fa fa-linkedin"></i>
										</a>
									</li>
								</ul>
							</div>
						</div>
					</div>
				</div>
			</div>
			<div id="footer">
				<div className="container text-center">
					<p>&copy; {currentYear} Black Horse Software Solutions.</p>
				</div>
			</div>
		</div>
	);
};
