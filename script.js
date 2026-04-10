$(document).ready(function () {
    $("#btnCrear").click(function() {
        let titulo = $("#titulo").val();
        let cuerpo = $("#cuerpo").val();

        let nuevoE = $(`
            <div class="añadidos">
                <span>${titulo} -> ${cuerpo}</span>
                <button class="borrar">X</button>
            </div>
        `);

        $("#contenedor").append(nuevoE);
    });

    $("#contenedor").on("click", ".borrar", function() {
        $(this).parent().remove();
    });

    $("#contenedor").on("click", ".añadidos", function(e) {
        if ($(e.target).hasClass("borrar")) return;
        $(this).toggleClass("hecha");
    });
});
