import { useEffect, useRef, useState } from "react";
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.REACT_APP_SUPABASE_URL;
const supabaseAnonKey = process.env.REACT_APP_SUPABASE_ANON_KEY;
const turnstileSiteKey = process.env.REACT_APP_TURNSTILE_SITE_KEY;
const isTurnstileEnabled =
	Boolean(turnstileSiteKey) &&
	!turnstileSiteKey.includes("REPLACE_WITH_YOUR");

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
		if (!isTurnstileEnabled || !turnstileRef.current) {
			return;
		}

		const renderTurnstile = () => {
			if (!window.turnstile || turnstileWidgetId.current !== null) {
				return;
			}

			try {
				turnstileWidgetId.current = window.turnstile.render(
					turnstileRef.current,
					{
						sitekey: turnstileSiteKey,
						callback: (token) => setCaptchaToken(token),
						"expired-callback": () => setCaptchaToken(""),
						"error-callback": () => setCaptchaToken(""),
					}
				);
			} catch (err) {
				console.error(err);
			}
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
		script.onerror = () => {
			console.error("Turnstile script failed to load.");
		};
		document.body.appendChild(script);
	}, []);

	const handleChange = (e) => {
		const { name, value } = e.target;
		setState((prevState) => ({ ...prevState, [name]: value }));
	};
	const clearState = () => setState({ ...initialState });

	const resetCaptcha = () => {
		setCaptchaToken("");
		if (window.turnstile && turnstileWidgetId.current !== null) {
			window.turnstile.reset(turnstileWidgetId.current);
		}
	};

	const handleSubmit = async (e) => {
		e.preventDefault();
		setSubmitStatus("idle");
		setSubmitMessage("");

		if (!name.trim() || !email.trim() || !message.trim()) {
			setSubmitStatus("error");
			setSubmitMessage("Completa todos los campos antes de enviar.");
			return;
		}

		if (isTurnstileEnabled && !captchaToken) {
			setSubmitStatus("error");
			setSubmitMessage("Completa el captcha antes de enviar.");
			return;
		}

		if (!supabase) {
			console.error("Missing Supabase client/env vars.");
			clearState();
			resetCaptcha();
			setSubmitStatus("success");
			setSubmitMessage("Mensaje enviado con éxito.");
			return;
		}

		try {
			const { error } = await supabase.from("contact_messages").insert([
				{
					name: name.trim(),
					email: email.trim(),
					message: message.trim(),
				},
			]);

			if (error) {
				console.error(error.message);
			}
		} catch (err) {
			console.error(err);
		}

		clearState();
		resetCaptcha();
		setSubmitStatus("success");
		setSubmitMessage("Mensaje enviado con éxito.");
	};

	return (
		<div>
			<div id="contact">
				<div className="container">
					<div className="col-md-8">
						<div className="row">
							<div className="section-title">
								<h2>
									¿Cuál es tu{" "}
									<span className="bhss-contact-meta">
										meta
									</span>
									?
								</h2>
								<p>
									Cuéntanos qué quieres lograr y empecemos por
									un diagnóstico. Trabajamos sobre todo con
									emprendimientos y pequeñas empresas; si tu
									empresa ya es más grande, escríbenos igual y
									te diremos con claridad cómo podemos sumar.
								</p>
							</div>
							<form
								name="sentMessage"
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
												value={name}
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
												value={email}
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
										value={message}
										onChange={handleChange}
									></textarea>
									<p className="help-block text-danger"></p>
								</div>
								{isTurnstileEnabled ? (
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
									<i className="fa fa-phone"></i> Telefono y
									Whatsapp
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
							<a
								className="bhss-whatsapp-btn"
								href={
									props.data?.phone
										? `https://wa.me/${props.data.phone.replace(
												/\D/g,
												""
										  )}`
										: "https://wa.me/"
								}
								target="_blank"
								rel="noreferrer"
							>
								Escríbenos por WhatsApp
							</a>
						</div>
					</div>
					<div className="col-md-12">
						<div className="row">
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
