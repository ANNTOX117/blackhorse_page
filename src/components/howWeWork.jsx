import React from "react";

export const HowWeWork = () => {
	return (
		<div id="how-we-work" className="text-center">
			<div className="container">
				<div className="section-title">
					<h2>Cómo trabajamos</h2>
					<p>
						Tres consultorías, en este orden.{" "}
						<span>
							&quot;La digital es la que entregamos; las otras dos
							le dan sentido.&quot;
						</span>
					</p>
				</div>
				<div className="bhss-how-cards">
					<div className="bhss-how-card">
						<h3>1</h3>
						<p>
							<strong>Comercial</strong>
						</p>
						<small>
							<strong>¿A dónde quieres llegar?</strong>
						</small>
						<small>
							<strong>
								Tu meta, tu ROI, costos, margen y mercado
							</strong>
						</small>
					</div>
					<div className="bhss-how-card">
						<h3>2</h3>
						<p>
							<strong>Operativa</strong>
						</p>
						<small>
							<strong>¿Tu operación aguanta crecer?</strong>
						</small>
						<small>
							<strong>
								Procesos, estandarización, logística y los
								costos de mañana.
							</strong>
						</small>
					</div>
					<div className="bhss-how-card bhss-how-card--dark">
						<h3>3</h3>
						<p>
							<strong>Digital</strong>
						</p>
						<small>
							<strong>¿Qué tecnología te lleva ahí?</strong>
						</small>
						<small>
							<strong>
								E-commerce, integraciones, automatización, IA y
								datos, a la medida de tu presupuesto.
							</strong>
						</small>
					</div>
				</div>
				<p className="bhss-how-footnote">
					<strong>Solución, no parche:</strong> si tus ventas y tus
					costos crecen igual, no resolvimos nada.
				</p>
			</div>
		</div>
	);
};
