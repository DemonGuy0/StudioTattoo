/* ============================================================
   Nightmare Tattoo - comportamiento de la web
   ============================================================ */
(function () {
    "use strict";

    const $ = (sel, ctx) => (ctx || document).querySelector(sel);

    /* ---------- Botón flotante de WhatsApp ---------- */
    const flotante = $("#wa-flotante");
    const numeroWa = WHATSAPP_NUMERO.replace(/\D/g, "");
    if (flotante && numeroWa) {
        flotante.href = "https://wa.me/" + numeroWa + "?text=" + encodeURIComponent("Hola, quiero información sobre un tatuaje.");
        flotante.hidden = false;
    }

    /* ---------- Menú móvil ---------- */
    const cabecera = $("#cabecera_principal");
    const toggle = $("#menu-toggle");
    function cerrarMenu() {
        cabecera.classList.remove("abierto");
        toggle.setAttribute("aria-expanded", "false");
        toggle.querySelector("use").setAttribute("href", "#i-menu");
    }
    toggle.addEventListener("click", function () {
        const abierto = cabecera.classList.toggle("abierto");
        toggle.setAttribute("aria-expanded", String(abierto));
        toggle.querySelector("use").setAttribute("href", abierto ? "#i-close" : "#i-menu");
    });
    document.querySelectorAll("#navegacion a").forEach(function (a) {
        a.addEventListener("click", cerrarMenu);
    });

    /* ---------- Buscador: lleva a la categoría que coincida ---------- */
    const normaliza = (t) => t.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim();
    function buscarCategoria(texto) {
        const q = normaliza(texto);
        if (!q) return null;
        return CATEGORIAS.find((c) => normaliza(c.nombre).includes(q) || normaliza(c.slug).includes(q)) || null;
    }
    $("#buscador").addEventListener("keydown", function (e) {
        if (e.key !== "Enter") return;
        const cat = buscarCategoria(this.value);
        if (cat) {
            window.location.href = "categorias.html#" + cat.slug;
        } else {
            window.location.href = "categorias.html#sin-resultados";
        }
    });

    /* ---------- Página de inicio ---------- */
    const imagenesBox = $("#imagenes-box");
    if (imagenesBox) {
        const barra = $("#navegation-bar");
        const botonVerMas = $("#boton");
        const populares = CATEGORIAS.slice(0, 4);

        function pintarInicio(slug) {
            const cat = CATEGORIAS.find((c) => c.slug === slug) || populares[0];
            barra.querySelectorAll("a").forEach(function (a) {
                const activo = a.dataset.slug === cat.slug;
                a.classList.toggle("activo", activo);
                a.setAttribute("aria-current", activo ? "true" : "false");
            });
            imagenesBox.innerHTML = "";
            cat.fotos.slice(0, 4).forEach(function (foto) {
                const enlace = document.createElement("a");
                enlace.href = "categorias.html#" + cat.slug;
                enlace.className = "imagen-link";
                enlace.title = foto.titulo + " · ver más de " + cat.nombre;
                enlace.innerHTML =
                    '<img class="imagen" loading="lazy" alt="' + foto.titulo + '" src="' + foto.src + '">' +
                    '<span class="imagen-etiqueta">' + foto.titulo + "</span>";
                imagenesBox.appendChild(enlace);
            });
            botonVerMas.href = "categorias.html#" + cat.slug;
        }

        populares.forEach(function (cat) {
            const a = document.createElement("a");
            a.href = "#";
            a.textContent = cat.nombre;
            a.dataset.slug = cat.slug;
            a.addEventListener("click", function (e) {
                e.preventDefault();
                pintarInicio(cat.slug);
            });
            barra.appendChild(a);
        });
        pintarInicio(populares[0].slug);

        /* Formulario de contacto (envía la solicitud por WhatsApp) */
        const select = $("#select-estilo");
        select.innerHTML = '<option value="">Aún no lo sé</option>' +
            CATEGORIAS.map((c) => '<option value="' + c.slug + '">' + c.nombre + "</option>").join("");

        const form = $("#form-contacto");
        const estado = $("#form-estado");
        form.addEventListener("submit", function (e) {
            e.preventDefault();
            const nombre = form.nombre.value.trim();
            const contacto = form.contacto.value.trim();
            estado.className = "";
            if (!nombre || !contacto) {
                estado.textContent = "Por favor completa tu nombre y un medio de contacto.";
                estado.className = "error";
                return;
            }
            const numero = WHATSAPP_NUMERO.replace(/\D/g, "");
            if (!numero) {
                estado.textContent = "Falta configurar el número de WhatsApp en datos.js.";
                estado.className = "error";
                return;
            }
            const estilo = select.value ? select.options[select.selectedIndex].text : "Aún no lo sé";
            const idea = form.mensaje.value.trim();
            const texto = [
                "Hola, quiero reservar una cita.",
                "Nombre: " + nombre,
                "Contacto: " + contacto,
                "Estilo: " + estilo,
                idea ? "Mi idea: " + idea : ""
            ].filter(Boolean).join("\n");
            estado.textContent = "Abriendo WhatsApp... Pulsa Enviar en el chat para completar tu solicitud.";
            estado.className = "ok";
            window.location.href = "https://wa.me/" + numero + "?text=" + encodeURIComponent(texto);
        });
    }

    /* ---------- Página de categorías ---------- */
    const tabs = $("#cat-tabs");
    if (tabs) {
        const titulo = $("#cat-titulo");
        const desc = $("#cat-desc");
        const contador = $("#cat-contador");
        const galeria = $("#cat-galeria");
        const vacio = $("#cat-vacio");
        const info = $("#cat-info");
        const cta = $("#cat-cta");
        let actual = null;

        CATEGORIAS.forEach(function (cat) {
            const a = document.createElement("a");
            a.href = "#" + cat.slug;
            a.dataset.slug = cat.slug;
            a.setAttribute("role", "tab");
            a.textContent = cat.nombre;
            tabs.appendChild(a);
        });

        function mostrar(slug) {
            const cat = CATEGORIAS.find((c) => c.slug === slug);
            const hayCat = !!cat;
            vacio.hidden = hayCat;
            info.hidden = !hayCat;
            galeria.hidden = !hayCat;
            cta.hidden = !hayCat;
            tabs.querySelectorAll("a").forEach(function (a) {
                const activo = hayCat && a.dataset.slug === slug;
                a.classList.toggle("activo", activo);
                a.setAttribute("aria-selected", String(activo));
            });
            if (!hayCat) { actual = null; return; }
            actual = cat;
            titulo.textContent = cat.nombre;
            desc.textContent = cat.descripcion;
            contador.textContent = cat.fotos.length + " fotos";
            galeria.innerHTML = "";
            cat.fotos.forEach(function (foto, i) {
                const fig = document.createElement("button");
                fig.type = "button";
                fig.className = "foto";
                fig.innerHTML =
                    '<img loading="lazy" alt="' + foto.titulo + '" src="' + foto.src + '">' +
                    '<span>' + foto.titulo + "</span>";
                fig.addEventListener("click", function () { abrirLightbox(i); });
                galeria.appendChild(fig);
            });
            document.title = cat.nombre + " | Nightmare Tattoo";
        }

        function desdeHash() {
            const slug = decodeURIComponent(location.hash.replace("#", ""));
            mostrar(slug || CATEGORIAS[0].slug);
        }
        window.addEventListener("hashchange", function () {
            desdeHash();
            window.scrollTo({ top: $("#cat-layout").offsetTop - 80, behavior: "smooth" });
        });
        desdeHash();
        if (location.hash && actual) {
            setTimeout(function () { window.scrollTo({ top: $("#cat-layout").offsetTop - 80 }); }, 0);
        }

        /* ---------- Lightbox ---------- */
        const lb = $("#lightbox");
        const lbImg = $("#lb-img");
        const lbCap = $("#lb-cap");
        let indice = 0;

        function pintarLb() {
            const f = actual.fotos[indice];
            lbImg.src = f.src;
            lbImg.alt = f.titulo;
            lbCap.textContent = f.titulo + " · " + (indice + 1) + "/" + actual.fotos.length;
        }
        function abrirLightbox(i) {
            indice = i;
            pintarLb();
            lb.hidden = false;
            document.body.classList.add("bloqueado");
            $(".lb-cerrar", lb).focus();
        }
        function cerrarLightbox() {
            lb.hidden = true;
            document.body.classList.remove("bloqueado");
        }
        function mover(d) {
            indice = (indice + d + actual.fotos.length) % actual.fotos.length;
            pintarLb();
        }
        $(".lb-cerrar", lb).addEventListener("click", cerrarLightbox);
        $(".lb-prev", lb).addEventListener("click", function () { mover(-1); });
        $(".lb-next", lb).addEventListener("click", function () { mover(1); });
        lb.addEventListener("click", function (e) { if (e.target === lb) cerrarLightbox(); });
        document.addEventListener("keydown", function (e) {
            if (lb.hidden) return;
            if (e.key === "Escape") cerrarLightbox();
            if (e.key === "ArrowLeft") mover(-1);
            if (e.key === "ArrowRight") mover(1);
        });
        /* Deslizar en móvil */
        let x0 = null;
        lb.addEventListener("touchstart", function (e) { x0 = e.touches[0].clientX; }, { passive: true });
        lb.addEventListener("touchend", function (e) {
            if (x0 === null) return;
            const dx = e.changedTouches[0].clientX - x0;
            if (Math.abs(dx) > 50) mover(dx < 0 ? 1 : -1);
            x0 = null;
        });
    }
})();
