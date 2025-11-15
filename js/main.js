$(function() {
    // ===== TEMA OSCURO / CLARO (para todas las páginas) =====
    var temaGuardado = localStorage.getItem("temaFicha") || "oscuro";

    if (temaGuardado === "claro") {
        $("body").addClass("tema-claro");
    }

    $("#btn-tema").on("click", function() {
        $("body").toggleClass("tema-claro");

        if ($("body").hasClass("tema-claro")) {
            localStorage.setItem("temaFicha", "claro");
        } else {
            localStorage.setItem("temaFicha", "oscuro");
        }
    });

    // ===== VALIDACIÓN DEL FORMULARIO (solo si existe) =====
    $("#form-contacto").on("submit", function(e) {
        e.preventDefault();

        var nombre = $("#nombre").val().trim();
        var apellido = $("#apellido").val().trim();
        var email = $("#email").val().trim();
        var mensaje = $("#mensaje").val().trim();
        var salida = $("#mensaje-form");

        if (nombre === "" || apellido === "" || email === "" || mensaje === "") {
            salida
                .text("Por favor completá todos los campos antes de enviar.")
                .css("color", "#ff8a8a");
        } else {
            salida
                .text("Gracias por tu mensaje, lo voy a leer con atención.")
                .css("color", "#c1e28c");

            this.reset();
        }
    });
});
