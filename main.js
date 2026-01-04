$('.mobile-hide').hide();

$('.tutorials-hide').hide();

$('.web-hide').hide();

$('.web-dropdown').hide();

$('.web-show').click(function(){
    $('.web-dropdown').slideDown();
    $('.web-show').hide();
    $('.web-hide').show();
});

$('.web-hide').click(function(){
    $('.web-dropdown').slideUp();
    $('.web-show').show();
    $('.web-hide').hide();
});

$('.menu-dropdown').hide();

$('.tutorials-show').click(function(){
  $('.menu-dropdown').slideDown();
    $('.tutorials-show').hide();
    $('.tutorials-hide').show();
});

$('.tutorials-hide').click(function(){
  $('.menu-dropdown').slideUp();
    $('.tutorials-show').show();
    $('.tutorials-hide').hide();
});

$('.mobile-menu').hide();

$('.mobile-show').click(function(){
  $('.mobile-menu').slideDown();
  $('.mobile-show').hide();
  $('.mobile-hide').show();
});

$('.mobile-hide').click(function(){
  $('.mobile-menu').slideUp();
  $('.mobile-show').show();
  $('.mobile-hide').hide();
});

$('.click-menu').click(function(){
  $('.mobile-menu').slideUp();
  $('.mobile-show').show();
  $('.mobile-hide').hide();
})