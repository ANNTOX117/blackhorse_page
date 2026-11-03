import React from "react";

export const Cases = () => {
	return (
		<div id="cases" className="text-center">
			<div className="container">
				<div className="section-title">
					<h2>Casos de referencia</h2>
					<p>Cada caso empieza con una meta.</p>
				</div>
				<div className="bhss-how-cards">
					<div className="bhss-how-card bhss-how-card--dark bhss-case-card">
						<small className="bhss-case-status">En Curso</small>
						<p className="bhss-case-title">
							<strong>Marca de alimentos gourmet</strong>
						</p>
						<div className="bhss-case-metrics">
							<div className="bhss-case-metric">
								<h2>2,924</h2>
								<small>visitas</small>
							</div>
							<div className="bhss-case-metric">
								<h2 className="bhss-case-metric--accent">
									0.03%
								</h2>
								<small>conversión</small>
							</div>
						</div>
						<p className="bhss-case-desc">
							Qué hacemos: 6 ajustes a la tienda y Meta Ads por
							fases hacia MXN 500 mil
						</p>
					</div>
					<div className="bhss-how-card bhss-case-card">
						<small className="bhss-case-label">
							<strong>Moda</strong>
						</small>
						<p className="bhss-case-title">
							<strong>Marca internacional de moda</strong>
						</p>
						<small className="bhss-case-line">
							<strong>Meta:</strong> replicar en México los
							resultados de su canal digital en EE. UU.
						</small>
						<small className="bhss-case-line">
							<strong>Qué hicimos:</strong> tienda Shopify
							completa, Instagram Shop, logística, pagos y
							capacitación.
						</small>
					</div>
					<div className="bhss-how-card bhss-case-card">
						<small className="bhss-case-label">
							<strong>Café y té</strong>
						</small>
						<p className="bhss-case-title">
							<strong>Marca de café y té de especialidad</strong>
						</p>
						<small className="bhss-case-line">
							<strong>Meta:</strong> un canal de venta en línea
							funcional y escalable.
						</small>
						<small className="bhss-case-line">
							<strong>Qué hicimos:</strong> tienda Shopify con
							diseño propio, colecciones, logística y pagos.
						</small>
					</div>
				</div>
				<small className="bhss-cases-note">
					Por confidencialidad, no mostramos el nombre de nuestros
					clientes
				</small>
				<div className="bhss-cases-partners">
					<img
						src="/img/partners/tecnologies.png"
						alt="Shopify, PayPal, iZettle, Mercado Pago, Google Partner, Facebook Ads"
						className="bhss-cases-partners-img"
					/>
				</div>
			</div>
		</div>
	);
};
