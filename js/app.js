/* Regalo de Navidad · Licencia MIT · El contenido se edita en js/contenido.js */
(function () {
  "use strict";

  const C = window.CONTENIDO;
  const $ = (sel) => document.querySelector(sel);
  const crear = (tag, clase, html) => {
    const el = document.createElement(tag);
    if (clase) el.className = clase;
    if (html !== undefined) el.innerHTML = html;
    return el;
  };
  const escapar = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const pocoMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const CLAVE = "regalo-navidad-2026";

  /* ---------- Estado (se guarda en el navegador por si recarga la página) ---------- */
  let estado = { humor: null, planes: [], propios: [], regalo: null };
  try {
    const guardado = JSON.parse(localStorage.getItem(CLAVE));
    if (guardado && typeof guardado === "object") estado = Object.assign(estado, guardado);
  } catch (e) { /* sin almacenamiento, no pasa nada */ }
  const guardar = () => { try { localStorage.setItem(CLAVE, JSON.stringify(estado)); } catch (e) { /* nada */ } };

  /* ---------- Aviso flotante ---------- */
  let temporizadorAviso;
  function aviso(texto, ms = 2800) {
    const el = $("#aviso");
    el.textContent = texto;
    el.classList.add("visible");
    clearTimeout(temporizadorAviso);
    temporizadorAviso = setTimeout(() => el.classList.remove("visible"), ms);
  }

  /* ---------- Dibujos: girasol, lavanda y copo ---------- */
  const DIBUJOS = {
    girasol:
      '<svg viewBox="0 0 40 40">' +
      Array.from({ length: 12 }, (_, i) => `<ellipse cx="20" cy="8" rx="4" ry="8" fill="#facc15" transform="rotate(${i * 30} 20 20)"/>`).join("") +
      '<circle cx="20" cy="20" r="7" fill="#78350f"/><circle cx="18" cy="18" r="1.5" fill="#a16207"/><circle cx="22" cy="21" r="1.5" fill="#a16207"/></svg>',
    lavanda:
      '<svg viewBox="0 0 40 40"><path d="M20 39 C20 28 21 18 20 4" stroke="#65a30d" stroke-width="2" fill="none"/>' +
      [6, 11, 16, 21, 26].map((y, i) => `<ellipse cx="${i % 2 ? 23 : 17}" cy="${y}" rx="3.3" ry="4.5" fill="${i % 2 ? "#a78bfa" : "#8b5cf6"}"/>`).join("") +
      "</svg>",
    copo:
      '<svg viewBox="0 0 40 40" stroke="#ffffff" stroke-width="3" stroke-linecap="round"><path d="M20 4v32M6 12l28 16M6 28l28-16"/></svg>',
    corazon:
      '<svg viewBox="0 0 40 40"><path d="M20 35 C 6 25 2 17 7 10 C 11 5 17 6 20 12 C 23 6 29 5 33 10 C 38 17 34 25 20 35 Z" fill="#c084fc"/></svg>'
  };

  /* ---------- Fondo que cae ---------- */
  function fondo() {
    if (pocoMovimiento) return;
    const capa = $(".caida");
    const tipos = ["lavanda", "girasol", "copo", "lavanda", "copo", "corazon"];
    const cantidad = window.innerWidth < 600 ? 12 : 20;
    for (let i = 0; i < cantidad; i++) {
      const s = crear("span", "", DIBUJOS[tipos[i % tipos.length]]);
      const tam = 14 + Math.random() * 18;
      s.style.left = Math.random() * 100 + "vw";
      s.style.width = s.style.height = tam + "px";
      s.style.animationDuration = 12 + Math.random() * 14 + "s";
      s.style.animationDelay = -Math.random() * 26 + "s";
      s.style.setProperty("--vaiven", (Math.random() * 80 - 40).toFixed(0) + "px");
      capa.appendChild(s);
    }
  }

  /* ---------- Confeti ---------- */
  function confeti(x, y, cantidad = 40) {
    if (pocoMovimiento) return;
    const piezas = ["girasol", "lavanda", "corazon", "copo"];
    const emojis = ["💜", "✨", "🎄", "🌻", "⭐"];
    for (let i = 0; i < cantidad; i++) {
      const usarEmoji = Math.random() < 0.4;
      const p = crear("span", "confeti", usarEmoji ? emojis[i % emojis.length] : DIBUJOS[piezas[i % piezas.length]]);
      document.body.appendChild(p);
      const ang = Math.random() * Math.PI * 2;
      const dist = 120 + Math.random() * 260;
      const dx = Math.cos(ang) * dist;
      const dy = Math.sin(ang) * dist - 120;
      const giro = Math.random() * 720 - 360;
      p.animate(
        [
          { transform: `translate(${x}px, ${y}px) scale(.3) rotate(0deg)`, opacity: 1 },
          { transform: `translate(${x + dx}px, ${y + dy}px) scale(1) rotate(${giro / 2}deg)`, opacity: 1, offset: 0.55 },
          { transform: `translate(${x + dx * 1.1}px, ${y + dy + 260}px) scale(.9) rotate(${giro}deg)`, opacity: 0 }
        ],
        { duration: 1600 + Math.random() * 900, easing: "cubic-bezier(.2,.7,.4,1)" }
      ).onfinish = () => p.remove();
    }
  }
  const centroDe = (el) => {
    const r = el.getBoundingClientRect();
    return [r.left + r.width / 2, r.top + r.height / 2];
  };

  /* ---------- Portada: abrir el regalo ---------- */
  function portada() {
    const caja = $("#caja");
    const capa = $("#portada");
    let abierto = false;
    caja.addEventListener("click", () => {
      if (abierto) return;
      abierto = true;
      caja.classList.add("abriendo");
      const [x, y] = centroDe(caja);
      setTimeout(() => confeti(x, y - 40, 60), 250);
      setTimeout(() => {
        capa.classList.add("abierta");
        document.body.classList.remove("cerrado");
        capa.setAttribute("aria-hidden", "true");
        $("#humor-boton").focus({ preventScroll: true });
      }, pocoMovimiento ? 50 : 1100);
    });
  }

  /* ---------- Nombre con las "i" que brincan ---------- */
  function nombre() {
    document.querySelectorAll(".js-nombre").forEach((el) => (el.textContent = C.nombre));
    const h = $("#nombre-animado");
    h.setAttribute("aria-label", C.nombre);
    let i = 0;
    h.innerHTML = [...C.nombre]
      .map((letra) => {
        if (letra.toLowerCase() === "i") return `<span class="brinca" aria-hidden="true" style="animation-delay:${(i++ * 0.15).toFixed(2)}s">${escapar(letra)}</span>`;
        return `<span aria-hidden="true">${escapar(letra)}</span>`;
      })
      .join("");
  }

  /* ---------- Medidor de humor ---------- */
  function humor() {
    const total = C.humores.length;
    const puntos = $("#humor-puntos");
    puntos.innerHTML = "<i></i>".repeat(total);
    let cambios = 0;
    let orden = [];
    const mezclar = () => {
      orden = C.humores.map((_, i) => i);
      for (let i = orden.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [orden[i], orden[j]] = [orden[j], orden[i]];
      }
    };
    mezclar();

    const pintar = (idx, record) => {
      const h = C.humores[idx];
      const emoji = $("#humor-emoji");
      emoji.textContent = record ? "🏆" : h.emoji;
      emoji.classList.remove("salta");
      void emoji.offsetWidth;
      emoji.classList.add("salta");
      $("#humor-nombre").textContent = record ? "¡Récord diario!" : h.nombre;
      $("#humor-texto").textContent = record
        ? `${total} cambios de humor en un día, confirmado por la ciencia. Y te quiero en todos.`
        : h.texto;
      [...puntos.children].forEach((p, i) => p.classList.toggle("lleno", i < cambios));
      $("#humor-contador").textContent = `Cambios de humor hoy: ${cambios} de ${total}`;
    };

    $("#humor-boton").addEventListener("click", (ev) => {
      if (cambios >= total) {
        cambios = 0;
        mezclar();
      }
      const idx = orden[cambios];
      cambios++;
      estado.humor = idx;
      guardar();
      actualizarResumen();
      if (cambios === total) {
        pintar(idx, true);
        const [x, y] = centroDe(ev.currentTarget);
        confeti(x, y, 45);
        setTimeout(() => {
          $("#humor-nombre").textContent = "Humor final: " + C.humores[idx].nombre + " " + C.humores[idx].emoji;
        }, 2600);
      } else {
        pintar(idx, false);
      }
    });
  }

  /* ---------- Historia ---------- */
  function historia() {
    const ol = $("#linea");
    C.historia.forEach((h) => {
      const li = crear(
        "li",
        "aparece",
        `<span class="linea__emoji" aria-hidden="true">${h.emoji}</span>
         <div class="linea__caja tarjeta"><h3>${escapar(h.lugar)}</h3><p>${escapar(h.texto)}</p></div>`
      );
      ol.appendChild(li);
    });
  }

  /* ---------- Álbum ---------- */
  const GIROS = [-3, 2.5, -1.5, 3, -2.5, 1.5, -2, 2];
  function album() {
    const cont = $("#polaroids");
    C.fotos.forEach((f, i) => {
      const b = crear(
        "button",
        "polaroid aparece",
        `<img src="${escapar(f.archivo)}" alt="${escapar(f.texto)}" loading="lazy" decoding="async" width="900" height="1200">
         <span class="pie-foto">${escapar(f.texto)}</span>`
      );
      b.type = "button";
      b.style.setProperty("--giro", GIROS[i % GIROS.length] + "deg");
      b.addEventListener("click", () => abrirVisor(i));
      cont.appendChild(b);
      if (C.video && i === 3) cont.appendChild(videoPolaroid());
    });
  }
  function videoPolaroid() {
    const v = C.video;
    const fig = crear(
      "figure",
      "polaroid polaroid--video aparece",
      `<video src="${escapar(v.archivo)}" poster="${escapar(v.poster)}" muted playsinline loop controls preload="metadata" width="540" height="960"></video>
       <figcaption>${escapar(v.texto)}</figcaption>`
    );
    fig.style.setProperty("--giro", "1.5deg");
    const video = fig.querySelector("video");
    if ("IntersectionObserver" in window && !pocoMovimiento) {
      new IntersectionObserver((entradas) => {
        entradas.forEach((e) => {
          if (e.isIntersecting) video.play().catch(() => {});
          else video.pause();
        });
      }, { threshold: 0.6 }).observe(video);
    }
    return fig;
  }

  /* ---------- Visor de fotos ---------- */
  let fotoActual = 0;
  function abrirVisor(i) {
    const d = $("#visor");
    mostrarFoto(i);
    if (typeof d.showModal === "function") d.showModal();
    else window.open(C.fotos[i].archivo, "_blank");
  }
  function mostrarFoto(i) {
    const n = C.fotos.length;
    fotoActual = (i + n) % n;
    const f = C.fotos[fotoActual];
    const img = $("#visor-img");
    img.src = f.archivo;
    img.alt = f.texto;
    $("#visor-texto").textContent = f.texto;
  }
  function visor() {
    const d = $("#visor");
    d.addEventListener("click", (e) => {
      const paso = e.target.closest("[data-paso]");
      if (paso) return mostrarFoto(fotoActual + Number(paso.dataset.paso));
      if (e.target.closest("[data-cerrar]") || e.target === d) d.close();
    });
    d.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") mostrarFoto(fotoActual + 1);
      if (e.key === "ArrowLeft") mostrarFoto(fotoActual - 1);
    });
    let x0 = null;
    d.addEventListener("touchstart", (e) => (x0 = e.touches[0].clientX), { passive: true });
    d.addEventListener("touchend", (e) => {
      if (x0 === null) return;
      const dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 50) mostrarFoto(fotoActual + (dx < 0 ? 1 : -1));
      x0 = null;
    });
  }

  /* ---------- Cartas de chistes internos ---------- */
  function cartas() {
    const cont = $("#cartas");
    const vistas = new Set();
    $("#total-cartas").textContent = C.chistes.length;
    C.chistes.forEach((c, i) => {
      const b = crear(
        "button",
        "carta aparece",
        `<span class="carta__interior">
           <span class="carta__cara carta__frente"><span class="carta__emoji" aria-hidden="true">${c.frente}</span><strong>${escapar(c.titulo)}</strong><small>toca para voltear</small></span>
           <span class="carta__cara carta__reverso"><strong>${escapar(c.titulo)}</strong><span class="carta__texto">${escapar(c.reverso)}</span></span>
         </span>`
      );
      b.type = "button";
      b.setAttribute("aria-pressed", "false");
      b.setAttribute("aria-label", `${c.titulo}: ${c.reverso}`);
      b.addEventListener("click", () => {
        const volteada = b.classList.toggle("volteada");
        b.setAttribute("aria-pressed", String(volteada));
        if (volteada) vistas.add(i);
        $("#volteadas").textContent = vistas.size;
        if (volteada && vistas.size === C.chistes.length) {
          aviso("¡Las volteaste todas! Diploma en ser nosotros 🎓💜");
          const [x, y] = centroDe(b);
          confeti(x, y, 30);
        }
      });
      cont.appendChild(b);
    });
  }

  /* ---------- Planes 2027 ---------- */
  function planes() {
    const cont = $("#lista-planes");
    C.planes.forEach((p, i) => {
      const label = crear(
        "label",
        "plan aparece",
        `<input type="checkbox" value="${i}">
         <span class="plan__caja"><span class="plan__emoji" aria-hidden="true">${p.emoji}</span><span>${escapar(p.texto)}</span><span class="plan__check" aria-hidden="true">✓</span></span>`
      );
      const input = label.querySelector("input");
      input.checked = estado.planes.includes(p.texto);
      input.addEventListener("change", () => {
        estado.planes = C.planes.filter((_, j) => cont.querySelector(`input[value="${j}"]`).checked).map((x) => x.texto);
        guardar();
        actualizarResumen();
        if (input.checked && /pregunta muy especial/i.test(p.texto)) aviso("Uy… ¿qué será? 👀💜");
        if (input.checked && /patos/i.test(p.texto)) aviso("Los patos ya fueron notificados 🦆");
      });
      cont.appendChild(label);
    });

    const form = $("#form-propio");
    const campo = $("#plan-propio");
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const texto = campo.value.trim().replace(/\s+/g, " ");
      if (!texto) return aviso("Escribe tu plan primero ✍️");
      if (estado.propios.some((t) => t.toLowerCase() === texto.toLowerCase())) return aviso("Ese plan ya está 😉");
      estado.propios.push(texto);
      campo.value = "";
      guardar();
      pintarPropios();
      actualizarResumen();
      aviso("¡Plan añadido! Aprobado sin discusión ✅");
    });
    pintarPropios();
  }
  function pintarPropios() {
    const ul = $("#planes-propios");
    ul.innerHTML = "";
    estado.propios.forEach((t, i) => {
      const li = crear("li", "", `<span>${escapar(t)}</span>`);
      const quitar = crear("button", "", "✕");
      quitar.type = "button";
      quitar.setAttribute("aria-label", "Quitar: " + t);
      quitar.addEventListener("click", () => {
        estado.propios.splice(i, 1);
        guardar();
        pintarPropios();
        actualizarResumen();
      });
      li.appendChild(quitar);
      ul.appendChild(li);
    });
  }

  /* ---------- Regalo ---------- */
  function regalos() {
    const cont = $("#lista-regalos");
    C.regalos.forEach((r, i) => {
      const label = crear(
        "label",
        "opcion aparece",
        `<input type="radio" name="regalo" value="${i}">
         <span class="opcion__caja">
           <span class="opcion__sello">¡Elegido!</span>
           <span class="opcion__emoji" aria-hidden="true">${r.emoji}</span>
           <strong>${escapar(r.titulo)}</strong>
           <span class="opcion__texto">${escapar(r.texto)}</span>
         </span>`
      );
      const input = label.querySelector("input");
      input.checked = estado.regalo === r.titulo;
      input.addEventListener("change", () => {
        estado.regalo = r.titulo;
        guardar();
        actualizarResumen();
        const [x, y] = centroDe(label);
        confeti(x, y, 22);
      });
      cont.appendChild(label);
    });
  }

  /* ---------- Resumen y mensaje ---------- */
  const todosLosPlanes = () => estado.planes.concat(estado.propios);
  function actualizarResumen() {
    const h = estado.humor !== null && C.humores[estado.humor];
    $("#res-humor").textContent = h ? `${h.nombre} ${h.emoji}` : "Sin medir todavía (usa el medidor de arriba)";
    const ul = $("#res-planes");
    const lista = todosLosPlanes();
    ul.innerHTML = lista.length ? lista.map((t) => `<li>${escapar(t)}</li>`).join("") : '<li class="vacio">Ninguno todavía</li>';
    $("#res-regalo").textContent = estado.regalo || "Ninguno todavía";
    $("#contador-planes").textContent = `Planes elegidos: ${lista.length}` + (lista.length >= 10 ? " 🔥 ¡2027 va a estar lleno!" : "");
  }
  function mensaje() {
    const h = estado.humor !== null && C.humores[estado.humor];
    const lineas = ["🎄💜 ¡Ya abrí mi regalo!", ""];
    if (h) lineas.push(`😜 Humor actual: ${h.nombre} ${h.emoji}`, "");
    lineas.push("✨ Mis planes para 2027 contigo:");
    estado.planes.forEach((t) => lineas.push("• " + t));
    estado.propios.forEach((t) => lineas.push("• " + t + " (idea mía)"));
    lineas.push("", "🎁 El regalo que elegí: " + estado.regalo, "", "— " + C.nombre + " 💜");
    return lineas.join("\n");
  }
  function listoParaEnviar() {
    if (!todosLosPlanes().length) {
      aviso("Elige al menos un plan para 2027 ✨");
      $("#planes").scrollIntoView({ behavior: pocoMovimiento ? "auto" : "smooth" });
      return false;
    }
    if (!estado.regalo) {
      aviso("Te falta elegir tu regalo 🎁");
      $("#elige").scrollIntoView({ behavior: pocoMovimiento ? "auto" : "smooth" });
      return false;
    }
    return true;
  }
  function enviar() {
    $("#boton-whatsapp").addEventListener("click", (e) => {
      if (!listoParaEnviar()) return;
      const numero = String(C.whatsapp || "").replace(/\D/g, "");
      const url = `https://wa.me/${numero}?text=${encodeURIComponent(mensaje())}`;
      const [x, y] = centroDe(e.currentTarget);
      confeti(x, y, 50);
      setTimeout(() => (window.location.href = url), pocoMovimiento ? 0 : 600);
    });
    $("#boton-copiar").addEventListener("click", async () => {
      if (!listoParaEnviar()) return;
      try {
        await navigator.clipboard.writeText(mensaje());
        aviso("Mensaje copiado 📋 Pégamelo en el chat");
      } catch (err) {
        window.prompt("Copia este mensaje y mándamelo:", mensaje());
      }
    });
  }

  /* ---------- Huevo de pascua ---------- */
  function huevo() {
    $("#huevo").addEventListener("click", (e) => {
      aviso("That's what she said! 😏 — Michael Scott", 3500);
      const [x, y] = centroDe(e.currentTarget);
      confeti(x, y, 25);
    });
  }

  /* ---------- Aparecer al bajar ---------- */
  function apariciones() {
    const els = document.querySelectorAll(".aparece");
    if (!("IntersectionObserver" in window) || pocoMovimiento) {
      els.forEach((el) => el.classList.add("visible"));
      return;
    }
    const obs = new IntersectionObserver((entradas) => {
      entradas.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("visible");
          obs.unobserve(e.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -30px 0px" });
    els.forEach((el) => obs.observe(el));
  }

  /* ---------- Arranque ---------- */
  nombre();
  fondo();
  portada();
  humor();
  historia();
  album();
  visor();
  cartas();
  planes();
  regalos();
  enviar();
  huevo();
  actualizarResumen();
  apariciones();
})();
