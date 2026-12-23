// JavaScript Document

$(document).ready(function(){

//load
	$("nav").load("nav.html", function(){

    if(location.pathname.includes("gacha.html")){
        $("nav a").attr("href", "index.html");
    }else{
        $("nav a").attr("href", "gacha.html");
    }

});
	$("footer").load("footer.html");

//menu
	$(".menu").click(function(){ 
		$("nav").slideToggle();
	});

//menu rwd
	$(window).on('load resize',function(){
		var a_w = document.body.clientWidth;
		if(a_w >= 768) $("nav").show(); else $("nav").hide();
	});

//click event
	$(".list").click(function(){
    $(this).addClass("ch_bg").siblings().removeClass("ch_bg");
    getcon('js/list.json',$(this).data("file"));
		var _index = $(this).index();
		$(".content").stop(true, true).hide().eq(_index).fadeIn(600); 
	});


//JSON
  function getcon(filename, type) {
    
    $.getJSON(filename, function(data){

      $(".content").empty();

      $.each(data, function(index, en){
      
        var html = '<!--card-->';
        html += '<div class="card">';
        html += '<a href="gacha.html">';
        html += '<div class="imgbox">';
        html += '<img src="'+en.image+'">';
        html += '</div>';
        html += '<h3>'+en.title+'</h3>';
        html += '<span>'+en.song+'</span><br>';
        //html += '<span>'+en.size+'</span><br>';
        html += '<span>'+en.artist+'</span><br>';
        html += '</a>';
        html += '</div>'


        if(en.type == type){
          $(".content").append(html);
        }



      });

      
    });
    return false;
  }

//first but
$(".list").eq(0).addClass("ch_bg");
$(".list").eq(0).click();


//swiper
  if($(".mySwiper").length > 0){
	var swiper = new Swiper('.mySwiper', {
        speed:3000,
		spaceBetween: 0,
        centeredSlides: true,
        autoplay: {
          delay: 5000,
          disableOnInteraction: false,
        },
        pagination: {
          el: '.swiper-pagination',
          clickable: true,
        },
        navigation: {
          nextEl: '.swiper-button-next',
          prevEl: '.swiper-button-prev',
        },
      
      });
    }
  //knob
    var drawing = false;

    $("#knob").click(function(){

        if(drawing) return;
        drawing = true;

        $("#gacha-hint").text("A melody is on its way...");

        $("#capsule").hide().removeClass("drop");
        $("#result").hide();

        $(this).addClass("turn");

        setTimeout(function(){

            $("#knob").removeClass("turn");
            $("#capsule").show().addClass("drop");

            $("#gacha-hint").text("Tap the capsule to reveal your melody!");

            drawing = false;

        }, 800);
    });

  //capsule
  $("#capsule").click(function(){

      $.getJSON("js/list.json", function(data){

          var num = Math.floor(Math.random() * data.length);
          var item = data[num];

          $("#result-img").attr("src", item.image);
          $("#result-title").text(item.title);
          $("#result-type").text("Inspired by " + item.song);

          $("#result-music").attr("src", item.music);
          $("#music-player").hide();
          $("#music-toggle").text("♫ Listen to the Melody");


          $("#capsule").hide();
          $("#result").fadeIn(400);
          $("#gacha-hint").text("Ready for another surprise?");

          var number = String(num + 1).padStart(2, "0");
          var total = String(data.length).padStart(2, "0");

          $("#result-number").text(
              "COLLECTION " + number + " / " + total
          );

      });

  });


  //music player
    $("#music-toggle").click(function(){
        $("#music-player").slideToggle(300);
    });

 
  //close result
    //關閉卡片
    $("#close-result").click(function(){
        $("#result").fadeOut(300);
        $("#result-music").removeAttr("src");
        $("#music-player").hide();
    });

    //再次抽取
    $("#again").click(function(){
        $("#result-music").removeAttr("src");
        $("#music-player").hide();

        $("#result").fadeOut(300, function(){
            $("#knob").trigger("click");
        });
    });

    $("#result").click(function(e){
        if(e.target === this){
            $("#result").fadeOut(300);
            $("#result-music").removeAttr("src");
            $("#music-player").hide();
        }
    });



});

