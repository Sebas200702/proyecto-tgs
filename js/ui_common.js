const PAGE_CONFIG = {
	home: {
		title: "OutSide | Inicio",
		description: "OutSide: plataforma para reservas de canchas, promociones y torneos en Barranquilla.",
		navActive: "inicio"
	},
	user: {
		title: "OutSide | Reservas",
		description: "OutSide usuario: gestiona tus reservas, canchas disponibles y horarios más solicitados.",
		navActive: "reservas"
	},
	admin: {
		title: "OutSide | Administración",
		description: "OutSide admin: panel para controlar reservas, torneos, costos y promociones vigentes.",
		navActive: "torneos"
	}
};

const NAV_ITEMS = [
	{ key: "inicio", label: "Inicio", href: "index.html" },
	{ key: "reservas", label: "Reservas", href: "user.html" },
	{ key: "canchas", label: "Canchas", href: "user.html#canchas" },
	{ key: "torneos", label: "Torneos", href: "admin.html" }
];

function ensureMeta(name, content) {
	let tag = document.querySelector(`meta[name="${name}"]`);
	if (!tag) {
		tag = document.createElement("meta");
		tag.name = name;
		document.head.appendChild(tag);
	}
	tag.content = content;
}

function buildIcon(name) {
	if (name === "search") {
		return '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"></circle><line x1="16.65" y1="16.65" x2="21" y2="21"></line></svg>';
	}

	if (name === "user") {
		return '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4"></circle><path d="M4 20c1.5-4 4.5-6 8-6s6.5 2 8 6"></path></svg>';
	}

	return '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="7" width="16" height="12" rx="2"></rect><line x1="8" y1="11" x2="16" y2="11"></line><line x1="8" y1="15" x2="12" y2="15"></line></svg>';
}

function buildHeader(activePage) {
	const nav = NAV_ITEMS.map(function (item) {
		const activeClass = item.key === activePage ? "is-active" : "";
		return `<a class="site-nav__link ${activeClass}" href="${item.href}">${item.label}</a>`;
	}).join("");

	return `
		<header class="site-header">
			<div class="site-header__inner">
				<a class="brand" href="index.html">OutSide</a>
				<nav class="site-nav" aria-label="Principal">
					${nav}
				</nav>
				<div class="site-actions" aria-label="Acciones">
					<a class="register-btn" href="user.html#registro">
						<span class="register-btn__icon">${buildIcon("field")}</span>
						<span>Registra tu cancha</span>
					</a>
					<button class="icon-btn" type="button" aria-label="Buscar">
						${buildIcon("search")}
					</button>
					<button class="icon-btn" type="button" aria-label="Perfil">
						${buildIcon("user")}
					</button>
				</div>
			</div>
		</header>
	`;
}

function buildFooter() {
	const year = new Date().getFullYear();
	return `
		<footer class="site-footer">
			<p>&copy; ${year} OutSide. Todos los derechos reservados.</p>
		</footer>
	`;
}

function mountSharedLayout(page = "home") {
	const pageData = PAGE_CONFIG[page] || PAGE_CONFIG.home;

	document.title = pageData.title;
	ensureMeta("description", pageData.description);
	ensureMeta("application-name", "OutSide");
	ensureMeta("author", "OutSide Team");
	ensureMeta("keywords", "reservas, canchas, torneos, barranquilla, outside");
	ensureMeta("theme-color", "#4c9b58");

	document.body.classList.add("layout-ready");

	let main = document.querySelector("main");
	if (!main) {
		main = document.createElement("main");
		main.innerHTML = '<section class="page-card"><h2>Bienvenido a OutSide</h2><p>Gestiona tus reservas y torneos desde un solo lugar.</p></section>';
		document.body.appendChild(main);
	}

	if (!document.querySelector(".site-header")) {
		main.insertAdjacentHTML("beforebegin", buildHeader(pageData.navActive));
	}

	if (!document.querySelector(".site-footer")) {
		document.body.insertAdjacentHTML("beforeend", buildFooter());
	}
}

window.mountSharedLayout = mountSharedLayout;

function autoMountSharedLayout() {
	const page = document.body?.dataset?.page;
	if (!page) return;

	if (document.querySelector("main")) {
		mountSharedLayout(page);
		return;
	}

	document.addEventListener(
		"DOMContentLoaded",
		function () {
			mountSharedLayout(page);
		},
		{ once: true }
	);
}

autoMountSharedLayout();
