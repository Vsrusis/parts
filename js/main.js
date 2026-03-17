$(document).ready(function () {
	// Preloader
	let local_preload = localStorage.getItem("preload");
	if (local_preload != 1) {
		$("body").addClass("overflow_hidden");
		$(".preloader").addClass("start_anim");
		setTimeout(function () {
			$("body").removeClass("overflow_hidden");
			$(".preloader").animate({
				opacity: '0'
			}, "slow", function () {
				$(".preloader").hide();
			});
		}, 5000);
	}
	localStorage.setItem('preload', '1');

	// END Preloader
	$(".slider_events").slick({
		dots: true,
		arrows: false,
		infinite: true,
		slidesToShow: 1,
		autoplay: true,
		autoplaySpeed: 2000,
		slidesToScroll: 1
	});
	$(".slider_spec_main").slick({
		dots: false,
		arrows: true,
		infinite: true,
		autoplay: true,
		autoplaySpeed: 2000,
		slidesToShow: 1,
		slidesToScroll: 1
	});
	$(".slider_spec_pages").slick({
		dots: false,
		arrows: true,
		infinite: true,
		autoplay: true,
		autoplaySpeed: 2000,
		slidesToShow: 3,
		slidesToScroll: 1,
		responsive: [
			{
				breakpoint: 767,
				settings: {
					slidesToShow: 1,
					slidesToScroll: 1,
					infinite: true
				}
			}
		]
	});

	if ($(window).width() < 767) {
		$(".slide_news").slick({
			dots: false,
			arrows: false,
			infinite: false,
			slidesToShow: 1,
			variableWidth: true,
			slidesToScroll: 1
		});
	}

	$(".more_i").on("click", function () {
		$(".hidd_txt").slideToggle();
		$(this).hide();
		$(".less_i").show();
	})
	$(".less_i").on("click", function () {
		$(".hidd_txt").slideToggle();
		$(this).hide();
		$(".more_i").show();
	})


	let width_sl = $(".slider_events ").width();
	console.log(width_sl);
	$(".slide_item").each(function () {
		$(this).width(width_sl);
	})

	$(".call_popup, a[href*='#feedback_form_pop']").on("click", function (e) {
		e.preventDefault();
		let pop_atr = $(this).attr("data-attr");
		$(".overlay").fadeIn();



		if ($(window).width() < 767) {
			$('.feedback_form_pop').animate({
				right: '0%'
			}, "slow");
		} else {
			$('.feedback_form_pop').animate({
				right: '5%'
			}, "slow");
		}

	})
	$(".show_popup").on("click", function () {
		let pop_atr = $(this).attr("data-attr");
		$(".overlay").fadeIn();

		if ($(window).width() < 767) {
			$('.popup_more[data-attr="' + pop_atr + '"]').animate({
				right: '0%'
			}, "slow");
		} else {
			$('.popup_more[data-attr="' + pop_atr + '"]').animate({
				right: '5%'
			}, "slow");
		}
	})
	$(".pop_que").on("click", function (e) {
		e.preventDefault();
		$(".overlay").fadeIn();

		if ($(window).width() < 767) {
			$('.que_popup').animate({
				right: '0%'
			}, "slow");
		} else {
			$('.que_popup').animate({
				right: '5%'
			}, "slow");
		}
	})
	$(".rev_pop").on("click", function (e) {
		e.preventDefault();
		$(".overlay").fadeIn();

		if ($(window).width() < 767) {
			$('.review_popup').animate({
				right: '0%'
			}, "slow");
		} else {
			$('.review_popup').animate({
				right: '5%'
			}, "slow");
		}
	})
	$(".close").on("click", function () {
		$(".overlay").fadeOut();
		$(".popup_more").animate({
			right: '-105%'
		}, "slow");
	})
	$(".overlay").mouseup(function (e) {
		var popup = $(".popup_more");
		if (!popup.is(e.target)
			&& popup.has(e.target).length === 0) {
			$(".overlay").fadeOut();
			$(".popup_more").animate({
				right: '-105%'
			}, "slow");
		}
	});
	let mass_pos = []
	$(".chapter_numeral_i").each(function () {
		let pos_this = $(this).offset().left;
		mass_pos.push(pos_this);
		console.log(mass_pos);
	})

	$(".chapter_numeral_i").on("click", function () {
		if ($(window).width() < 1024) {
			let pos_left = $(this).position().left;
			let mass_item = $(this).attr("data-chapt");
			console.log(pos_left);
			if ($(window).width() < 480) {
				$(".chapter_numeral").animate({
					scrollLeft: mass_pos[mass_item] - 30 
				}, 300);
			} else {
				console.log("dasdas");
				if (pos_left > 400 || pos_left < 0) {
				$(".chapter_numeral").animate({
					scrollLeft: pos_left
				}, 300);
				}
			}
		}
		$(this).addClass("active").siblings(".chapter_numeral_i").removeClass("active");
		let data_chapt = $(this).attr("data-chapt");
		$('.discription_shapter_item[data-chapt="' + data_chapt + '"]').siblings(".discription_shapter_item").hide();
		$('.discription_shapter_item[data-chapt="' + data_chapt + '"]').fadeIn();
	})
	$(".que_item").on("click", function () {
		$(this).addClass("flag_s");
		$(this).find(".que_item_visib_hidden").slideToggle("slow");
		$(this).addClass("act").siblings(".que_item").removeClass("act");
		$(this).siblings(".flag_s").removeClass("flag_s").find(".que_item_visib_hidden").slideToggle();
	})

	// $(".chapter_numeral").on("scroll", function () {
	// 	let scroll_block = $(this).scrollLeft();
	// 	console.log(scroll_block);
	// });
	$(".burg").on("click", function () {
		$(".mobile_nav").addClass("act");
	})
	$(".close_nav").on("click", function () {
		$(".mobile_nav").removeClass("act");
	})
	$(".clients_item").on("click", function () {
		$(this).addClass("active").siblings().removeClass("active");
	})
	let set_elem = 200;
	$(".animate_mob").each(function () {
        let height_fr_screen = $(window).height();
        let elem_scroll_scr = $(this).offset().top + 50;
        let elem_i = $(this);
        if(height_fr_screen > elem_scroll_scr) {
            setTimeout(function () {
                $(elem_i).addClass("active_mob");
            }, set_elem);
            set_elem = set_elem + 200;
        } else {
        }
    })
	$(window).scroll(function () {
		let set_pos = $(window).scrollTop();
		let scroll_mob2 = $(window).scrollTop() + $(window).height();
		if (set_pos > 100) {
			$("header").addClass("opacity_h");
		} else {
			$("header").removeClass("opacity_h");
		}
		$(".animate_mob").each(function () {
			if ($(window).width() < 1200) {
				elem_scroll = $(this).offset().top + 10;
			} else {
				elem_scroll = $(this).offset().top + 50;
			}
			if (scroll_mob2 > elem_scroll) {
				$(this).addClass("active_mob");
			}
		})
	})
})