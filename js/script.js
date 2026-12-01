
$(document).ready(function() {
    // CONFIGURACIÓN
    var movimientoReducido = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var permiteHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    // COMPROBAR IMÁGENES
    $('.project-image img').each(function() {
        var imagen = $(this);
        function comprobarImagen() {
            imagen.closest('.project-image').toggleClass('image-error', !imagen.prop('naturalWidth'));
        }
        imagen.on('load error', comprobarImagen);
        if (imagen.prop('complete')) comprobarImagen();
    });
    // SLICK CAROUSEL
    var galeria = $('.project-gallery');
    var contador = $('.gallery-counter');
    var total = galeria.children('.project-card').length;
    function formatoNumero(numero) {
        return numero < 10 ? '0' + numero : numero;
    }
    function actualizarContador(numero) {
        contador.text(formatoNumero(numero + 1) + ' — ' + formatoNumero(total));
    }
    function actualizarBotones(slick) {
        var ultimo = Math.max(0, slick.slideCount - slick.options.slidesToShow);
        $('.gallery-prev').prop('disabled', slick.currentSlide <= 0);
        $('.gallery-next').prop('disabled', slick.currentSlide >= ultimo);
    }
    if (galeria.length && $.fn.slick) {
        galeria.on('init', function(event, slick) {
            actualizarContador(slick.currentSlide);
            actualizarBotones(slick);
        });
        galeria.slick({
            slidesToShow: 3,
            slidesToScroll: 1,
            arrows: false,
            dots: false,
            infinite: false,
            speed: movimientoReducido ? 0 : 500,
            autoplay: false,
            adaptiveHeight: false,
            responsive: [
                { breakpoint: 992, settings: { slidesToShow: 2 } },
                { breakpoint: 768, settings: { slidesToShow: 1 } }
            ]
        });
        galeria.on('afterChange', function(event, slick, actual) {
            actualizarContador(actual);
            actualizarBotones(slick);
        });
        galeria.on('breakpoint', function(event, slick) {
            actualizarBotones(slick);
        });
        $('.gallery-prev').on('click', function() {
            galeria.slick('slickPrev');
        });
        $('.gallery-next').on('click', function() {
            galeria.slick('slickNext');
        });
    }
    // GLIGHTBOX
    if (typeof GLightbox !== 'undefined') {
        GLightbox({
            selector: '.glightbox',
            loop: true,
            touchNavigation: true,
            autoplayVideos: false
        });
    }
    // MENÚ MÓVIL
    $('.navbar-nav .nav-link').on('click', function() {
        if ($('#menu').hasClass('show')) {
            $('.navbar-toggler').trigger('click');
        }
    });
    // ESTRELLAS CON JQUERY
    var cielo = $('#cosmos-stars');
    if (cielo.length) {
        var cantidad = movimientoReducido ? 35 : 90;
        var estrellas = $();
        for (var i = 0; i < cantidad; i++) {
            var estrella = $('<span class="star"></span>');
            if (Math.random() > 0.8) estrella.addClass('warm');
            estrella.css({
                left: Math.random() * 100 + '%',
                top: Math.random() * 100 + '%',
                '--star-size': (1 + Math.random() * 2) + 'px',
                '--duration': (3 + Math.random() * 5) + 's',
                '--delay': (-Math.random() * 8) + 's'
            });
            estrellas = estrellas.add(estrella);
        }
        cielo.append(estrellas);
    }
    // ELEMENTOS QUE APARECEN AL HACER SCROLL
    var elementos = $('.section-heading, .project-gallery, .gallery-controls, .profile-image, .about-content, .skill-card, .other-skills, .contact-content, .social-links');
    if (!movimientoReducido) elementos.addClass('reveal');
    // ANIMAR PORCENTAJES
    function iniciarPorcentaje(tarjeta) {
        if (tarjeta.hasClass('progress-active')) return;
        var nivel = parseInt(tarjeta.attr('data-level'), 10);
        if (isNaN(nivel)) nivel = 0;
        nivel = Math.max(0, Math.min(100, nivel));
        tarjeta.css('--level', nivel + '%');
        tarjeta.addClass('progress-active');
        var numero = tarjeta.find('.skill-percent');
        if (movimientoReducido) {
            numero.text(nivel + '%');
        } else {
            $({ valor: 0 }).animate({ valor: nivel }, {
                duration: 1400,
                easing: 'swing',
                step: function(actual) {
                    numero.text(Math.round(actual) + '%');
                },
                complete: function() {
                    numero.text(nivel + '%');
                }
            });
        }
    }
    // SCROLL, NAVBAR Y APARICIONES
    function actualizarPagina() {
        var desplazamiento = $(window).scrollTop();
        var altoDocumento = $(document).height() - $(window).height();
        var porcentaje = altoDocumento > 0 ? desplazamiento / altoDocumento * 100 : 0;
        $('.scroll-progress').css('width', porcentaje + '%');
        $('.navbar').toggleClass('scrolled', desplazamiento > 40);
        var limite = desplazamiento + $(window).height() - 30;
        if (!movimientoReducido) {
            elementos.not('.visible').each(function() {
                var elemento = $(this);
                if (elemento.offset().top < limite) {
                    elemento.addClass('visible');
                }
            });
        }
        $('.skill-card').not('.progress-active').each(function() {
            var tarjeta = $(this);
            if (tarjeta.offset().top < limite) {
                iniciarPorcentaje(tarjeta);
            }
        });
    }
    $(window).on('scroll resize load', actualizarPagina);
    actualizarPagina();
    // SCROLL SUAVE
    $('a[href^="#"]').on('click', function(event) {
        var destino = $($(this).attr('href'));
        if (destino.length) {
            event.preventDefault();
            $('html, body').stop().animate({
                scrollTop: destino.offset().top - 75
            }, movimientoReducido ? 0 : 650);
        }
    });
    // PARALLAX DEL AGUJERO NEGRO
    if (permiteHover && !movimientoReducido) {
        $('.hero').on('mousemove', function(event) {
            var hero = $(this);
            var posicion = hero.offset();
            var x = (event.pageX - posicion.left) / hero.outerWidth() - 0.5;
            var y = (event.pageY - posicion.top) / hero.outerHeight() - 0.5;
            $('.black-hole-image').css('transform', 'scale(1.08) translate(' + (x * -14) + 'px,' + (y * -12) + 'px)');
            $('.hero-orbit').first().css('margin-left', x * 14 + 'px');
        }).on('mouseleave', function() {
            $('.black-hole-image').css('transform', 'scale(1.08)');
            $('.hero-orbit').css('margin-left', '0');
        });
    }
    // ILUMINACIÓN EN LAS TARJETAS
    if (permiteHover && !movimientoReducido) {
        $('.skill-card').on('mousemove', function(event) {
            var tarjeta = $(this);
            var posicion = tarjeta.offset();
            tarjeta.css({
                '--mouse-x': (event.pageX - posicion.left) + 'px',
                '--mouse-y': (event.pageY - posicion.top) + 'px'
            });
        });
    }
    // BOTONES MAGNÉTICOS
    if (permiteHover && !movimientoReducido) {
        $('.magnetic-button').on('mousemove', function(event) {
            var boton = $(this);
            var posicion = boton.offset();
            var x = event.pageX - posicion.left - boton.outerWidth() / 2;
            var y = event.pageY - posicion.top - boton.outerHeight() / 2;
            boton.css('transform', 'translate(' + (x * 0.12) + 'px,' + (y * 0.16) + 'px)');
            boton.find('i').css('transform', 'translate(' + (x * 0.13) + 'px,' + (y * 0.13) + 'px)');
        }).on('mouseleave', function() {
            $(this).css('transform', '');
            $(this).find('i').css('transform', '');
        });
    }
});