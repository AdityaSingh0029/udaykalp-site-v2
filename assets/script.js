// Udaykalp Development Foundation - shared header/footer, 3D effects and forms
(function () {
  var NAV = [
    { href: "index.html", label: "Home", key: "home" },
    { href: "about.html", label: "About", key: "about" },
    { href: "programs.html", label: "Programmes", key: "programs" },
    { href: "contact.html", label: "Contact", key: "contact" },
    { href: "login.html", label: "Login", key: "login" }
  ];
  var page = document.body.dataset.page || "";

  function buildHeader() {
    var links = NAV.map(function (n) {
      return '<li><a href="' + n.href + '"' + (n.key === page ? ' class="active"' : "") + ">" + n.label + "</a></li>";
    }).join("");
    return (
      '<div class="container nav">' +
        '<a href="index.html" class="brand"><img src="assets/logo.png" alt="Udaykalp Development Foundation logo"></a>' +
        '<button class="nav-toggle" aria-label="Toggle menu">&#9776;</button>' +
        '<ul class="nav-links">' + links +
          '<li><a href="donate.html" class="btn btn-saffron btn-small">Donate</a></li>' +
        "</ul>" +
      "</div>"
    );
  }

  function buildFooter() {
    return (
      '<div class="container footer-grid">' +
        '<div class="footer-brand"><img src="assets/logo.png" alt="Udaykalp logo">' +
          "<p>Udaykalp Development Foundation is a Section 8 (non-profit) organization working for inclusive, sustainable and dignity-driven development.</p></div>" +
        "<div><h3>Explore</h3><a href=\"about.html\">About us</a><a href=\"programs.html\">Programmes</a><a href=\"donate.html\">Donate</a><a href=\"contact.html\">Contact</a></div>" +
        "<div><h3>Account</h3><a href=\"login.html\">Login</a><a href=\"register.html\">Register</a></div>" +
      "</div>" +
      '<div class="container footer-bottom">&copy; 2026 Udaykalp Development Foundation. All rights reserved.</div>'
    );
  }

  function setup3DHero() {
    var canvas = document.getElementById("hero-3d");
    if (!canvas || !window.THREE) return;
    var renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
    camera.position.z = 9;

    scene.add(new THREE.AmbientLight(0xffffff, 0.8));
    var key = new THREE.DirectionalLight(0xffffff, 0.9);
    key.position.set(4, 5, 6);
    scene.add(key);

    var colors = [0x2f8f3f, 0xf3a33a, 0x1d3a7b, 0xc8372d];
    var shapes = [];
    for (var i = 0; i < 14; i++) {
      var geo = i % 3 === 0 ? new THREE.TorusGeometry(0.5, 0.18, 24, 60)
              : i % 3 === 1 ? new THREE.IcosahedronGeometry(0.6, 0)
              : new THREE.SphereGeometry(0.4, 32, 32);
      var mat = new THREE.MeshStandardMaterial({
        color: colors[i % colors.length], roughness: 0.35, metalness: 0.15, transparent: true, opacity: 0.85
      });
      var mesh = new THREE.Mesh(geo, mat);
      mesh.position.set((Math.random() - 0.5) * 12, (Math.random() - 0.5) * 7, (Math.random() - 0.5) * 3);
      mesh.userData = {
        speed: 0.004 + Math.random() * 0.01,
        drift: Math.random() * Math.PI * 2,
        baseY: mesh.position.y
      };
      scene.add(mesh);
      shapes.push(mesh);
    }

    var target = { x: 0, y: 0 };
    window.addEventListener("mousemove", function (e) {
      target.x = (e.clientX / window.innerWidth - 0.5) * 0.6;
      target.y = (e.clientY / window.innerHeight - 0.5) * 0.4;
    });

    function resize() {
      var w = canvas.clientWidth, h = canvas.clientHeight;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    }
    resize();
    window.addEventListener("resize", resize);

    var t = 0;
    (function animate() {
      t += 1;
      shapes.forEach(function (s) {
        s.rotation.x += s.userData.speed;
        s.rotation.y += s.userData.speed * 1.3;
        s.position.y = s.userData.baseY + Math.sin(t * 0.01 + s.userData.drift) * 0.3;
      });
      camera.position.x += (target.x * 3 - camera.position.x) * 0.04;
      camera.position.y += (-target.y * 3 - camera.position.y) * 0.04;
      camera.lookAt(0, 0, 0);
      renderer.render(scene, camera);
      requestAnimationFrame(animate);
    })();
  }

  function setupTilt() {
    document.querySelectorAll(".card, .stat, .form-wrap").forEach(function (el) {
      el.addEventListener("mousemove", function (e) {
        var r = el.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width - 0.5;
        var y = (e.clientY - r.top) / r.height - 0.5;
        el.style.transform = "perspective(900px) rotateX(" + (-y * 8) + "deg) rotateY(" + (x * 10) + "deg)";
      });
      el.addEventListener("mouseleave", function () { el.style.transform = ""; });
    });
  }

  function setupReveal() {
    var items = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      items.forEach(function (el) { el.classList.add("visible"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    items.forEach(function (el) { io.observe(el); });
  }

  function setupForms() {
    document.querySelectorAll(".amounts button").forEach(function (btn) {
      btn.addEventListener("click", function () {
        document.querySelectorAll(".amounts button").forEach(function (b) { b.classList.remove("selected"); });
        btn.classList.add("selected");
        var custom = document.getElementById("custom-amount");
        if (custom) custom.value = btn.dataset.amount;
      });
    });
    // Front-end only: replace with a real backend or form service before going live.
    document.querySelectorAll("form[data-demo]").forEach(function (form) {
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        var msg = form.querySelector(".form-message");
        if (msg) { msg.textContent = form.dataset.demo; msg.style.display = "block"; }
        form.reset();
      });
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    var h = document.getElementById("site-header");
    if (h) h.innerHTML = buildHeader();
    var f = document.getElementById("site-footer");
    if (f) f.innerHTML = buildFooter();

    var toggle = document.querySelector(".nav-toggle");
    var links = document.querySelector(".nav-links");
    if (toggle && links) toggle.addEventListener("click", function () { links.classList.toggle("open"); });

    setup3DHero();
    setupTilt();
    setupReveal();
    setupForms();
  });
})();
